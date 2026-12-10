// PowerCert-style 2D Cartoon SVG Sprite Library + Step Player for Version 3.
(function () {
  const LABS = [
    { file: 'java-compile-run.html', month: 'Month 1 · Day 1', title: 'Compile, Bytecode & JVM (Chef & Robot)' },
    { file: 'java-variables-casting.html', month: 'Month 1 · Days 2–4', title: 'Variables, Casting & Scanner Conveyor' },
    { file: 'java-conditions-loops.html', month: 'Month 1 · Days 5–6', title: 'Loops & Digit-Peeler Machine' },
    { file: 'java-methods-stack.html', month: 'Month 1 · Days 7–8', title: 'Call Stack Plates & Pass-by-Value' },
    { file: 'java-arrays-strings.html', month: 'Month 1 · Days 9–13', title: 'String Pool Locker vs Heap Island' },
    { file: 'java-oop-objects.html', month: 'Month 1 · Days 15–17', title: 'Blueprint Factory, Heap Houses & static Sign' },
    { file: 'java-inheritance-super.html', month: 'Month 1 · Day 18', title: 'Two-Floor House (BasePage + LoginPage)' },
    { file: 'java-overriding.html', month: 'Month 1 · Day 19', title: 'Overriding: One Remote, Different Cars!' },
    { file: 'java-abstraction-enum.html', month: 'Month 1 · Days 20–21', title: 'Abstract Template & Traffic-Light Enum' },
    { file: 'java-collections.html', month: 'Month 1 · Days 22–23', title: 'Train (List) vs Bouncer (Set) vs Mailboxes (Map)' },
    { file: 'java-exceptions-streams.html', month: 'Month 1 · Days 24–26', title: 'Safety Net (try/catch) & Factory Conveyor (Stream)' },
    { file: 'selenium-locators.html', month: 'Month 2 · Weeks 5–6', title: 'Magnifying Glass Locator Playground' },
    { file: 'selenium-waits-actions.html', month: 'Month 2 · Weeks 7–8', title: 'Patient Robot (WebDriverWait) vs Impatient Crash' },
    { file: 'testng-lifecycle.html', month: 'Month 3 · Week 9', title: 'TestNG Stage Play & Clipboard SoftAssert' },
    { file: 'pom-threadlocal.html', month: 'Month 3 · Weeks 10–12', title: '3-Lane Highway: Colliding Cars vs ThreadLocal Lanes' },
    { file: 'api-rest-assured.html', month: 'Month 4 · Weeks 13–15', title: 'Postman Delivery Van: Request -> Server -> Response' },
    { file: 'sql-joins-visualizer.html', month: 'Month 4 · Week 16', title: 'Puzzle-Piece Table Matcher (SQL JOINs)' },
    { file: 'git-branching-pr.html', month: 'Month 5 · Week 17', title: 'Git Snapshots: Workbench -> Camera -> Cloud' },
    { file: 'cicd-docker-grid.html', month: 'Month 5 · Weeks 18–19', title: 'Factory Line & Docker Shipping Containers' },
    { file: 'playwright-auto-wait.html', month: 'Month 5 · Weeks 20–21', title: 'Playwright 5-Light Traffic Inspector' },
    { file: 'cucumber-bdd-flow.html', month: 'Month 6 · Week 22', title: 'English Translator (Gherkin -> Java Robot)' },
    { file: 'ai-self-healing.html', month: 'Month 6 · Week 23', title: 'AI Detective Robot & Safety Guardrail' }
  ];

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function initNav() {
    const file = location.pathname.split('/').pop();
    const idx = LABS.findIndex(l => l.file === file);
    const cur = LABS[idx];
    const bar = document.getElementById('topbar');
    if (!bar || bar.children.length) return;
    const prev = idx > 0 ? `<a class="nav-pill" href="${LABS[idx - 1].file}">← Prev Cartoon</a>` : '';
    const next = idx >= 0 && idx < LABS.length - 1 ? `<a class="nav-pill" href="${LABS[idx + 1].file}">Next Cartoon →</a>` : '';
    const badge = cur ? `<span class="badge-month">${esc(cur.month)}</span>` : '';
    bar.innerHTML = `
      <div class="topbar-left">
        <a class="nav-pill" href="../book.html">📖 Back to Book v3</a>
        <a class="nav-pill" href="index.html">🎬 All ${LABS.length} Cartoons</a>
        ${badge}
      </div>
      <div class="topbar-left">${prev}${next}</div>
    `;
  }

  function renderCode(container, lines, activeLine, okLines, errLines) {
    const okSet = new Set(okLines || []);
    const errSet = new Set(errLines || []);
    container.innerHTML = lines.map((line, i) => {
      const ln = i + 1;
      const cls = ['code-line'];
      if (ln === activeLine) cls.push('active');
      if (okSet.has(ln)) cls.push('ok');
      if (errSet.has(ln)) cls.push('err');
      return `<div class="${cls.join(' ')}"><span class="ln">${ln}</span><span>${esc(line)}</span></div>`;
    }).join('');
  }

  // Reusable PowerCert-style 2D Cartoon SVG sprites (coordinate space 760x350)
  const C = {
    svg(inner, h = 350) {
      return `<svg viewBox="0 0 760 ${h}" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans, system-ui, sans-serif">
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
          </marker>
          <marker id="arrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
          </marker>
          <marker id="arrRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
          </marker>
        </defs>
        ${inner}
      </svg>`;
    },
    person(x, y, label, shirt = '#3b82f6', mood = 'happy', active = false) {
      const mouth = mood === 'sad' ? `M ${x-7} ${y+6} Q ${x} ${y} ${x+7} ${y+6}` : (mood === 'wow' ? `M ${x-4} ${y+3} A 4 4 0 1 0 ${x+4} ${y+3} A 4 4 0 1 0 ${x-4} ${y+3}` : `M ${x-7} ${y+2} Q ${x} ${y+9} ${x+7} ${y+2}`);
      return `<g class="${active ? 'c-bob' : ''}">
        <rect x="${x-22}" y="${y+16}" width="44" height="42" rx="14" fill="${shirt}" stroke="#1e293b" stroke-width="2.8"/>
        <circle cx="${x}" cy="${y}" r="20" fill="#fde68a" stroke="#1e293b" stroke-width="2.8"/>
        <path d="M ${x-18} ${y-6} Q ${x} ${y-24} ${x+18} ${y-6}" fill="#334155" stroke="#1e293b" stroke-width="2"/>
        <circle cx="${x-6}" cy="${y-2}" r="2.5" fill="#1e293b"/>
        <circle cx="${x+6}" cy="${y-2}" r="2.5" fill="#1e293b"/>
        <path d="${mouth}" fill="none" stroke="#1e293b" stroke-width="2.3" stroke-linecap="round"/>
        <rect x="${x-48}" y="${y+62}" width="96" height="22" rx="8" fill="#fff" stroke="#1e293b" stroke-width="2"/>
        <text x="${x}" y="${y+77}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">${esc(label)}</text>
      </g>`;
    },
    robot(x, y, label, color = '#60a5fa', active = false, mood = 'ok') {
      const eye = mood === 'err' ? '#ef4444' : '#fef08a';
      return `<g class="${active ? 'c-bob' : ''}">
        <line x1="${x}" y1="${y-28}" x2="${x}" y2="${y-18}" stroke="#1e293b" stroke-width="3"/>
        <circle cx="${x}" cy="${y-31}" r="5" fill="${eye}" stroke="#1e293b" stroke-width="2.2"/>
        <rect x="${x-24}" y="${y-18}" width="48" height="36" rx="10" fill="${color}" stroke="#1e293b" stroke-width="2.8"/>
        <circle cx="${x-9}" cy="${y-2}" r="5" fill="${eye}" stroke="#1e293b" stroke-width="2"/>
        <circle cx="${x+9}" cy="${y-2}" r="5" fill="${eye}" stroke="#1e293b" stroke-width="2"/>
        <rect x="${x-10}" y="${y+8}" width="20" height="4" rx="2" fill="#1e293b"/>
        <rect x="${x-28}" y="${y+20}" width="56" height="38" rx="10" fill="#e2e8f0" stroke="#1e293b" stroke-width="2.8"/>
        <rect x="${x-14}" y="${y+28}" width="28" height="16" rx="4" fill="#0f172a"/>
        <text x="${x}" y="${y+40}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#4ade80">${mood==='err'?'ERR':'RUN'}</text>
        <rect x="${x-54}" y="${y+62}" width="108" height="22" rx="8" fill="#fff" stroke="#1e293b" stroke-width="2"/>
        <text x="${x}" y="${y+77}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">${esc(label)}</text>
      </g>`;
    },
    car(x, y, label, color = '#22c55e', active = false) {
      return `<g class="${active ? 'c-bob' : ''}">
        <path d="M ${x-46} ${y+18} L ${x-36} ${y-6} L ${x+28} ${y-6} L ${x+48} ${y+18} Z" fill="${color}" stroke="#1e293b" stroke-width="2.8"/>
        <rect x="${x-56}" y="${y+16}" width="114" height="24" rx="9" fill="${color}" stroke="#1e293b" stroke-width="2.8"/>
        <rect x="${x-26}" y="${y-1}" width="24" height="14" rx="3" fill="#e0f2fe" stroke="#1e293b" stroke-width="2"/>
        <rect x="${x+4}" y="${y-1}" width="22" height="14" rx="3" fill="#e0f2fe" stroke="#1e293b" stroke-width="2"/>
        <circle cx="${x-32}" cy="${y+42}" r="11" fill="#334155" stroke="#1e293b" stroke-width="2.8"/>
        <circle cx="${x-32}" cy="${y+42}" r="4" fill="#cbd5e1"/>
        <circle cx="${x+32}" cy="${y+42}" r="11" fill="#334155" stroke="#1e293b" stroke-width="2.8"/>
        <circle cx="${x+32}" cy="${y+42}" r="4" fill="#cbd5e1"/>
        <text x="${x}" y="${y+32}" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">${esc(label)}</text>
      </g>`;
    },
    box(x, y, w, h, title, val = '', fill = '#fff', stroke = '#1e293b', active = false) {
      return `<g class="${active ? 'c-pop' : ''}">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="2.8"/>
        <rect x="${x}" y="${y}" width="${w}" height="24" rx="10" fill="${stroke}"/>
        <text x="${x + w/2}" y="${y + 16}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">${esc(title)}</text>
        <text x="${x + w/2}" y="${y + 24 + (h - 24)/2 + 4}" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">${esc(val)}</text>
      </g>`;
    },
    server(x, y, label, color = '#818cf8', active = false) {
      return `<g class="${active ? 'c-bob' : ''}">
        <rect x="${x-36}" y="${y-32}" width="72" height="76" rx="10" fill="${color}" stroke="#1e293b" stroke-width="2.8"/>
        <rect x="${x-26}" y="${y-22}" width="52" height="14" rx="4" fill="#1e293b"/>
        <circle cx="${x+16}" cy="${y-15}" r="3.5" fill="#4ade80"/>
        <rect x="${x-26}" y="${y-2}" width="52" height="14" rx="4" fill="#1e293b"/>
        <circle cx="${x+16}" cy="${y+5}" r="3.5" fill="#facc15"/>
        <rect x="${x-26}" y="${y+18}" width="52" height="14" rx="4" fill="#1e293b"/>
        <circle cx="${x+16}" cy="${y+25}" r="3.5" fill="#60a5fa"/>
        <rect x="${x-50}" y="${y+48}" width="100" height="22" rx="8" fill="#fff" stroke="#1e293b" stroke-width="2"/>
        <text x="${x}" y="${y+63}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">${esc(label)}</text>
      </g>`;
    },
    bubble(x, y, text, w = 220, bg = '#fff') {
      return `<g class="c-pop">
        <rect x="${x}" y="${y}" width="${w}" height="44" rx="12" fill="${bg}" stroke="#1e293b" stroke-width="2.4"/>
        <polygon points="${x+24},${y+44} ${x+38},${y+44} ${x+22},${y+56}" fill="${bg}" stroke="#1e293b" stroke-width="2.4"/>
        <line x1="${x+25}" y1="${y+44}" x2="${x+37}" y2="${y+44}" stroke="${bg}" stroke-width="3.5"/>
        <text x="${x + w/2}" y="${y + 26}" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">${esc(text)}</text>
      </g>`;
    },
    arrow(x1, y1, x2, y2, label = '', active = false, color = '#1e293b') {
      const mk = color === '#dc2626' ? 'url(#arrRed)' : (color === '#2563eb' ? 'url(#arrBlue)' : 'url(#arr)');
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - 8;
      return `<g>
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${active?3.5:2.5}" class="${active?'c-flow':''}" marker-end="${mk}"/>
        ${label ? `<rect x="${mx-48}" y="${my-11}" width="96" height="18" rx="6" fill="#fff" stroke="${color}" stroke-width="1.5"/>
        <text x="${mx}" y="${my+2}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${color}">${esc(label)}</text>` : ''}
      </g>`;
    },
    packet(x, y, text, bg = '#fde047') {
      return `<g class="c-bob">
        <rect x="${x-46}" y="${y-18}" width="92" height="36" rx="8" fill="${bg}" stroke="#1e293b" stroke-width="2.4"/>
        <text x="${x}" y="${y+5}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">${esc(text)}</text>
      </g>`;
    },
    trafficLight(x, y, state = 'green') {
      return `<g>
        <rect x="${x-16}" y="${y}" width="32" height="78" rx="8" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
        <circle cx="${x}" cy="${y+16}" r="8" fill="${state==='red'?'#ef4444':'#475569'}"/>
        <circle cx="${x}" cy="${y+39}" r="8" fill="${state==='amber'?'#facc15':'#475569'}"/>
        <circle cx="${x}" cy="${y+62}" r="8" fill="${state==='green'?'#22c55e':'#475569'}"/>
      </g>`;
    },
    lockerRow(x, y, items, hlIdx = -1, errIdx = -1, label = 'Array Lockers') {
      const cells = items.map((val, i) => {
        const cx = x + i * 98;
        const isErr = i === errIdx, isHl = i === hlIdx;
        const fill = isErr ? '#fee2e2' : (isHl ? '#fef3c7' : '#dbeafe');
        const stroke = isErr ? '#dc2626' : (isHl ? '#d97706' : '#2563eb');
        return `<g class="${isHl || isErr ? 'c-pop' : ''}">
          <rect x="${cx}" y="${y}" width="88" height="68" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2.8"/>
          <rect x="${cx}" y="${y}" width="88" height="22" rx="8" fill="${stroke}"/>
          <text x="${cx+44}" y="${y+15}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">index [${i}]</text>
          <text x="${cx+44}" y="${y+51}" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f172a">${esc(val)}</text>
        </g>`;
      }).join('');
      return `<g>
        <text x="${x}" y="${y-10}" font-size="12" font-weight="800" fill="#1e293b">${esc(label)}</text>
        ${cells}
      </g>`;
    },
    grid2d(x, y, matrix, hr = -1, hc = -1, title = '2D Table [row][col]') {
      let out = `<text x="${x}" y="${y-8}" font-size="12" font-weight="800" fill="#1e293b">${esc(title)}</text>`;
      matrix.forEach((row, r) => {
        row.forEach((val, c) => {
          const cx = x + c * 92, cy = y + r * 48;
          const hit = r === hr && c === hc;
          out += `<rect x="${cx}" y="${cy}" width="84" height="40" rx="8" fill="${hit?'#fef08a':'#e0f2fe'}" stroke="${hit?'#d97706':'#2563eb'}" stroke-width="2.4"/>
            <text x="${cx+42}" y="${cy+15}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">[${r}][${c}]</text>
            <text x="${cx+42}" y="${cy+31}" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">${esc(val)}</text>`;
        });
      });
      return `<g>${out}</g>`;
    },
    cloud(x, y, label, color = '#dbeafe') {
      return `<g class="c-bob">
        <path d="M ${x-48} ${y+18} Q ${x-65} ${y+18} ${x-65} ${y} Q ${x-65} ${y-22} ${x-40} ${y-22} Q ${x-30} ${y-44} ${x} ${y-44} Q ${x+32} ${y-44} ${x+42} ${y-20} Q ${x+66} ${y-18} ${x+66} ${y+2} Q ${x+66} ${y+18} ${x+46} ${y+18} Z" fill="${color}" stroke="#1e293b" stroke-width="2.8"/>
        <text x="${x}" y="${y-4}" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">${esc(label)}</text>
      </g>`;
    },
    shield(x, y, label, ok = true) {
      return `<g class="c-pop">
        <path d="M ${x} ${y-38} L ${x+44} ${y-22} L ${x+38} ${y+18} Q ${x} ${y+44} ${x} ${y+44} Q ${x} ${y+44} ${x-38} ${y+18} L ${x-44} ${y-22} Z" fill="${ok?'#dcfce7':'#fee2e2'}" stroke="${ok?'#16a34a':'#dc2626'}" stroke-width="3"/>
        <text x="${x}" y="${y+5}" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">${esc(label)}</text>
      </g>`;
    },
    checklist(x, y, items, title = 'Checklist') {
      const h = 36 + items.length * 28;
      const rows = items.map((it, i) => {
        const mark = it.ok === true ? '✅' : (it.ok === false ? '❌' : '⏳');
        const col = it.ok === true ? '#166534' : (it.ok === false ? '#991b1b' : '#475569');
        return `<text x="${x+14}" y="${y+48+i*28}" font-size="12" font-weight="700" fill="${col}">${mark} ${esc(it.t)}</text>`;
      }).join('');
      return `<g class="c-pop">
        <rect x="${x}" y="${y}" width="265" height="${h}" rx="12" fill="#fff" stroke="#1e293b" stroke-width="2.8"/>
        <rect x="${x}" y="${y}" width="265" height="26" rx="10" fill="#1e293b"/>
        <text x="${x+132}" y="${y+17}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">${esc(title)}</text>
        ${rows}
      </g>`;
    }
  };

  // Step player v3.1: reading-time aware timing, optional voice narration,
  // clickable progress dots and keyboard control (← → Space R).
  class StepPlayer {
    constructor(opts) {
      this.onRender = opts.onRender;
      this.speechText = opts.speechText || (s => String(s.text || '').replace(/<[^>]+>/g, ''));
      this.steps = [];
      this.idx = 0;
      this.timer = null;
      this.playing = false;
      this.factor = 1;
      this.voice = false;
      this.btnPlay = document.getElementById('btnPlay');
      this.btnPrev = document.getElementById('btnPrev');
      this.btnNext = document.getElementById('btnNext');
      this.btnReset = document.getElementById('btnReset');
      this.btnVoice = document.getElementById('btnVoice');
      this.speedSel = document.getElementById('speedSel');
      this.stepMeta = document.getElementById('stepMeta');
      this.dots = document.getElementById('progressDots');

      if (this.btnPlay) this.btnPlay.onclick = () => this.toggle();
      if (this.btnPrev) this.btnPrev.onclick = () => { this.pause(); this.go(this.idx - 1); };
      if (this.btnNext) this.btnNext.onclick = () => { this.pause(); this.go(this.idx + 1); };
      if (this.btnReset) this.btnReset.onclick = () => { this.pause(); this.go(0); };
      if (this.speedSel) {
        this.factor = Number(this.speedSel.value) / 1000 || 1;
        this.speedSel.onchange = () => { this.factor = Number(this.speedSel.value) / 1000 || 1; if (this.playing) this.schedule(); };
      }
      if (this.btnVoice) {
        if (!('speechSynthesis' in window)) this.btnVoice.style.display = 'none';
        this.btnVoice.onclick = () => {
          this.voice = !this.voice;
          this.btnVoice.classList.toggle('on', this.voice);
          this.btnVoice.textContent = this.voice ? '🔊 Voice on' : '🔈 Voice off';
          if (!this.voice) speechSynthesis.cancel(); else this.speak(() => { if (this.playing) this.schedule(); });
        };
      }
      document.addEventListener('keydown', e => {
        const tag = (e.target && e.target.tagName) || '';
        if (/INPUT|SELECT|TEXTAREA/.test(tag)) return;
        if (e.key === 'ArrowRight') { this.pause(); this.go(this.idx + 1); }
        else if (e.key === 'ArrowLeft') { this.pause(); this.go(this.idx - 1); }
        else if (e.key === ' ') { e.preventDefault(); this.toggle(); }
        else if (e.key === 'r' || e.key === 'R') { this.pause(); this.go(0); }
      });
    }
    setSteps(steps, autoPlay) {
      this.pause();
      this.steps = steps || [];
      this.idx = 0;
      this.buildDots();
      this.render();
      if (autoPlay && this.steps.length > 1) this.play();
    }
    buildDots() {
      if (!this.dots) return;
      this.dots.innerHTML = this.steps.map((s, i) =>
        `<button class="pdot" data-i="${i}" title="Scene ${i + 1}${s.badge ? ': ' + esc(s.badge) : ''}"></button>`).join('');
      this.dots.querySelectorAll('.pdot').forEach(b => b.onclick = () => { this.pause(); this.go(Number(b.dataset.i)); });
    }
    go(n) {
      if (!this.steps.length) return;
      const to = Math.max(0, Math.min(this.steps.length - 1, n));
      if (to === this.idx) return;          // already showing it: do not redraw (avoids a blink)
      this.idx = to;
      this.render();
      if (this.voice && !this.playing) this.speak();
    }
    // Time to read the narration + caption: ~230 ms per word, 2.2–8 s per scene.
    dwell() {
      const s = this.steps[this.idx] || {};
      const words = (this.speechText(s) + ' ' + String(s.caption || '').replace(/<[^>]+>/g, '')).split(/\s+/).filter(Boolean).length;
      return Math.max(2200, Math.min(8000, 1200 + words * 230)) * this.factor;
    }
    speak(done) {
      if (!this.voice || !('speechSynthesis' in window)) { if (done) done(); return; }
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(this.speechText(this.steps[this.idx] || {}));
      u.rate = Math.min(1.6, Math.max(0.7, 1 / this.factor));
      let fired = false;
      const fin = () => { if (!fired) { fired = true; if (done) done(); } };
      u.onend = fin; u.onerror = fin;
      speechSynthesis.speak(u);
    }
    schedule() {
      clearTimeout(this.timer);
      const next = () => {
        if (!this.playing) return;
        if (this.idx < this.steps.length - 1) { this.idx++; this.render(); this.schedule(); }
        else this.pause(true);
      };
      if (this.voice) this.speak(() => { this.timer = setTimeout(next, 450); });
      else this.timer = setTimeout(next, this.dwell());
    }
    play() {
      // Only redraw when restarting from the last scene. Redrawing the scene that is
      // already on screen restarts its entry animations and makes it blink.
      const restart = this.idx >= this.steps.length - 1;
      if (restart) this.idx = 0;
      this.playing = true;
      if (restart) this.render();
      if (this.btnPlay) this.btnPlay.textContent = '⏸ Pause';
      this.schedule();
    }
    pause(keepVoice) {
      this.playing = false;
      clearTimeout(this.timer); this.timer = null;
      if (!keepVoice && 'speechSynthesis' in window) speechSynthesis.cancel();
      if (this.btnPlay) this.btnPlay.textContent = this.idx >= this.steps.length - 1 && this.steps.length > 1 ? '↻ Replay' : '▶ Play';
    }
    toggle() { if (this.playing) this.pause(); else this.play(); }
    render() {
      const step = this.steps[this.idx];
      if (!step) return;
      if (this.stepMeta) this.stepMeta.textContent = `Scene ${this.idx + 1} / ${this.steps.length}`;
      if (this.btnPrev) this.btnPrev.disabled = this.idx === 0;
      if (this.btnNext) this.btnNext.disabled = this.idx >= this.steps.length - 1;
      if (this.dots) this.dots.querySelectorAll('.pdot').forEach((d, i) => {
        d.classList.toggle('done', i < this.idx); d.classList.toggle('cur', i === this.idx);
      });
      this.onRender(step, this.idx, this.steps);
    }
  }

  // 📋 Copy button for every "Code & Notes" panel (copies the code without line numbers).
  function copyText(txt) {
    const old = () => new Promise((ok, fail) => {
      const ta = document.createElement('textarea');
      ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? ok() : fail(); } catch (e) { fail(e); }
      ta.remove();
    });
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(txt).catch(old);
    return old();
  }
  function initCopy() {
    document.querySelectorAll('.code-lines').forEach(box => {
      const head = box.parentElement && box.parentElement.querySelector('.card-head');
      if (!head || head.querySelector('.code-copy')) return;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'code-copy'; b.title = 'Copy this code';
      b.textContent = '📋 Copy';
      b.addEventListener('click', () => {
        const txt = [...box.querySelectorAll('.code-line')]
          .map(l => (l.querySelector('span:last-child') || l).textContent).join('\n').replace(/\s+$/, '');
        copyText(txt).then(() => { b.textContent = '✓ Copied!'; b.classList.add('done'); }, () => {
          b.textContent = 'Press Ctrl+C';
          const r = document.createRange(); r.selectNodeContents(box);
          const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
        });
        clearTimeout(b._t);
        b._t = setTimeout(() => { b.textContent = '📋 Copy'; b.classList.remove('done'); }, 1800);
      });
      const pill = head.querySelector('.pill');
      if (pill) head.insertBefore(b, pill); else head.appendChild(b);
    });
  }

  // Dark mode: same saved choice as the book (localStorage 'book-theme')
  try { if (localStorage.getItem('book-theme') === 'dark') document.documentElement.classList.add('dark'); } catch (e) {}
  function initTheme() {
    if (document.getElementById('themeBtn')) return;
    const h = document.documentElement, b = document.createElement('button');
    b.id = 'themeBtn'; b.type = 'button'; b.className = 'themebtn'; b.title = 'Switch dark / light mode';
    const show = () => { const d = h.classList.contains('dark'); b.textContent = d ? '\u2600\uFE0F' : '\u{1F319}'; b.title = b.ariaLabel = d ? 'Switch to light mode' : 'Switch to dark mode'; b.setAttribute('aria-pressed', d); };
    b.addEventListener('click', () => { const d = h.classList.toggle('dark'); try { localStorage.setItem('book-theme', d ? 'dark' : 'light'); } catch (e) {} show(); });
    show(); document.body.appendChild(b);
  }
  document.addEventListener('DOMContentLoaded', initTheme);

  window.LabKit = { LABS, esc, initNav, renderCode, StepPlayer, C, initCopy };
  document.addEventListener('DOMContentLoaded', initNav);
  document.addEventListener('DOMContentLoaded', initCopy);
})();
