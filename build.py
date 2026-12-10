#!/usr/bin/env python3
"""Turn the chapter .md files in this folder into one printable book.html.
Supports: # / ## / ### / #### headings, paragraphs, - and 1. lists,
``` code fences, | tables |, > tip boxes, :::task / :::solution / :::note boxes,
inline `code`, **bold**. Then print-book.js makes the PDF with Chrome."""
import html, re, sys, glob, os

HERE = os.path.dirname(os.path.abspath(__file__))

def inline(s):
    # Protect `code` spans first, so **bold** and *italic* may wrap around code.
    codes = []
    def keep(m):
        codes.append('<code>' + html.escape(m.group(1), quote=False) + '</code>')
        return '\x01%d\x01' % (len(codes) - 1)
    s = re.sub(r'`([^`]+)`', keep, s)
    s = html.escape(s, quote=False)
    s = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', s)
    s = re.sub(r'(?<!\*)\*(?!\*)([^*\n]+?)(?<!\*)\*(?!\*)', r'<em>\1</em>', s)
    s = re.sub(r'\[([^\]]+)\]\(((?:https?://|demos/)[^)]+)\)', r'<a href="\2">\1</a>', s)
    return re.sub(r'\x01(\d+)\x01', lambda m: codes[int(m.group(1))], s)

toc = []
counter = [0]

def load_topics():
    tmap, order = {}, []
    for js in sorted(glob.glob(os.path.join(HERE, 'demos', 'topics-m*.js'))):
        txt = open(js, encoding='utf-8').read()
        for m in re.finditer(r"slug:\s*'([^']+)'[^}]*?title:\s*(?:'([^']+)'|\"([^\"]+)\")", txt, re.S):
            sl, tt = m.group(1), m.group(2) or m.group(3)
            tmap[tt] = sl; order.append(sl)
        for m in re.finditer(r"item\(\s*'([^']+)'\s*,\s*(?:'([^']+)'|\"([^\"]+)\")", txt):
            sl, tt = m.group(1), m.group(2) or m.group(3)
            tmap[tt] = sl; order.append(sl)
    return tmap, order

TOPIC_MAP, TOPIC_ORDER = load_topics()

NODE_DUMP = r"""
const fs=require('fs'),path=require('path'),vm=require('vm');const d=process.argv[1];
const ctx={document:{addEventListener(){},getElementById(){return null}},location:{pathname:''},console};
ctx.window=ctx;vm.createContext(ctx);
for(const f of ['lab.js','topic-engine.js',...fs.readdirSync(d).filter(f=>/^topics-m.*\.js$/.test(f)).sort(),'analogies.js'])
  vm.runInContext(fs.readFileSync(path.join(d,f),'utf8'),ctx,{filename:f});
const out={};
for(const t of ctx.TOPICS){try{const b=t.build(Object.fromEntries((t.inputs||[]).map(i=>[i.id,i.val])),ctx.LabKit.C);
 const last=b.steps[b.steps.length-1];out[t.slug]={sub:t.subtitle||'',bubble:last.bubble||'',tip:last.text||'',an:(ctx.ANALOGIES||{})[t.slug]||null};}catch(e){}}
process.stdout.write(JSON.stringify(out));
"""

def load_facts():
    import subprocess, json
    try:
        r = subprocess.run(['node', '-e', NODE_DUMP, os.path.join(HERE, 'demos')], capture_output=True, text=True, check=True)
        return json.loads(r.stdout)
    except Exception as e:
        print('warning: no topic facts (node missing?)', e)
        return {}

FACTS = load_facts()
PENDING = []  # "Remember" box waiting to be closed at the end of the current lesson
TOPIC_HIDS = {}

OS_LABELS = {'windows': '&#129695; Windows &middot; PowerShell (Run as Administrator)',
             'mac': '&#127822; Mac &middot; Terminal',
             'ubuntu': '&#128039; Ubuntu &middot; Terminal'}

def slug(t):
    counter[0] += 1
    return 'h%d' % counter[0]

