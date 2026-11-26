import { handle } from './app.mjs';
import { assetResponse, assetTypes } from './assets.mjs';
import { encodedAssets } from './embedded.mjs';

function database(binding) {
  const prepare = (sql, values) => {
    const statement = binding.prepare(sql);
    return values.length ? statement.bind(...values) : statement;
  };
  return {
    get: (sql, ...values) => prepare(sql, values).first(),
    all: async (sql, ...values) => (await prepare(sql, values).all()).results,
    run: async (sql, ...values) => (await prepare(sql, values).run()).meta,
    batch: async (statements) => (await binding.batch(statements.map(([sql, ...values]) => prepare(sql, values)))).map(result => result.meta)
  };
}

function asset(path, head) {
  const name = path.slice('/assets/'.length);
  if (!Object.hasOwn(encodedAssets, name)) return assetResponse(null, null, head);
  const bytes = Uint8Array.from(atob(encodedAssets[name]), character => character.charCodeAt(0));
  return assetResponse(bytes, assetTypes[name], head);
}

export default {
  fetch(request, env) {
    return handle(request, { db: database(env.DB), ownerEmail: env.BG_OWNER_EMAIL, asset, mode: 'hosted' });
  }
};
