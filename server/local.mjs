import { createServer, IncomingMessage } from 'node:http';
import { mkdirSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { Readable } from 'node:stream';
import { DatabaseSync } from 'node:sqlite';
import { handle, passwordHash } from './app.mjs';
import { assetResponse, assetTypes } from './assets.mjs';

try { process.loadEnvFile(); } catch (error) { if (error.code !== 'ENOENT') throw error; }

const filename = resolve(process.env.BG_DATABASE || '.data/guild.sqlite');
mkdirSync(dirname(filename), { recursive: true });
const sqlite = new DatabaseSync(filename);
sqlite.exec('PRAGMA foreign_keys = ON; PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000');
const migrations = new URL('../drizzle/', import.meta.url);
for (const migration of readdirSync(migrations).filter(name => name.endsWith('.sql')).sort()) {
  sqlite.exec(readFileSync(new URL(migration, migrations), 'utf8'));
}

const run = (sql, ...values) => sqlite.prepare(sql).run(...values);
const get = (sql, ...values) => sqlite.prepare(sql).get(...values);
const all = (sql, ...values) => sqlite.prepare(sql).all(...values);
const db = { get, all, run, batch(statements) {
  sqlite.exec('BEGIN IMMEDIATE');
  try {
    const results = statements.map(([sql, ...values]) => run(sql, ...values));
    sqlite.exec('COMMIT');
    return results;
  } catch (error) {
    sqlite.exec('ROLLBACK');
    throw error;
  }
} };

if (process.argv.includes('--create-owner')) {
  const username = process.env.BG_OWNER_USERNAME;
  const password = process.env.BG_OWNER_PASSWORD;
  if (!/^[A-Za-z0-9_-]{3,28}$/.test(username ?? '') || (password?.length ?? 0) < 12 || password.length > 128) {
    console.error('Set BG_OWNER_USERNAME and BG_OWNER_PASSWORD (12–128 characters) before running pnpm owner.');
    process.exitCode = 1;
  } else if (get("SELECT id FROM users WHERE role = 'owner'")) {
    console.error('An owner account already exists in this database.');
    process.exitCode = 1;
  } else {
    try {
      run("INSERT INTO users (id, username, password, role, created) VALUES (?, ?, ?, 'owner', ?)",
        crypto.randomUUID(), username, await passwordHash(password), Date.now());
      console.log(`Created the owner account ${username}.`);
    } catch (error) {
      if (!error.message.includes('UNIQUE constraint failed')) throw error;
      console.error('The username is already in use or an owner account was just created.');
      process.exitCode = 1;
    }
  }
  sqlite.close();
} else {
  const address = process.env.BG_HOST || '127.0.0.1';
  const port = Number(process.env.PORT || 4173);
  const asset = (path, head) => {
    const name = path.slice('/assets/'.length);
    if (!Object.hasOwn(assetTypes, name)) return assetResponse(null, null, head);
    const bytes = readFileSync(new URL(`../public/${name}`, import.meta.url));
    return assetResponse(bytes, assetTypes[name], head);
  };
  class GuildRequest extends IncomingMessage {
    constructor(socket) {
      super(socket);
      socket.setNoDelay(true);
    }
  }
  const server = createServer({ IncomingMessage: GuildRequest, requestTimeout: 15000 }, async (incoming, outgoing) => {
    try {
      if (!incoming.url?.startsWith('/') || incoming.url.startsWith('//') || !incoming.headers.host) {
        outgoing.writeHead(400).end();
        return;
      }
      const origin = `http://${incoming.headers.host}`;
      const url = new URL(incoming.url, origin);
      if (url.origin !== origin) {
        outgoing.writeHead(400).end();
        return;
      }
      const method = incoming.method;
      const body = method === 'GET' || method === 'HEAD' ? undefined : Readable.toWeb(incoming);
      const request = new Request(url, { method, headers: incoming.headers, body, ...(body ? { duplex: 'half' } : {}) });
      const result = await handle(request, { db, asset, client: incoming.socket.remoteAddress });
      outgoing.writeHead(result.status, Object.fromEntries(result.headers));
      if (result.body) Readable.fromWeb(result.body).pipe(outgoing);
      else outgoing.end();
    } catch (error) {
      console.error('Guild server request failed:', error);
      if (!outgoing.headersSent) outgoing.writeHead(500);
      outgoing.end();
    }
  });
  server.listen(port, address, () => console.log(`Balance Guild is ready at http://${address}:${server.address().port}`));
}
