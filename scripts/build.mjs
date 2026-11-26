import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { assetTypes } from '../server/assets.mjs';

const base = new URL('../', import.meta.url);
const file = (path) => new URL(path, base);
mkdirSync(file('dist/server/'), { recursive: true });
mkdirSync(file('dist/.openai/'), { recursive: true });
copyFileSync(file('.openai/hosting.json'), file('dist/.openai/hosting.json'));
for (const name of ['app.mjs', 'assets.mjs', 'content.mjs', 'status.mjs', 'views.mjs']) {
  copyFileSync(file(`server/${name}`), file(`dist/server/${name}`));
}
copyFileSync(file('server/worker.mjs'), file('dist/server/index.js'));
const embedded = Object.fromEntries(Object.keys(assetTypes).map(name => [
  name, readFileSync(file(`public/${name}`)).toString('base64')
]));
writeFileSync(file('dist/server/embedded.mjs'), `export const encodedAssets = ${JSON.stringify(embedded)};\n`);
console.log('Built the Balance Guild Worker and its assets.');
