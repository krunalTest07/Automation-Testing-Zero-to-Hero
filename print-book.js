// Prints book.html to PDF with page numbers, using headless Chrome over the DevTools protocol.
// Usage: node print-book.js   (needs google-chrome on PATH, Node 22+)
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');

const html = 'file://' + path.join(__dirname, 'book.html');
const out = path.join(__dirname, 'Automation-Testing-Zero-to-Hero.pdf');
const port = 9333;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'chrome-book-'));

const chrome = spawn('google-chrome', ['--headless=new', '--disable-gpu', '--no-first-run',
  `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });

const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  let target;
  for (let i = 0; i < 50 && !target; i++) {
    try { target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t => t.type === 'page'); }
    catch { await sleep(200); }
  }
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  let id = 0; const waiting = new Map(); const events = [];
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && waiting.has(d.id)) { waiting.get(d.id)(d); waiting.delete(d.id); } else events.push(d); };
  await new Promise(r => ws.onopen = r);
  const send = (method, params = {}) => new Promise(r => { const i = ++id; waiting.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });

  await send('Page.enable');
  await send('Page.navigate', { url: html });
  for (let i = 0; i < 100 && !events.some(e => e.method === 'Page.loadEventFired'); i++) await sleep(100);
  await sleep(800);
  const foot = '<div style="width:100%;font:8px sans-serif;color:#777;padding:0 16mm;display:flex;justify-content:space-between">' +
    '<span>Automation Testing Zero to Hero</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>';
  const res = await send('Page.printToPDF', {
    printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true,
    headerTemplate: '<div></div>', footerTemplate: foot, generateDocumentOutline: true, generateTaggedPDF: true,
  });
  if (res.error) throw new Error(JSON.stringify(res.error));
  fs.writeFileSync(out, Buffer.from(res.result.data, 'base64'));
  console.log('wrote', out);
  ws.close();
  await new Promise(r => { chrome.once('exit', r); chrome.kill(); });
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch { /* temp folder, safe to leave */ }
})().catch(e => { console.error(e); chrome.kill(); process.exit(1); });