def convert(text):
    lines = text.split('\n')
    out, para, lst, i = [], [], None, 0
    def flush():
        nonlocal para, lst
        if para:
            out.append('<p>' + inline(' '.join(para)) + '</p>'); para = []
        if lst:
            tag, items = lst[0], lst[1]
            start = ' start="%d"' % lst[2] if tag == 'ol' and len(lst) > 2 and lst[2] != 1 else ''
            def li(x):
                parts = x.split('\x02')   # indented "- " lines under a numbered step = nested list
                sub = ''.join('<li>%s</li>' % inline(p) for p in parts[1:])
                return '<li>%s%s</li>' % (inline(parts[0]), '<ul class="sub">%s</ul>' % sub if sub else '')
            out.append('<%s%s>' % (tag, start) + ''.join(li(x) for x in items) + '</%s>' % tag); lst = None
    while i < len(lines):
        ln = lines[i]
        st = ln.strip()
        if st.startswith('```'):
            flush(); lang = st[3:].strip(); i += 1; buf = []
            while i < len(lines) and not lines[i].strip().startswith('```'):
                buf.append(lines[i]); i += 1
            osname = OS_LABELS.get(lang.lower())
            if osname:
                out.append('<div class="codewrap oscode" data-os="%s"><div class="lang oslang">%s</div><pre>%s</pre></div>' % (
                    lang.lower(), osname, html.escape('\n'.join(buf), quote=False)))
                i += 1; continue
            label = '<div class="lang">%s</div>' % html.escape(lang) if lang else ''
            out.append('<div class="codewrap">%s<pre>%s</pre></div>' % (label, html.escape('\n'.join(buf), quote=False)))
            i += 1; continue
        if st.startswith(':::'):
            flush(); kind = st[3:].strip()
            if kind:
                head = kind.split()[0]
                extra = kind.split(' ', 1)[1] if ' ' in kind else ''
                if head == 'os':
                    out.append('<div class="ostabs"><div class="osbar"><span class="osq">Your computer:</span>'
                               '<button data-os="windows">&#129695; Windows</button><button data-os="mac">&#127822; Mac</button>'
                               '<button data-os="ubuntu">&#128039; Ubuntu</button><button data-os="all">Show all</button></div>')
                    i += 1; continue
                if head == 'demo' and '|' in extra:
                    href, dtitle = [x.strip() for x in extra.split('|', 1)]
                    out.append('<div class="box demo"><div class="boxt"><a class="demo-link" href="%s" target="_blank">&#9654; Interactive Animation: %s</a></div>' % (html.escape(href, quote=True), inline(dtitle)))
                else:
                    title = {'task': 'Task', 'solution': 'Solution', 'note': 'Note', 'tip': 'Tip', 'warn': 'Careful', 'demo': 'Interactive Lab'}.get(head, kind)
                    out.append('<div class="box %s"><div class="boxt">%s%s</div>' % (head, title, (': ' + inline(extra)) if extra else ''))
            else:
                out.append('</div>')
            i += 1; continue
        m = re.match(r'^(#{1,4})\s+(.*)', ln)
        if m and len(m.group(1)) <= 3 and PENDING:
            flush(); out.append(PENDING.pop())
        if m:
            flush(); lvl = len(m.group(1)); t = m.group(2).strip(); hid = slug(t)
            if lvl <= 2: toc.append((lvl, t, hid))
            badge = ''
            if lvl == 3 and t in TOPIC_MAP:
                sl = TOPIC_MAP[t]
                TOPIC_HIDS[sl] = hid
                badge = ' <a class="topic-anim" href="demos/t/%s.html" target="_blank">&#127916; Watch cartoon</a>' % sl
                f = FACTS.get(sl)
                if f and (f['bubble'] or f['tip']):
                    PENDING[:] = ['<div class="box remember"><div class="boxt">&#128161; Remember <a class="rlink" href="demos/t/%s.html" target="_blank">&#9654; replay the cartoon</a></div>%s%s</div>' % (
                        sl, ('<p class="rkey">%s</p>' % html.escape(f['bubble'], quote=False)) if f['bubble'] else '',
                        ('<p>%s</p>' % f['tip']) if f['tip'] else '')]
            out.append('<h%d id="%s">%s%s</h%d>' % (lvl, hid, inline(t), badge, lvl))
            if lvl == 3 and t in TOPIC_MAP and (FACTS.get(TOPIC_MAP[t]) or {}).get('an'):
                em, real, code = FACTS[TOPIC_MAP[t]]['an']
                out.append('<div class="reallife"><span class="rl-emoji">%s</span><div><b>Real-life example:</b> %s<br><span class="rl-code"><b>In code:</b> %s</span></div></div>' % (
                    em, html.escape(real, quote=False), html.escape(code, quote=False)))
            i += 1; continue
        if st.startswith('|'):
            flush(); rows = []
            while i < len(lines) and lines[i].strip().startswith('|'):
                r = lines[i].strip().replace('\\|', '\x00').strip('|')
                cells = [c.strip().replace('\x00', '|') for c in r.split('|')]
                if not all(re.match(r'^:?-+:?$', c) for c in cells if c): rows.append(cells)
                i += 1
            h = '<tr>' + ''.join('<th>%s</th>' % inline(c) for c in rows[0]) + '</tr>'
            b = ''.join('<tr>' + ''.join('<td>%s</td>' % inline(c) for c in r) + '</tr>' for r in rows[1:])
            out.append('<table><thead>%s</thead><tbody>%s</tbody></table>' % (h, b)); continue
        if st.startswith('>'):
            flush(); buf = []
            while i < len(lines) and lines[i].strip().startswith('>'):
                buf.append(lines[i].strip()[1:].strip()); i += 1
            out.append('<div class="box tip"><p>%s</p></div>' % inline(' '.join(buf))); continue
        m = re.match(r'^\s*(-|\d+\.)\s+(.*)', ln)
        if m and lst and lst[0] == 'ol' and m.group(1) == '-' and re.match(r'^\s{2,}-', ln):
            lst[1][-1] += '\x02' + m.group(2); i += 1; continue
        if m:
            tag = 'ul' if m.group(1) == '-' else 'ol'
            if para: flush()
            if lst and lst[0] != tag: flush()
            if not lst: lst = (tag, [], int(m.group(1)[:-1]) if tag == 'ol' else 1)
            lst[1].append(m.group(2)); i += 1; continue
        if not st:
            flush(); i += 1; continue
        if lst and ln.startswith('  '):
            lst[1][-1] += ' ' + st; i += 1; continue
        if lst: flush()
        para.append(st); i += 1
    flush()
    if PENDING: out.append(PENDING.pop())
    return '\n'.join(out)

