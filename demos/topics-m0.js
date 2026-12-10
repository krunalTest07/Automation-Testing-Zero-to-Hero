// Month 0: Before You Start (6 sub-topics)
(function () {
  const B = CartoonBuilder;
  const M = 'Before You Start';
  B.register([
    B.scenes({
      slug: 'm0-daily-routine', month: M, title: 'Daily routine (1.5 to 2 hours)',
      subtitle: 'See how 15 + 45 + 45 + 10 minutes each day turns a manual tester into an SDET in 26 weeks.',
      inputs: [{ id: 'day', label: 'Study Day', type: 'select', val: 'weekday', options: [{ v: 'weekday', t: 'Mon–Fri (Lesson + Tasks)' }, { v: 'sat', t: 'Saturday (Mini Project)' }, { v: 'sun', t: 'Sunday (Interview Revision)' }] }],
      make(v, C) {
        const lines = ['// 1. 15 min: Revise yesterday', '// 2. 45 min: Type lesson code by hand', '// 3. 45 min: Solve tasks (20m solo first!)', '// 4. 10 min: git push + 3-line notes'];
        if (v.day === 'sat') return { lines: ['// Saturday: Weekly Mini-Project', 'buildProject();', 'gitPushToGitHub();'], steps: [
          { ln: 2, bubble: 'Saturday = Build real project without peeking!', body: C.person(120, 140, 'You', '#2563eb', 'happy', true) + C.arrow(170, 165, 290, 165, 'build', true) + C.box(300, 110, 220, 90, 'Saturday Project', 'Combines Mon–Fri skills!', '#dcfce7', '#16a34a', true), text: 'Saturdays combine the whole week into one working GitHub project.' },
          { ln: 3, ok: [3], bubble: 'Green square on GitHub!', body: C.box(140, 110, 210, 90, 'Project Done', 'All tasks passing', '#dcfce7', '#16a34a') + C.arrow(360, 155, 470, 155, 'push', true) + C.cloud(575, 155, 'GitHub Portfolio', '#dbeafe'), text: 'Push to GitHub so recruiters see consistent real coding.' }
        ]};
        if (v.day === 'sun') return { lines: ['// Sunday: Interview Check', 'answerOutLoud();', 'reviseWeakSpots();'], steps: [
          { ln: 2, bubble: 'Speak answers out loud like a real interview!', body: C.person(130, 140, 'Interviewer', '#7c3aed') + C.arrow(200, 165, 340, 165, 'asks', true) + C.person(420, 140, 'You (Ready!)', '#16a34a', 'happy', true), text: 'Sunday is for revising the week and answering interview questions out loud.' }
        ]};
        return { lines, steps: [
          { ln: 1, bubble: '15 min: Warm up yesterday\'s code!', body: C.box(40, 115, 160, 85, '1. Revise', '15 min', '#dbeafe', '#2563eb', true) + C.box(220, 115, 160, 85, '2. Type Code', '45 min', '#f1f5f9', '#94a3b8') + C.box(400, 115, 160, 85, '3. Tasks', '45 min', '#f1f5f9', '#94a3b8') + C.box(580, 115, 145, 85, '4. Git Push', '10 min', '#f1f5f9', '#94a3b8'), text: 'First 15 minutes: open yesterday\'s file and explain it to yourself.' },
          { ln: 2, bubble: 'Type every line—NO copy-paste!', body: C.box(40, 115, 160, 85, '1. Revise', 'Done ✓', '#dcfce7', '#16a34a') + C.box(220, 115, 160, 85, '2. Type Code', 'Muscle memory!', '#fef3c7', '#d97706', true) + C.box(400, 115, 160, 85, '3. Tasks', '45 min', '#f1f5f9', '#94a3b8') + C.box(580, 115, 145, 85, '4. Git Push', '10 min', '#f1f5f9', '#94a3b8'), text: 'Typing builds finger memory for whiteboard & live-coding interviews.' },
          { ln: 3, bubble: 'Try solo for 20 min before peeking!', body: C.box(40, 115, 160, 85, '1. Revise', 'Done ✓', '#dcfce7', '#16a34a') + C.box(220, 115, 160, 85, '2. Type Code', 'Done ✓', '#dcfce7', '#16a34a') + C.box(400, 115, 160, 85, '3. Tasks', 'Solve solo!', '#fef3c7', '#d97706', true) + C.box(580, 115, 145, 85, '4. Git Push', '10 min', '#f1f5f9', '#94a3b8'), text: 'Struggling for 20 minutes is where real problem-solving skill forms.' },
          { ln: 4, ok: [4], bubble: 'Saved to GitHub + 3-line daily note!', body: C.box(40, 115, 160, 85, '1. Revise', 'Done ✓', '#dcfce7', '#16a34a') + C.box(220, 115, 160, 85, '2. Type Code', 'Done ✓', '#dcfce7', '#16a34a') + C.box(400, 115, 160, 85, '3. Tasks', 'Done ✓', '#dcfce7', '#16a34a') + C.box(580, 115, 145, 85, '4. Git Push', 'Saved ✓', '#dcfce7', '#16a34a', true), text: 'Push every day and write 3 quick notes: learned, confused, next.' }
        ]};
      }
    }),
    B.scenes({
      slug: 'm0-six-month-map', month: M, title: 'The 6-month map',
      subtitle: 'Click Play to ride the 6-Month Roadmap Train from Manual Tester to Job-Ready SDET.',
      make(v, C) {
        const ms = [['M1: Java', '40+ programs'], ['M2: Selenium', '15 pages'], ['M3: POM', 'Project 1'], ['M4: API+SQL', 'Project 2'], ['M5: CI+PW', 'Docker+TS'], ['M6: BDD+AI', 'Job Ready!']];
        return {
          lines: ['// Month 1: Java -> Month 2: Selenium', '// Month 3: TestNG + POM Framework', '// Month 4: API + SQL -> Month 5: CI/CD + Playwright', '// Month 6: Cucumber + AI + Interviews'],
          steps: ms.map((m, idx) => ({
            ln: Math.min(4, Math.floor(idx/2)+1), ok: idx===5?[4]:[],
            bubble: `Station ${idx+1}: ${m[0]} -> Finish with ${m[1]}!`,
            body: ms.map((x, i) => C.box(25 + i*120, 115, 112, 85, x[0], x[1], i===idx?'#fef3c7':(i<idx?'#dcfce7':'#f1f5f9'), i===idx?'#d97706':(i<idx?'#16a34a':'#64748b'), i===idx)).join('') + C.car(80 + idx*118, 225, 'You', '#2563eb', true),
            text: `<b>${m[0]}</b>: You graduate this month with <b>${m[1]}</b>!`
          }))
        };
      }
    }),
    B.scenes({
      slug: 'm0-what-to-install', month: M, title: 'What to install',
      subtitle: 'See why every tool in your free toolbox has one specific job.',
      make(v, C) {
        const tools = [['JDK 21', 'Java Engine'], ['IntelliJ', 'Java Editor'], ['Maven', 'Lib Downloader'], ['Git', 'Time Machine'], ['Node 22 + VS Code', 'Playwright'], ['Postman', 'API Tester']];
        return {
          lines: ['// Free Automation Toolbox:', 'JDK 21 + IntelliJ + Maven + Git', 'Chrome + Node 22 + VS Code + Postman'],
          steps: [
            { ln: 2, bubble: 'Java Squad: JDK + IntelliJ + Maven + Git', body: tools.slice(0,4).map((t,i)=>C.box(35+i*175, 115, 160, 88, t[0], t[1], '#dbeafe', '#2563eb', true)).join(''), text: 'Month 1–4 tools: JDK runs Java, IntelliJ writes it, Maven downloads Selenium/TestNG, Git saves history.' },
            { ln: 3, ok: [3], bubble: 'Web, API & Playwright Squad ready!', body: tools.map((t,i)=>C.box(20+i*122, 115, 114, 88, t[0], t[1], '#dcfce7', '#16a34a', i>=4)).join(''), text: 'Chrome runs UI tests, Postman tests APIs manually, and Node 22 + VS Code power Playwright.' }
          ]
        };
      }
    }),
    B.scenes({
      slug: 'm0-check-installs', month: M, title: 'Check the installs',
      subtitle: 'See how PATH acts like a phonebook so your terminal finds java, mvn, git, and node.',
      inputs: [{ id: 'ok', label: 'PATH status', type: 'select', val: 'good', options: [{ v: 'good', t: 'JAVA_HOME on PATH (Found!)' }, { v: 'bad', t: 'Missing from PATH (Not recognized)' }] }],
      make(v, C) {
        const ok = v.ok === 'good';
        return {
          lines: ['java -version', 'mvn -version', 'git --version', 'node --version'],
          steps: [
            { ln: 1, ok: ok?[1,2,3,4]:[], err: ok?[]:[1], bubble: ok?'Terminal checked PATH and found JDK 21!':'Not on PATH! Terminal cannot find java!', bBg: ok?'#dcfce7':'#fee2e2',
              con: ok?['<span class="p">openjdk version "21.0.5"</span>', '<span class="p">Apache Maven 3.9</span>']:['<span class="e">\'java\' is not recognized as a command</span>'],
              body: C.person(100, 130, 'Terminal', '#334155', ok?'happy':'sad', true) + C.arrow(160, 155, 290, 155, 'looks in PATH', true, ok?'#16a34a':'#dc2626') + C.box(305, 95, 240, 115, 'System PATH List', ok?'%JAVA_HOME%\\bin ✓':'Empty / Missing!', ok?'#dcfce7':'#fee2e2', ok?'#16a34a':'#dc2626', true),
              text: ok ? 'When <code>%JAVA_HOME%\\bin</code> is on <code>PATH</code>, every terminal command prints its version!' : 'Add <code>%JAVA_HOME%\\bin</code> to Environment Variables → <code>Path</code>, then reopen your terminal.' }
          ]
        };
      }
    }),
    B.scenes({
      slug: 'm0-github-account', month: M, title: 'Create a GitHub account and your first repository',
      subtitle: 'Watch git clone copy your empty GitHub cloud repo onto your laptop.',
      make(v, C) {
        return {
          lines: ['git config --global user.name "Your Name"', 'git config --global user.email "you@example.com"', 'git clone https://github.com/you/java-for-testers.git'],
          steps: [
            { ln: 1, bubble: 'Put your name tag on every commit!', body: C.person(140, 135, 'Your Laptop', '#2563eb', 'happy', true) + C.box(270, 105, 250, 90, 'Git Name Tag', 'Your Name <you@mail>', '#fef3c7', '#d97706', true), text: '<code>git config</code> stamps your name &amp; email onto every snapshot you save.' },
            { ln: 3, ok: [3], bubble: 'Cloned repo from GitHub Cloud to Laptop!', body: C.cloud(580, 145, 'GitHub: java-for-testers', '#dbeafe') + C.arrow(495, 145, 275, 145, 'git clone', true, '#16a34a') + C.box(50, 105, 215, 90, 'Local Folder', 'java-for-testers/', '#dcfce7', '#16a34a', true), text: '<code>git clone</code> downloads a linked folder on your computer ready for Month 1 programs.' }
          ]
        };
      }
    }),
    B.scenes({
      slug: 'm0-words-every-day', month: M, title: 'Words you will hear every day',
      subtitle: 'Pick a buzzword (Locator, Assertion, Flaky, CI/CD, POM, Headless) to see its cartoon meaning.',
      inputs: [{ id: 'w', label: 'Word', type: 'select', val: 'pom', options: [
        { v: 'loc', t: 'Locator (Element address)' }, { v: 'ass', t: 'Assertion (Expected vs Actual)' },
        { v: 'flaky', t: 'Flaky test (Passes/fails randomly)' }, { v: 'pom', t: 'POM (Page Object Model)' }, { v: 'ci', t: 'CI/CD Pipeline' }
      ]}],
      make(v, C) {
        const m = {
          loc: ['By.id("login-btn")', 'Address on a house!', 'Finds the exact button on the page.'],
          ass: ['Assert.assertEquals(actual, expected);', 'Judge comparing Expected vs Actual!', 'Fails the test red if they don\'t match.'],
          flaky: ['// Sometimes passes, sometimes fails', 'Traffic light flickering!', 'Usually caused by missing waits or shared state.'],
          pom: ['class LoginPage { ... }', 'One neat folder per web page!', 'Keeps locators in one place instead of 50 tests.'],
          ci: ['Push -> Build -> Test -> Report', 'Automatic factory conveyor!', 'Runs your tests on every code change automatically.']
        }[v.w];
        return {
          lines: [m[0]],
          steps: [{ ln: 1, ok: [1], bubble: m[1], body: C.robot(125, 140, 'QA Guide', '#60a5fa', true) + C.box(240, 100, 440, 105, v.w.toUpperCase(), m[2], '#dcfce7', '#16a34a', true), text: m[2] }]
        };
      }
    })
  ]);
})();
