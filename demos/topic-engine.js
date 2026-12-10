// Cartoon Topic Runner v3.1 for every book topic.
// New in 3.1:
//  * Storyboard engine: a topic drawn as ONE picture is split into scenes automatically.
//    Scene 1 asks the question, then each part of the picture (box, arrow, robot...) is
//    revealed one at a time while the matching code line lights up, list items such as
//    "get() · back() · refresh()" or "A -> B -> C" are revealed token by token, and the
//    last scene gives the key takeaway.
//  * Spotlight ring + pointer on whatever is new in the scene, ghost preview of what comes next.
//  * Data packets travel along arrows so you can see the flow direction.
//  * Long labels shrink to fit their boxes, subtitles under the stage, learning notes panel,
//    "Remember" card and a short self-check quiz at the end of every topic.
(function () {
  window.TOPICS = window.TOPICS || [];
  const C = LabKit.C;
  const esc = LabKit.esc;
  const NS = 'http://www.w3.org/2000/svg';

  const strip = s => String(s || '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
  const TOKEN_SPLIT = /\s+(?:·|\||->|→)\s+/;

  // ---------- Parse a one-picture SVG into revealable parts ----------
  function parseParts(svgStr) {
    const doc = new DOMParser().parseFromString(svgStr, 'image/svg+xml');
    const root = doc.documentElement;
    const kids = [...root.children].filter(n => n.tagName !== 'defs');
    const isBubble = g => g.querySelector && g.querySelector(':scope > polygon') && g.querySelector(':scope > rect') && g.querySelectorAll(':scope > text').length === 1;
    let bubble = null;
    const parts = [];
    kids.forEach((k, i) => {
      if (i === 0 && isBubble(k)) bubble = k; else parts.push(k);
    });
    return { root, bubble, parts };
  }

  const INDEX_LABEL = /^(index\s*)?\[\d+\](\[\d+\])?$/;
  function describe(g) {
    const texts = [...g.querySelectorAll('text')].map(t => t.textContent.trim()).filter(t => t && !INDEX_LABEL.test(t));
    if (g.querySelector('line[marker-end]')) return { kind: 'arrow', title: texts[0] || '', val: '' };
    // person / robot / car / server: drawn with circles and a small name tag (no 12px-radius card)
    if (g.querySelector('circle') && !g.querySelector('rect[rx="12"]') && !g.querySelector('rect[rx="10"][height="68"]')) {
      return { kind: 'actor', title: texts[texts.length - 1] || '', val: '' };
    }
    return { kind: 'box', title: texts[0] || '', val: texts.slice(1).join(' · ') };
  }

  // Token list for a box value like "get() · back() · refresh()".
  function tokensOf(g) {
    const texts = [...g.querySelectorAll('text')];
    const last = texts[texts.length - 1];
    if (!last || texts.length < 2) return null;
    const toks = last.textContent.split(TOKEN_SPLIT).map(t => t.trim()).filter(Boolean);
    if (toks.length < 2 || toks.length > 6) return null;
    const sep = (last.textContent.match(TOKEN_SPLIT) || [' · '])[0];
    return { el: last, toks, sep };
  }

  let ser = null;
  function html(node) { ser = ser || new XMLSerializer(); return ser.serializeToString(node).replace(/ xmlns="http:\/\/www\.w3\.org\/2000\/svg"/g, ''); }

  // Re-write a token text as tspans: earlier tokens ink, current token highlighted, later ghosted.
  function tokenized(g, tk, upto) {
    const clone = g.cloneNode(true);
    const texts = [...clone.querySelectorAll('text')];
    const t = texts[texts.length - 1];
    while (t.firstChild) t.removeChild(t.firstChild);
    tk.toks.forEach((tok, i) => {
      if (i) { const s = clone.ownerDocument.createElementNS(NS, 'tspan'); s.textContent = tk.sep.replace(/\s+/g, ' '); s.setAttribute('fill-opacity', i <= upto ? '1' : '.18'); t.appendChild(s); }
      const s = clone.ownerDocument.createElementNS(NS, 'tspan');
      s.textContent = tok;
      if (i === upto) { s.setAttribute('fill', '#c2410c'); s.setAttribute('class', 'tok-now'); }
      if (i > upto) s.setAttribute('fill-opacity', '.18');
      t.appendChild(s);
    });
    return clone;
  }

  // Big "chips" under a box: one per token, so a list or pipeline grows across the stage.
  function chipsRow(p, tk, upto, allDone) {
    const r = p.querySelector('rect');
    if (!r) return '';
    const top = Number(r.getAttribute('y')) + Number(r.getAttribute('height')) + 34;
    const n = tk.toks.length, flow = /->|→/.test(tk.sep);
    const gap = flow ? 34 : 14, w = Math.min(200, (700 - gap * (n - 1)) / n), x0 = 380 - (n * w + (n - 1) * gap) / 2;
    let out = '';
    for (let i = 0; i <= upto; i++) {
      const x = x0 + i * (w + gap), now = i === upto && !allDone;
      const fs = Math.min(13, Math.max(9.5, (w - 14) / Math.max(4, tk.toks[i].length) * 1.75));
      out += `<g class="${now ? 'c-enter' : ''}">
        <rect x="${x}" y="${top}" width="${w}" height="46" rx="12" fill="${now ? '#ffedd5' : '#f0fdf4'}" stroke="${now ? '#ea580c' : '#16a34a'}" stroke-width="2.6"/>
        <circle cx="${x + 2}" cy="${top + 2}" r="11" fill="${now ? '#ea580c' : '#16a34a'}" stroke="#1e293b" stroke-width="2"/>
        <text x="${x + 2}" y="${top + 6.5}" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">${i + 1}</text>
        <text x="${x + w / 2}" y="${top + 28}" text-anchor="middle" font-size="${fs.toFixed(1)}" font-weight="800" fill="#0f172a">${esc(tk.toks[i])}</text>
      </g>`;
      if (flow && i > 0) out += C.arrow(x - gap + 3, top + 23, x - 3, top + 23, '', now, now ? '#2563eb' : '#1e293b');
    }
    return `<g class="chips">${out}</g>`;
  }

  function lineFor(i, n, lines) {
    if (!lines.length) return 0;
    return Math.min(lines.length, Math.max(1, Math.ceil(((i + 1) * lines.length) / n)));
  }

  // Build a scene list from a single-picture topic.
  function storyboard(topic, built) {
    const one = built.steps[0];
    const lines = built.lines || [];
    const { root, bubble, parts } = parseParts(one.svg);
    const h = Number((root.getAttribute('viewBox') || '0 0 760 305').split(/\s+/)[3]) || 305;
    if (!parts.length) return built.steps;

    // Expand into "beats": each part, and each token inside a part.
    const beats = [];
    parts.forEach((p, pi) => {
      const d = describe(p);
      const tk = d.kind === 'box' ? tokensOf(p) : null;
      if (tk && parts.length <= 3) tk.toks.forEach((tok, ti) => beats.push({ pi, d, tk, ti, tok }));
      else beats.push({ pi, d });
    });

    const notes = [];
    const scenes = [];
    const wrap = inner => C.svg(inner, h);
    const ghostAll = parts.map((p, i) => `<g class="ghost" data-p="${i}">${html(p)}</g>`).join('');

    // Scene 1: the question
    scenes.push({
      ln: 0, svg: wrap(ghostAll), badge: 'The idea',
      text: `<b>🤔 What are we learning?</b> ${topic.subtitle || ''}`,
      caption: 'Watch the picture build up piece by piece. Each new piece is circled in orange.',
      con: ['<span class="i">// learning notes will appear here</span>']
    });

    const an = analogyScene(topic);
    if (an) scenes.push(an);

    beats.forEach((b, bi) => {
      const inner = parts.map((p, i) => {
        if (i < b.pi) return `<g data-p="${i}">${html(p)}</g>`;
        if (i > b.pi) return `<g class="ghost" data-p="${i}">${html(p)}</g>`;
        const node = b.tk ? tokenized(p, b.tk, b.ti) : p;
        const fresh = !b.tk || b.ti === 0;
        return `<g class="${fresh ? 'c-enter' : ''}" data-p="${i}" data-now="1">${html(node)}</g>`;
      }).join('') + (b.tk && parts.length === 1 ? chipsRow(parts[b.pi], b.tk, b.ti) : '');
      let text, cap;
      const d = b.d;
      if (b.tk) {
        text = `<b>${esc(d.title)}</b> — part ${b.ti + 1} of ${b.tk.toks.length}: <b class="hl">${esc(b.tok)}</b>`;
        cap = b.tk.sep.includes('>') ? `Then → ${b.tok}` : b.tok;
        notes.push(`${d.title}: ${b.tok}`);
      } else if (d.kind === 'arrow') {
        text = d.title ? `Follow the arrow: <b class="hl">${esc(d.title)}</b>. The moving dot shows which way the data or control flows.` : 'Follow the arrow: the moving dot shows what happens next.';
        cap = d.title ? `→ ${d.title}` : '→ next';
        if (d.title) notes.push(`→ ${d.title}`);
      } else if (d.kind === 'actor') {
        text = `Meet <b class="hl">${esc(d.title)}</b>, a main character in this idea.`;
        cap = d.title;
        notes.push(d.title);
      } else {
        text = `<b class="hl">${esc(d.title)}</b>${d.val ? ' — ' + esc(d.val) : ''}`;
        cap = d.val ? `${d.title}: ${d.val}` : d.title;
        notes.push(cap);
      }
      const ln = lineFor(bi, beats.length, lines);
      scenes.push({
        ln, svg: wrap(inner), badge: `Step ${bi + 1} of ${beats.length}`,
        text, caption: cap, focus: true,
        con: notes.map(n => `<span class="p">✓</span> ${esc(n)}`)
      });
    });

    // Final scene: everything + key bubble + tip
    const lastTk = beats.length && beats[beats.length - 1].tk && parts.length === 1 ? beats[beats.length - 1] : null;
    const all = parts.map((p, i) => `<g data-p="${i}">${html(p)}</g>`).join('') +
      (lastTk ? chipsRow(parts[0], lastTk.tk, lastTk.tk.toks.length - 1, true) : '');
    scenes.push({
      ln: one.ln, ok: one.ok, err: one.err, badge: 'Remember',
      svg: wrap((bubble ? html(bubble) : '') + all),
      text: `<b>💡 Remember:</b> ${one.text || ''}`,
      caption: '', key: bubble ? strip(bubble.textContent) : '',
      con: notes.map(n => `<span class="p">✓</span> ${esc(n)}`).concat(one.con || []),
      final: true
    });
    return scenes;
  }

  // ---------- Real-life analogy scene ----------
  function wrapText(text, maxChars) {
    const words = String(text).split(/\s+/), lines = [];
    let cur = '';
    words.forEach(w => {
      if ((cur + ' ' + w).trim().length > maxChars && cur) { lines.push(cur); cur = w; }
      else cur = (cur + ' ' + w).trim();
    });
    if (cur) lines.push(cur);
    return lines;
  }
  function textBlock(x, y, text, maxChars, size, color, weight, mono) {
    return wrapText(text, maxChars).map((ln, i) =>
      `<text x="${x}" y="${y + i * (size + 6)}" text-anchor="middle" font-size="${size}" font-weight="${weight}" fill="${color}"${mono ? ' font-family="DejaVu Sans Mono, monospace"' : ''}>${esc(ln)}</text>`).join('');
  }
  function analogyScene(topic) {
    const a = (window.ANALOGIES || {})[topic.slug];
    if (!a) return null;
    const [emoji, real, code] = a;
    const svg = C.svg(`
      <g class="c-enter">
        <rect x="18" y="18" width="335" height="270" rx="18" fill="#fff7ed" stroke="#ea580c" stroke-width="3"/>
        <rect x="18" y="18" width="335" height="34" rx="16" fill="#ea580c"/>
        <text x="185" y="41" text-anchor="middle" font-size="15" font-weight="900" fill="#fff">🌍 REAL LIFE</text>
        <text x="185" y="125" text-anchor="middle" font-size="62" class="c-bob">${emoji}</text>
        ${textBlock(185, 172, real, 40, 13.5, '#7c2d12', 800)}
      </g>
      <g class="c-enter late">
        <line x1="360" y1="153" x2="400" y2="153" stroke="#1e293b" stroke-width="3.5" class="c-flow" marker-end="url(#arr)"/>
        <text x="380" y="140" text-anchor="middle" font-size="10.5" font-weight="900" fill="#1e293b">same</text>
        <text x="380" y="176" text-anchor="middle" font-size="10.5" font-weight="900" fill="#1e293b">idea</text>
      </g>
      <g class="c-enter later">
        <rect x="407" y="18" width="335" height="270" rx="18" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/>
        <rect x="407" y="18" width="335" height="34" rx="16" fill="#2563eb"/>
        <text x="574" y="41" text-anchor="middle" font-size="15" font-weight="900" fill="#fff">💻 IN CODE / TESTING</text>
        <text x="574" y="125" text-anchor="middle" font-size="54">☕</text>
        ${textBlock(574, 172, code, 38, 13, '#1e3a8a', 800, true)}
      </g>`, 305);
    return {
      ln: 0, svg, badge: 'Real life',
      text: `<b>🌍 Real-life example:</b> ${esc(real)} <br><b>💻 In code:</b> <code>${esc(code)}</code>`,
      caption: `${emoji} ${real}`,
      con: [`<span class="i">// real life: ${esc(real)}</span>`]
    };
  }

  // ---------- Live DOM post-processing for each rendered scene ----------
  function fitTexts(svg) {
    svg.querySelectorAll('g').forEach(g => {
      const rects = [...g.querySelectorAll(':scope > rect')];
      if (!rects.length) return;
      const w = Math.max(...rects.map(r => Number(r.getAttribute('width')) || 0));
      if (!w) return;
      g.querySelectorAll(':scope > text[text-anchor="middle"]').forEach(t => {
        try {
          const len = t.getComputedTextLength();
          if (len > w - 12) { t.setAttribute('textLength', w - 14); t.setAttribute('lengthAdjust', 'spacingAndGlyphs'); }
        } catch (e) { /* not rendered */ }
      });
    });
  }

  function flowDots(svg, scope) {
    scope.querySelectorAll('line[marker-end]').forEach((ln, k) => {
      const x1 = +ln.getAttribute('x1'), y1 = +ln.getAttribute('y1'), x2 = +ln.getAttribute('x2'), y2 = +ln.getAttribute('y2');
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('r', '6'); c.setAttribute('fill', '#f97316'); c.setAttribute('stroke', '#1e293b'); c.setAttribute('stroke-width', '2');
      const m = document.createElementNS(NS, 'animateMotion');
      m.setAttribute('dur', '1.3s'); m.setAttribute('repeatCount', 'indefinite'); m.setAttribute('begin', (k * 0.25) + 's');
      m.setAttribute('path', `M ${x1} ${y1} L ${x2 - (x2 - x1) * 0.06} ${y2 - (y2 - y1) * 0.06}`);
      c.appendChild(m);
      ln.parentNode.appendChild(c);
    });
  }

  function spotlight(svg) {
    const now = svg.querySelector('[data-now]');
    if (!now) return;
    let bb;
    try { bb = now.getBBox(); } catch (e) { return; }
    if (!bb || !bb.width) return;
    const pad = 9;
    const r = document.createElementNS(NS, 'rect');
    r.setAttribute('x', bb.x - pad); r.setAttribute('y', bb.y - pad);
    r.setAttribute('width', bb.width + pad * 2); r.setAttribute('height', bb.height + pad * 2);
    r.setAttribute('rx', 16); r.setAttribute('class', 'spot');
    svg.appendChild(r);
    const vb = svg.viewBox.baseVal;
    const px = bb.x > 60 ? bb.x - pad - 30 : bb.x + bb.width + pad + 4;
    const py = Math.max(28, Math.min(vb.height - 6, bb.y + bb.height / 2 + 10));
    const t = document.createElementNS(NS, 'text');
    t.setAttribute('x', px); t.setAttribute('y', py); t.setAttribute('font-size', '26'); t.setAttribute('class', 'pointer');
    t.textContent = bb.x > 60 ? '👉' : '👈';
    svg.appendChild(t);
  }

  // ---------- Self-check quiz built from the topic's own facts ----------
  function buildQuiz(topic, scenes) {
    const others = window.TOPICS.filter(t => t !== topic && t.month === topic.month && t.subtitle);
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
    const qs = [];
    if (topic.subtitle && others.length >= 2) {
      const wrong = shuffle(others).slice(0, 2).map(t => strip(t.subtitle));
      qs.push({ q: `Which sentence describes “${strip(topic.short || topic.title)}”?`, right: strip(topic.subtitle), wrong });
    }
    const final = scenes[scenes.length - 1];
    if (final && final.key && others.length >= 2) {
      const otherCaps = shuffle(others).map(t => t._caption).filter(Boolean).slice(0, 2);
      if (otherCaps.length === 2) qs.push({ q: 'Which one is the key takeaway of THIS topic?', right: final.key, wrong: otherCaps });
    }
    return qs.map(x => ({ q: x.q, opts: shuffle([{ t: x.right, ok: true }, ...x.wrong.map(w => ({ t: w, ok: false }))]) }));
  }

  function renderQuiz(box, topic, scenes) {
    if (!box) return;
    const qs = buildQuiz(topic, scenes);
    if (!qs.length) { box.innerHTML = ''; return; }
    box.innerHTML = `<div class="quiz-head">🧠 Quick self-check <span>(answer after watching)</span></div>` + qs.map((x, qi) =>
      `<div class="quiz-q"><div class="qq">${qi + 1}. ${esc(x.q)}</div>` +
      x.opts.map((o, oi) => `<button class="qopt" data-q="${qi}" data-ok="${o.ok ? 1 : 0}">${esc(o.t)}</button>`).join('') +
      `<div class="qres" id="qres${qi}"></div></div>`).join('');
    box.querySelectorAll('.qopt').forEach(b => b.onclick = () => {
      const q = b.dataset.q;
      box.querySelectorAll(`.qopt[data-q="${q}"]`).forEach(x => { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('right'); });
      if (b.dataset.ok !== '1') b.classList.add('wrong');
      document.getElementById('qres' + q).innerHTML = b.dataset.ok === '1' ? '✅ Correct!' : '❌ Not quite — the green answer is right. Replay the cartoon to see why.';
    });
  }

  // ---------- Page renderer ----------
  function renderTopicPage(slug) {
    const idx = window.TOPICS.findIndex(t => t.slug === slug);
    const topic = window.TOPICS[idx];
    const bar = document.getElementById('topbar');
    if (bar && topic) {
      const prev = idx > 0 ? `<a class="nav-pill" href="${window.TOPICS[idx - 1].slug}.html">← ${esc(window.TOPICS[idx - 1].short || 'Prev')}</a>` : '';
      const next = idx < window.TOPICS.length - 1 ? `<a class="nav-pill" href="${window.TOPICS[idx + 1].slug}.html">${esc(window.TOPICS[idx + 1].short || 'Next')} →</a>` : '';
      const backHref = topic.hid ? `../../book.html#${topic.hid}` : '../../book.html';
      bar.innerHTML = `
        <div class="topbar-left">
          <a class="nav-pill" href="${backHref}">📖 Back to Section in Book</a>
          <a class="nav-pill" href="../index.html">🎬 All ${window.TOPICS.length} Topic Cartoons</a>
          <span class="badge-month">${esc(topic.month)}</span>
          <span class="badge-count">Topic ${idx + 1} / ${window.TOPICS.length}</span>
        </div>
        <div class="topbar-left">${prev}${next}</div>
      `;
    }
    if (!topic) {
      document.getElementById('narration').textContent = 'Topic not found: ' + slug;
      return;
    }

    document.title = topic.title + ' · Cartoon Animation';
    document.getElementById('tTitle').innerHTML = topic.titleHtml || esc(topic.title);
    document.getElementById('tSub').innerHTML = topic.subtitle || 'Step through the cartoon animation and change the inputs to watch how this topic works.';

    const inputsEl = document.getElementById('inputsArea');
    const state = {};
    (topic.inputs || []).forEach(inp => {
      state[inp.id] = inp.val;
      const lbl = document.createElement('label');
      lbl.textContent = inp.label + ':';
      inputsEl.appendChild(lbl);
      let el;
      if (inp.type === 'select') {
        el = document.createElement('select');
        inp.options.forEach(o => {
          const opt = document.createElement('option');
          opt.value = o.v; opt.textContent = o.t;
          if (o.v === inp.val) opt.selected = true;
          el.appendChild(opt);
        });
      } else {
        el = document.createElement('input');
        el.type = inp.type || 'text';
        el.value = inp.val;
        if (inp.min !== undefined) el.min = inp.min;
        if (inp.max !== undefined) el.max = inp.max;
        el.style.width = inp.w || '120px';
      }
      el.onchange = el.oninput = () => { state[inp.id] = el.value; };
      inputsEl.appendChild(el);
    });
    if ((topic.inputs || []).length) {
      const runBtn = document.createElement('button');
      runBtn.className = 'primary';
      runBtn.textContent = '🎬 Replay with my input';
      runBtn.onclick = () => start(true);
      inputsEl.appendChild(runBtn);
    } else {
      inputsEl.innerHTML = '<span class="kbd-hint">Keys: <kbd>Space</kbd> play/pause · <kbd>←</kbd> <kbd>→</kbd> scenes · <kbd>R</kbd> restart</span>';
    }

    const codeBox = document.getElementById('codeBox');
    const consoleBox = document.getElementById('consoleBox');
    const narration = document.getElementById('narration');
    const stageCanvas = document.getElementById('stageCanvas');
    const stageBadge = document.getElementById('stageBadge');
    const caption = document.getElementById('stageCaption');
    const quizBox = document.getElementById('quizBox');

    // Pre-compute every topic's takeaway caption once, used as quiz distractors.
    window.TOPICS.forEach(t => {
      if (t._caption !== undefined) return;
      try {
        const b = t.build(Object.fromEntries((t.inputs || []).map(i => [i.id, i.val])), C);
        const last = b.steps[b.steps.length - 1];
        t._caption = last.bubble || (last.svg && (last.svg.match(/<polygon[\s\S]*?<text[^>]*>([^<]+)<\/text>/) || [])[1]) || '';
        t._caption = strip(t._caption);
      } catch (e) { t._caption = ''; }
    });

    let curLines = [];
    let scenes = [];
    const player = new LabKit.StepPlayer({
      speechText: s => strip(s.text),
      onRender(s, i, all) {
        // Same scene already on screen (e.g. first press of Play): change nothing, so nothing blinks.
        if (stageCanvas._shown === s) return;
        LabKit.renderCode(codeBox, curLines, s.ln, s.ok, s.err);
        narration.innerHTML = s.text;
        narration.classList.remove('flash'); void narration.offsetWidth; narration.classList.add('flash');
        consoleBox.innerHTML = (s.con || []).map(l => `<div class="out-line">${l}</div>`).join('');
        consoleBox.scrollTop = consoleBox.scrollHeight;
        stageCanvas._shown = s;
        stageCanvas.innerHTML = s.svg;
        const svg = stageCanvas.querySelector('svg');
        if (svg) {
          fitTexts(svg);
          const scope = svg.querySelector('[data-now]') || (s.final || all.length === 1 || !svg.querySelector('[data-p]') ? svg : null);
          if (scope) flowDots(svg, scope);
          if (s.focus) spotlight(svg);
        }
        if (caption) {
          caption.innerHTML = s.caption ? esc(strip(s.caption)) : '';
          caption.style.display = s.caption ? '' : 'none';
          caption.classList.remove('flash'); void caption.offsetWidth; caption.classList.add('flash');
        }
        if (stageBadge) stageBadge.textContent = s.badge || `Scene ${i + 1}`;
        const active = codeBox.querySelector('.code-line.active');
        if (active) active.scrollIntoView({ block: 'nearest' });
        if (quizBox) quizBox.classList.toggle('show', i === all.length - 1);
      }
    });

    function start(auto) {
      const built = topic.build(state, C);
      curLines = built.lines;
      scenes = built.steps.length === 1 ? storyboard(topic, built) : built.steps.map((s, k, arr) => {
        const bub = s.bubble || (s.svg && (s.svg.match(/<polygon[\s\S]*?<text[^>]*>([^<]+)<\/text>/) || [])[1]) || '';
        return Object.assign({}, s, { caption: s.caption || '', key: strip(bub), final: k === arr.length - 1 });
      });
      if (built.steps.length > 1) { const an = analogyScene(topic); if (an) scenes.unshift(an); }
      player.setSteps(scenes, auto);
      renderQuiz(quizBox, topic, scenes);
    }
    start(false);
    const deep = /scene=(\d+)/.exec(location.hash);
    if (deep) { player.go(Number(deep[1]) - 1); return; }
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce && scenes.length > 1) setTimeout(() => { if (!player.playing && player.idx === 0) player.play(); }, 900);
  }

  // Helper to build rich cartoon flow scenes cleanly for any topic
  window.CartoonBuilder = {
    // A topic with an existing slug replaces the old one in place (used by the car OOP set).
    register(list) {
      list.forEach(t => {
        const i = window.TOPICS.findIndex(x => x.slug === t.slug);
        if (i >= 0) window.TOPICS[i] = t; else window.TOPICS.push(t);
      });
    },
    scenes(cfg) {
      return {
        slug: cfg.slug,
        short: cfg.short || cfg.title,
        month: cfg.month,
        title: cfg.title,
        subtitle: cfg.subtitle,
        inputs: cfg.inputs || [],
        build(vals, C) {
          const built = cfg.make(vals, C);
          return {
            lines: built.lines,
            steps: built.steps.map(st => ({
              ln: st.ln, ok: st.ok, err: st.err, con: st.con, text: st.text, badge: st.badge, bubble: st.bubble,
              svg: st.svg || C.svg(`
                ${st.bubble ? C.bubble(165, 12, st.bubble, 430, st.bBg || '#fef9c3') : ''}
                ${st.body || ''}
              `, st.h || 305)
            }))
          };
        }
      };
    }
  };

  window.renderTopicPage = renderTopicPage;
})();