COLORS = ['#0e1116', '#1f4e8c', '#13616f', '#8c2f39', '#5b3a8c', '#1c6342', '#7a4e0b', '#3b3f46']

def opener(text, n):
    if not text.startswith('# '):
        return convert(text)
    lines = text.split('\n')
    idx = next((i for i, l in enumerate(lines) if l.startswith('## ')), len(lines))
    head, rest = lines[:idx], '\n'.join(lines[idx:])
    t = head[0][2:].strip()
    label, title = (t.split(':', 1) if ':' in t else ('', t))
    hid = slug(t); toc.append((1, t, hid))
    intro = convert('\n'.join(head[1:]))
    weeks, in_code = [], False
    for l in lines:
        if l.strip().startswith('```'):
            in_code = not in_code
            continue
        if not in_code and l.startswith('## '):
            weeks.append(l[3:].strip())
    many = len(weeks) > 10
    wl = ''.join('<li>%s</li>' % inline(w) for w in weeks)
    part = ('<div class="part%s" style="--pc:%s"><div class="plabel">%s</div><h1 id="%s">%s</h1>'
            '<div class="pintro">%s</div><div class="pin">Inside this part</div><ol class="pweeks%s">%s</ol></div>'
            % (' many-part' if many else '', COLORS[n % len(COLORS)], inline(label.strip()), hid, inline(title.strip()), intro, ' many' if many else '', wl))
    return part + convert(rest)

