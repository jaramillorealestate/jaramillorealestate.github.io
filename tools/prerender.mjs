// Prerender: writes the content app.js builds into each page's <div id="app">,
// so AI assistants and search crawlers that don't run JavaScript can read the site.
// app.js still replaces it in the browser, so visitors see no change.
// Run after ANY change to app.js:  NODE_PATH=<folder with jsdom> node tools/prerender.mjs
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { JSDOM, VirtualConsole } = require('jsdom');

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const appJs = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const START = '<div id="app">', END = '</div><script src="app.js"></script>';
let done = 0, skipped = [];
for (const f of fs.readdirSync(root).filter(f => f.endsWith('.html')).sort()) {
  const file = path.join(root, f);
  const html = fs.readFileSync(file, 'utf8');
  const a = html.indexOf(START), b = html.lastIndexOf(END);
  if (a < 0 || b < a || /http-equiv="refresh"/i.test(html)) { skipped.push(f); continue; }
  const page = (html.match(/data-page="([^"]+)"/) || [])[1] || 'home';
  const vc = new VirtualConsole();
  const dom = new JSDOM(`<!doctype html><html><body data-page="${page}"><div id="app"></div></body></html>`, { runScripts: 'outside-only', url: `https://jaramillorealestate.github.io/${f}`, virtualConsole: vc });
  try { dom.window.eval(appJs); } catch (e) { /* later browser-only code may fail; the page is already rendered */ }
  const inner = dom.window.document.getElementById('app').innerHTML.trim();
  if (inner.length < 200) { skipped.push(f + ' (empty render)'); continue; }
  fs.writeFileSync(file, html.slice(0, a + START.length) + inner + html.slice(b));
  done++;
}
console.log(`prerendered ${done} pages; skipped: ${skipped.join(', ') || 'none'}`);
