// Build: copy public/ to dist/ and stamp the footer with the deploy date and commit.
// Cloudflare Pages: build command "node build.mjs", output directory "dist".
import { cpSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { execSync } from 'node:child_process';

rmSync('dist', { recursive: true, force: true });
cpSync('public', 'dist', { recursive: true });

let sha = (process.env.CF_PAGES_COMMIT_SHA || '').slice(0, 7);
if (!sha) {
  try { sha = execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); }
  catch { sha = 'local'; }
}
const d = new Date();
const date = [d.getUTCFullYear(), String(d.getUTCMonth() + 1).padStart(2, '0'), String(d.getUTCDate()).padStart(2, '0')].join('-');

const app = 'dist/assets/app.js';
writeFileSync(app, readFileSync(app, 'utf8').replace('__DEPLOYED__', date).replace('__BUILD__', sha));
console.log(`built dist/ - deployed ${date}, build ${sha}`);