files = sorted(glob.glob(os.path.join(HERE, 'ch*.md')))
groups = {}
for f in files:
    groups.setdefault(int(re.search(r'ch(\d+)', os.path.basename(f)).group(1)), []).append(open(f, encoding='utf-8').read())
body = '\n'.join(opener('\n\n'.join(groups[n]), n) for n in sorted(groups))
toc_html = '<div class="toc"><h1 class="nob">Contents</h1>' + ''.join(
    '<div class="t%d"><a href="#%s">%s</a></div>' % (l, hid, inline(t)) for l, t, hid in toc) + '</div>'
tpl = open(os.path.join(HERE, 'template.html'), encoding='utf-8').read()
open(os.path.join(HERE, 'book.html'), 'w', encoding='utf-8').write(tpl.replace('{{TOC}}', toc_html).replace('{{BODY}}', body))

# Generate lightweight per-topic cartoon HTML pages inside demos/t/
tdir = os.path.join(HERE, 'demos', 't')
os.makedirs(tdir, exist_ok=True)
js_files = sorted(os.path.basename(p) for p in glob.glob(os.path.join(HERE, 'demos', 'topics-m*.js')))
scripts = '\n'.join('  <script src="../%s"></script>' % j for j in js_files + ['analogies.js'])
PAGE_TPL = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Cartoon Topic Animation</title>
  <link rel="stylesheet" href="../lab.css">
</head>
<body>
  <div id="topbar" class="topbar"></div>
  <div class="wrap">
    <div class="hero"><h1 id="tTitle"></h1><p id="tSub"></p></div>
    <div class="controls-bar">
      <div id="inputsArea" class="input-group"></div>
      <div class="play-group">
        <span id="stepMeta" class="step-meta">Scene 1 / 1</span>
        <button id="btnPrev" title="Previous scene (←)">⏮ Prev</button>
        <button id="btnPlay" class="primary" title="Play / pause (Space)">▶ Play</button>
        <button id="btnNext" title="Next scene (→)">⏭ Next</button>
        <button id="btnReset" title="Restart (R)">↺ Reset</button>
        <button id="btnVoice" title="Read each scene aloud">🔈 Voice off</button>
        <select id="speedSel" title="Speed"><option value="1500">Slow</option><option value="1000" selected>Normal</option><option value="650">Fast</option></select>
      </div>
      <div id="progressDots" class="progress-dots" aria-label="Scenes"></div>
    </div>
    <div id="narration" class="narration"></div>
    <div class="stage-layout">
      <div class="card">
        <div class="card-head"><span>Cartoon Animation</span><span id="stageBadge" class="pill amber">Interactive</span></div>
        <div id="stageCanvas" class="stage-canvas"></div>
        <div id="stageCaption" class="stage-caption"></div>
      </div>
      <div class="card">
        <div class="card-head"><span>Code &amp; Notes</span><span class="pill blue">Live</span></div>
        <div id="codeBox" class="code-lines"></div>
        <div id="consoleBox" class="console"></div>
      </div>
    </div>
    <div id="quizBox" class="quiz"></div>
  </div>
  <script src="../lab.js"></script>
  <script src="../topic-engine.js"></script>
""" + scripts + """
  <script>
    (function() {
      var slug = %r;
      var hid = %r;
      var found = (window.TOPICS || []).find(function(x){ return x.slug === slug; });
      if (found && hid) found.hid = hid;
      renderTopicPage(slug);
    })();
  </script>
</body>
</html>
"""
for sl in TOPIC_ORDER:
    open(os.path.join(tdir, sl + '.html'), 'w', encoding='utf-8').write(PAGE_TPL % (sl, TOPIC_HIDS.get(sl, '')))

print('chapters:', len(files), 'headings:', len(toc), 'topic_cartoons:', len(TOPIC_HIDS))
