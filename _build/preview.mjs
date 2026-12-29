// Updates the client preview link:  node _build/preview.mjs
// Copies the committed site to the gh-pages branch and asks search engines not to index it. main is not changed.
import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const git = (args, cwd = root) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const has = ref => { try { git(['rev-parse', '--verify', '--quiet', ref]); return true; } catch { return false; } };

if (git(['status', '--porcelain'])) { console.error('Commit your changes first, then run this again.'); process.exit(1); }
const version = git(['rev-parse', '--short', 'HEAD']);
const dir = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'mcleanbeach-')), 'site');
try { git(['fetch', 'origin', 'gh-pages']); } catch { /* first time: no preview branch yet */ }
if (has('origin/gh-pages')) git(['worktree', 'add', '-B', 'gh-pages', dir, 'origin/gh-pages']); else git(['worktree', 'add', '--orphan', '-b', 'gh-pages', dir]);
try {
  for (const f of fs.readdirSync(dir)) if (f !== '.git') fs.rmSync(path.join(dir, f), { recursive: true, force: true });
  const pages = fs.readdirSync(root).filter(f => f.endsWith('.html'));
  for (const f of ['assets', 'css', 'js']) fs.cpSync(path.join(root, f), path.join(dir, f), { recursive: true });
  for (const f of pages) {
    const html = fs.readFileSync(path.join(root, f), 'utf8'), out = html.replace('<head>', '<head>\n<meta name="robots" content="noindex, nofollow, noarchive">');
    if (out === html) throw new Error(`No <head> found in ${f}`);
    fs.writeFileSync(path.join(dir, f), out);
  }
  fs.writeFileSync(path.join(dir, '.nojekyll'), '');
  git(['add', '-A'], dir);
  if (git(['status', '--porcelain'], dir)) { git(['commit', '-m', `Preview of ${version}`], dir); git(['push', 'origin', 'gh-pages'], dir); console.log(`Preview updated from ${version}. It can take a minute or two to appear.`); } else console.log('The preview is already up to date.');
} finally { git(['worktree', 'remove', '--force', dir]); }
