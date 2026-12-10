// Month 1 · Week 1 (ch01a-java-week1.md): ALL 38 sub-topics as PowerCert-style Cartoons!
(function () {
  const B = CartoonBuilder;
  const M = 'Month 1 · Week 1';
  B.register([
    // Day 1 (7 topics)
    B.scenes({
      slug: '1-1-program-test-case', month: M, title: '1.1 A program is a test case for a computer',
      subtitle: 'Compare how a human tester reads a step vs how a strict computer robot obeys step-by-step.',
      make: (v, C) => ({
        lines: ['// Step 1: Open site', '// Step 2: Type user', '// Step 3: Click Login'],
        steps: [
          { ln: 1, bubble: 'Human guesses "Sign in" == "Login". Computer STOPS!', body: C.person(130, 140, 'Manual Tester', '#16a34a', 'happy', true) + C.box(240, 110, 210, 85, 'Test Step', '"Click Login"', '#fef3c7', '#d97706') + C.robot(580, 140, 'Strict Computer', '#60a5fa', true), text: 'A program is just a test case written so strictly that a robot with zero guessing power can follow every line.' },
          { ln: 3, ok: [1,2,3], bubble: 'Exact steps + exact spelling = green run!', body: C.box(60, 105, 180, 85, 'Manual: Test Data', 'Java: Variables', '#dbeafe', '#2563eb', true) + C.box(275, 105, 195, 85, 'Manual: "If error..."', 'Java: if (...) {}', '#fef3c7', '#d97706', true) + C.box(505, 105, 200, 85, 'Manual: "Repeat rows"', 'Java: Loops', '#dcfce7', '#16a34a', true), text: 'Every manual testing idea you already know maps directly to a Java building block!' }
        ]
      })
    }),
    B.scenes({
      slug: '1-2-compiler-bytecode-jvm', month: M, title: '1.2 Source code, compiler, bytecode, JVM',
      subtitle: 'Watch Hello.java compile via javac into universal bytecode (.class) and run inside the JVM.',
      inputs: [{ id: 'os', label: 'Target OS', type: 'select', val: 'Linux', options: [{ v: 'Windows', t: 'Windows JVM' }, { v: 'Mac', t: 'macOS JVM' }, { v: 'Linux', t: 'Linux JVM' }] }],
      make: (v, C) => ({
        lines: ['Hello.java  // 1. Source code you write', 'javac Hello.java  // 2. Makes Hello.class bytecode', 'java Hello  // 3. JVM runs bytecode'],
        steps: [
          { ln: 1, bubble: 'Step 1: You write Hello.java', body: C.person(110, 140, 'You', '#2563eb', 'happy', true) + C.box(240, 115, 190, 80, 'Hello.java', 'Human Java Code', '#dbeafe', '#2563eb', true), text: 'Humans write readable <code>.java</code> source code.' },
          { ln: 2, bubble: 'Step 2: javac builds universal Bytecode!', body: C.box(50, 115, 160, 80, 'Hello.java', 'Source', '#dbeafe', '#2563eb') + C.arrow(220, 155, 310, 155, 'javac', true) + C.box(320, 115, 185, 80, 'Hello.class', 'Universal Bytecode', '#fef3c7', '#d97706', true), text: '<code>javac</code> checks grammar and builds <code>Hello.class</code> (bytecode).' },
          { ln: 3, ok: [3], bubble: `Same .class runs on ${v.os} JVM!`, body: C.box(70, 115, 180, 80, 'Hello.class', 'Same everywhere!', '#fef3c7', '#d97706') + C.arrow(265, 155, 420, 155, 'runs on', true, '#16a34a') + C.robot(530, 135, `${v.os} JVM`, '#4ade80', true), text: `Because Windows, Mac, and Linux each have a JVM, Java is <b>write once, run anywhere</b>!` }
        ]
      })
    }),
    B.scenes({
      slug: '1-3-intellij-tour', month: M, title: '1.3 A quick tour of IntelliJ IDEA',
      subtitle: 'See the 4 essential zones of IntelliJ IDEA and the psvm / sout shortcuts.',
      make: (v, C) => ({
        lines: ['// Shortcuts: psvm + Tab -> main()', '// sout + Tab -> System.out.println()', '// Ctrl+Alt+L -> Format code | Shift+F10 -> Run'],
        steps: [
          { ln: 1, bubble: 'Type "psvm" + Tab -> instant main()!', body: C.box(30, 90, 155, 190, 'Project Panel', 'src/ Hello.java', '#dbeafe', '#2563eb') + C.box(205, 90, 345, 125, 'Editor (Middle)', 'psvm + Tab -> public static void main', '#fef3c7', '#d97706', true) + C.box(570, 90, 155, 125, 'Green ▶ Arrow', 'Click to Run!', '#dcfce7', '#16a34a', true) + C.box(205, 228, 520, 52, 'Run Window (Bottom)', 'Shows output & red errors', '#f1f5f9', '#475569'), text: 'Project panel holds files on the left, Editor in the center, and Run window at the bottom.' },
          { ln: 2, ok: [1,2,3], bubble: 'Red squiggle = compile error; Yellow = warning!', body: C.box(90, 115, 270, 95, 'Red Squiggle', 'Hover to read compile error!', '#fee2e2', '#dc2626', true) + C.box(400, 115, 270, 95, 'Alt + Enter', 'Auto-fix imports & typos!', '#dcfce7', '#16a34a', true), text: 'Use <code>sout</code> + Tab to print fast and <code>Ctrl + Alt + L</code> to auto-indent.' }
        ]
      })
    }),
    B.scenes({
      slug: '1-4-first-program', month: M, title: '1.4 Your first program, line by line',
      subtitle: 'Walk through class, main(), System.out.println(), and semicolons one piece at a time.',
      inputs: [{ id: 'txt', label: 'Text', type: 'text', val: 'Hello QA!', w: '130px' }],
      make: (v, C) => {
        const t = (v.txt || 'Hello QA!').replace(/"/g, "'");
        return {
          lines: ['public class Hello {', '    public static void main(String[] args) {', `        System.out.println("${t}");`, '    }', '}'],
          steps: [
            { ln: 1, bubble: 'File MUST be named Hello.java!', body: C.box(120, 100, 520, 175, 'public class Hello { ... }', 'Everything lives inside a class!', '#dbeafe', '#2563eb', true), text: '<code>public class Hello</code> opens the container. Filename must match <code>Hello.java</code>!' },
            { ln: 2, bubble: 'JVM knocks here first: main()!', body: C.robot(120, 140, 'JVM', '#60a5fa', true) + C.arrow(180, 165, 280, 165, 'starts at', true) + C.box(295, 115, 360, 95, 'main(String[] args)', 'Front door of the program!', '#fef3c7', '#d97706', true), text: 'Java looks for <code>public static void main(String[] args)</code> as the entry point.' },
            { ln: 3, ok: [3], con: [`<span class="p">${LabKit.esc(t)}</span>`, '<span class="i">Process finished with exit code 0</span>'], bubble: 'Semicolon ; ends the sentence!', body: C.box(170, 110, 420, 100, 'Console Output', t, '#dcfce7', '#16a34a', true), text: '<code>System.out.println(...)</code> prints your text and moves to a new line. Exit code 0 = zero crashes!' }
          ]
        };
      }
    }),
    B.scenes({
      slug: '1-5-print-println', month: M, title: '1.5 print, println, and special characters',
      subtitle: 'See the difference between print (stays on same line), println (presses Enter), and \\n / \\t.',
      make: (v, C) => ({
        lines: ['System.out.print("Test ");', 'System.out.println("PASS");', 'System.out.println("Line1\\nLine2");'],
        steps: [
          { ln: 1, bubble: 'print() does NOT press Enter!', body: C.box(140, 110, 480, 110, 'Screen Cursor', 'Test _  (cursor stays here!)', '#fef3c7', '#d97706', true), text: '<code>print("Test ")</code> leaves the cursor right after the space.' },
          { ln: 2, con: ['Test PASS'], bubble: 'println() prints AND presses Enter!', body: C.box(140, 110, 480, 110, 'Screen Cursor', 'Test PASS ↵ (jumps to next line!)', '#dbeafe', '#2563eb', true), text: '<code>println("PASS")</code> joins onto the same line, then drops down to a new line.' },
          { ln: 3, ok: [3], con: ['Test PASS', 'Line1', 'Line2'], bubble: '\\n forces a new line inside one String!', body: C.box(140, 110, 480, 110, 'Escape Codes', '\\n = newline | \\t = tab | \\" = quote', '#dcfce7', '#16a34a', true), text: 'Use <code>\\n</code> for newlines and <code>\\"</code> to print double quotes inside text.' }
        ]
      })
    }),
    B.scenes({
      slug: '1-6-comments', month: M, title: '1.6 Comments',
      subtitle: 'Watch the Java compiler put on sunglasses and completely ignore // and /* ... */ notes!',
      make: (v, C) => ({
        lines: ['// Note for humans: verify login', 'System.out.println("Running"); /* inline */', '// System.out.println("Disabled line");'],
        steps: [
          { ln: 1, bubble: 'Compiler wears sunglasses—ignores comments!', body: C.robot(130, 140, 'javac', '#60a5fa', true) + C.box(260, 105, 360, 95, '// Human Note', 'SKIPPED by compiler!', '#f1f5f9', '#64748b'), text: 'Comments are sticky notes for humans—<code>javac</code> ignores them completely.' },
          { ln: 2, ok: [2], con: ['Running'], bubble: 'Only real code runs!', body: C.box(170, 110, 420, 95, 'Executed', 'Running', '#dcfce7', '#16a34a', true), text: 'Putting <code>//</code> in front of a line temporarily disables it when debugging (`Ctrl + /`).' }
        ]
      })
    }),
    B.scenes({
      slug: '1-7-first-errors', month: M, title: '1.7 Your first errors (and how to read them)',
      subtitle: 'Pick a common beginner mistake and watch IntelliJ point to the exact line and reason.',
      inputs: [{ id: 'err', label: 'Mistake', type: 'select', val: 'semi', options: [{ v: 'semi', t: "Missing semicolon ';'" }, { v: 'case', t: 'system.out (lowercase s)' }, { v: 'file', t: 'Class name != Filename' }] }],
      make: (v, C) => {
        const info = {
          semi: ['Hello.java:3: error: \';\' expected', 'Line 3 forgot ; at the end!'],
          case: ['error: package system does not exist', 'Java is case-sensitive: System needs capital S!'],
          file: ['error: class Test is public, should be in Test.java', 'Public class name must match the .java filename!']
        }[v.err];
        return {
          lines: [v.err==='semi'?'System.out.println("Hi")':(v.err==='case'?'system.out.println("Hi");':'public class Test {} // in Hello.java')],
          steps: [
            { ln: 1, err: [1], con: [`<span class="e">${info[0]}</span>`], bubble: info[1], bBg: '#fee2e2',
              body: C.person(115, 140, 'Beginner', '#ef4444', 'sad', true) + C.arrow(170, 165, 275, 165, 'reads', true, '#dc2626') + C.box(285, 105, 420, 100, 'Compiler Error Message', info[1], '#fee2e2', '#dc2626', true),
              text: `Always read the <b>file:line</b> number first—the error message tells you exactly what to fix!` }
          ]
        };
      }
    }),

    // Day 2 (6 topics)
    B.scenes({
      slug: '2-1-what-variable-is', month: M, title: '2.1 What a variable is',
      subtitle: 'Watch labeled storage boxes get declared, filled, and updated in memory.',
      inputs: [{ id: 'v', label: 'New score', type: 'number', val: 95, w: '85px' }],
      make: (v, C) => ({
        lines: ['int score;        // 1. make empty box', 'score = 80;       // 2. put 80 inside', `score = ${v.v};       // 3. replace with ${v.v}`],
        steps: [
          { ln: 1, bubble: 'Made an empty int box labeled "score"!', body: C.box(240, 110, 260, 100, 'int score', '(empty)', '#f1f5f9', '#64748b', true), text: 'Declaration reserves a named box that can only hold integers.' },
          { ln: 2, bubble: 'Put 80 inside the box!', body: C.box(240, 110, 260, 100, 'int score', '80', '#dbeafe', '#2563eb', true), text: 'Assignment (=) puts a value into the box (<code>=</code> means store, NOT equals!).' },
          { ln: 3, ok: [3], bubble: `Old 80 tossed out -> now holds ${v.v}!`, body: C.box(240, 110, 260, 100, 'int score', String(v.v), '#dcfce7', '#16a34a', true), text: `Variables are called "variable" because their value can change: 80 → <b>${v.v}</b>.` }
        ]
      })
    }),
    B.scenes({
      slug: '2-2-naming-rules', month: M, title: '2.2 Naming rules and conventions',
      subtitle: 'See which variable names the Java Gatekeeper accepts vs rejects (camelCase vs illegal spaces/digits).',
      inputs: [{ id: 'n', label: 'Test Name', type: 'select', val: 'camel', options: [{ v: 'camel', t: 'maxRetryCount (camelCase ✓)' }, { v: 'digit', t: '1stUser (starts with digit ❌)' }, { v: 'kw', t: 'int class = 5; (keyword ❌)' }] }],
      make: (v, C) => {
        const ok = v.n === 'camel';
        const code = v.n==='camel'?'int maxRetryCount = 3;':(v.n==='digit'?'int 1stUser = 1;':'int class = 5;');
        return {
          lines: [code],
          steps: [{ ln: 1, ok: ok?[1]:[], err: ok?[]:[1], bubble: ok?'camelCase approved!':'Gatekeeper BLOCKED illegal name!', bBg: ok?'#dcfce7':'#fee2e2',
            body: C.person(120, 140, 'Java Gatekeeper', ok?'#16a34a':'#dc2626', ok?'happy':'sad', true) + C.box(260, 110, 420, 95, ok?'VALID':'ILLEGAL NAME', code, ok?'#dcfce7':'#fee2e2', ok?'#16a34a':'#dc2626', true),
            text: ok ? 'Classes start with Capital (<code>LoginPage</code>); variables &amp; methods use <code>camelCase</code>.' : 'Names cannot start with a digit, contain spaces, or use Java keywords like <code>class</code> or <code>int</code>.' }]
        };
      }
    }),
    B.scenes({
      slug: '2-3-primitives-string', month: M, title: '2.3 The 8 primitive types and String',
      subtitle: 'See the 4 everyday types testers use (`int`, `double`, `boolean`, `String`) as differently shaped containers.',
      make: (v, C) => ({
        lines: ['int retries = 3;', 'double price = 29.99;', 'boolean passed = true;', 'String browser = "Chrome";'],
        steps: [
          { ln: 1, bubble: 'Different box shapes for different data!', body: C.box(35, 105, 160, 95, 'int (whole)', '3', '#dbeafe', '#2563eb', true) + C.box(210, 105, 165, 95, 'double (decimal)', '29.99', '#fef3c7', '#d97706') + C.box(390, 105, 160, 95, 'boolean (flag)', 'true / false', '#dcfce7', '#16a34a') + C.box(565, 105, 165, 95, 'String (object)', '"Chrome"', '#ede9fe', '#7c3aed'), text: '<code>int</code> stores whole numbers, <code>double</code> stores decimals, <code>boolean</code> stores true/false, and <code>String</code> (a class!) stores text.' },
          { ln: 4, ok: [4], bubble: 'Tip: Use long for big IDs, single quotes \'A\' for char!', body: C.box(160, 110, 440, 95, 'String is NOT primitive!', 'Notice capital S -> it\'s a class with methods like .length()', '#ede9fe', '#7c3aed', true), text: 'Interview favourite: Java has 8 primitives; <code>String</code> is a reference type (starts with capital <code>S</code>).' }
        ]
      })
    }),
    B.scenes({
      slug: '2-4-final-var', month: M, title: '2.4 Constants with final, and var',
      subtitle: 'Watch a Padlock (final) lock a constant forever, while var auto-guesses the type on the right.',
      make: (v, C) => ({
        lines: ['final int TIMEOUT = 10;', '// TIMEOUT = 20; // LOCKED ERROR!', 'var url = "https://saucedemo.com"; // String'],
        steps: [
          { ln: 1, bubble: 'Padlock snapped shut on TIMEOUT = 10!', body: C.box(120, 110, 240, 95, '🔒 final int TIMEOUT', '10 (LOCKED)', '#fef3c7', '#d97706', true) + C.box(400, 110, 240, 95, 'var url', 'Auto-detected: String', '#dbeafe', '#2563eb'), text: '<code>final</code> locks the box forever (ALL_CAPS by convention). <code>var</code> lets Java infer the type from the right side.' },
          { ln: 3, ok: [3], bubble: 'var is still strongly typed—not dynamic!', body: C.box(200, 110, 360, 95, 'var url = "https://..."', 'Compiler wrote: String url', '#dcfce7', '#16a34a', true), text: 'Once <code>var url</code> is a <code>String</code>, you cannot later put <code>123</code> inside it.' }
        ]
      })
    }),
    B.scenes({
      slug: '2-5-type-casting', month: M, title: '2.5 Type conversion (casting)',
      subtitle: 'Compare pouring a small cup into a big bucket (widening) vs chopping decimals to fit a small cup (narrowing).',
      inputs: [{ id: 'p', label: 'double price', type: 'number', step: '0.25', val: 99.85, w: '95px' }],
      make: (v, C) => {
        const p = parseFloat(v.p) || 99.85;
        const w = Math.trunc(p);
        return {
          lines: ['int a = 10; double d = a;   // widening (auto)', `double price = ${p};`, `int whole = (int) price;   // narrowing (chops!)`, 'int parsed = Integer.parseInt("25");'],
          steps: [
            { ln: 1, bubble: 'Small cup -> Big bucket: fits automatically!', body: C.box(80, 115, 160, 85, 'int a', '10', '#dbeafe', '#2563eb') + C.arrow(255, 155, 370, 155, 'auto widen', true, '#16a34a') + C.box(385, 105, 200, 105, 'double d', '10.0', '#dcfce7', '#16a34a', true), text: 'Widening (`int` → `double`) loses zero data, so Java does it automatically.' },
            { ln: 3, ok: [3], bubble: `Chopper dropped decimals: ${p} -> ${w}!`, body: C.box(80, 105, 190, 100, 'double price', String(p), '#fef3c7', '#d97706') + C.arrow(285, 155, 395, 155, '(int) chop!', true, '#dc2626') + C.box(410, 115, 180, 85, 'int whole', String(w), '#fee2e2', '#dc2626', true), text: `Narrowing cast <code>(int)</code> truncates decimals (does NOT round!). Use <code>Integer.parseInt()</code> for Strings.` }
          ]
        };
      }
    }),
    B.scenes({
      slug: '2-6-common-mistakes', month: M, title: '2.6 Common mistakes',
      subtitle: 'Spot uninitialized local variables, float f suffix, and int overflow before they bite you.',
      make: (v, C) => ({
        lines: ['int count; // no value yet!', '// System.out.println(count); // ERROR!', 'float rate = 18.0f; // needs f!'],
        steps: [
          { ln: 2, err: [2], bubble: 'Local box is empty -> Java refuses to read it!', bBg: '#fee2e2', body: C.box(180, 110, 380, 95, 'int count; (uninitialized)', 'ERROR: might not have been initialized', '#fee2e2', '#dc2626', true), text: 'Local variables inside methods do NOT get default values—always assign them before printing.' },
          { ln: 3, ok: [3], bubble: 'Decimals default to double—add f for float!', body: C.box(180, 110, 380, 95, 'float rate = 18.0f;', 'f suffix tells Java it is a float', '#dcfce7', '#16a34a', true), text: '<code>18.0</code> is a <code>double</code>; add <code>f</code> for <code>float</code> and <code>L</code> for big <code>long</code> numbers.' }
        ]
      })
    }),

    // Day 3 (8 topics)
    B.scenes({
      slug: '3-1-arithmetic-operators', month: M, title: '3.1 Arithmetic operators',
      subtitle: 'See integer division (7 / 2 = 3) vs modulo remainder (7 % 2 = 1) animated.',
      inputs: [{ id: 'a', label: 'a', type: 'number', val: 7, w: '70px' }, { id: 'b', label: 'b', type: 'number', val: 2, w: '70px' }],
      make: (v, C) => {
        const a = parseInt(v.a,10)||7, b = Math.max(1, parseInt(v.b,10)||2);
        return {
          lines: [`int q = ${a} / ${b};      // whole quotient`, `int rem = ${a} % ${b};    // remainder!`, `double dec = ${a} * 1.0 / ${b};`],
          steps: [
            { ln: 1, bubble: `${a} / ${b} chops remainder -> ${Math.trunc(a/b)}!`, body: C.box(90, 110, 260, 95, `${a} / ${b} (int)`, `Quotient = ${Math.trunc(a/b)}`, '#fef3c7', '#d97706', true) + C.box(400, 110, 260, 95, `${a} % ${b} (modulo)`, `Remainder = ${a%b}`, '#dbeafe', '#2563eb'), text: `Integer <code>/</code> throws away the remainder; <code>%</code> keeps ONLY the remainder (used for even/odd &amp; last digit!).` },
            { ln: 3, ok: [3], bubble: `Multiply by 1.0 first -> ${(a/b).toFixed(2)}!`, body: C.box(180, 110, 380, 95, `${a} * 1.0 / ${b}`, `Exact = ${(a/b).toFixed(2)}`, '#dcfce7', '#16a34a', true), text: 'Multiplying by <code>1.0</code> promotes the calculation to <code>double</code>.' }
          ]
        };
      }
    }),
    B.scenes({
      slug: '3-2-precedence', month: M, title: '3.2 Order of operations (precedence)',
      subtitle: 'Watch * and / jump ahead of + and - unless parentheses () take priority.',
      make: (v, C) => ({
        lines: ['int a = 10 + 5 * 2;    // 5*2 first -> 20', 'int b = (10 + 5) * 2;  // () first -> 30'],
        steps: [
          { ln: 1, bubble: '* cuts in front of +!', body: C.box(80, 110, 260, 95, '10 + (5 * 2)', '10 + 10 = 20', '#fef3c7', '#d97706', true), text: 'Multiplication/division/modulo run before addition/subtraction.' },
          { ln: 2, ok: [2], bubble: 'Parentheses () ALWAYS win first!', body: C.box(380, 110, 280, 95, '(10 + 5) * 2', '15 * 2 = 30', '#dcfce7', '#16a34a', true), text: 'Wrap intentions in <code>()</code> so nobody has to guess.' }
        ]
      })
    }),
    B.scenes({
      slug: '3-3-string-concat-traps', month: M, title: '3.3 String concatenation traps',
      subtitle: 'Watch Java evaluate left-to-right: 10 + 20 + "hi" vs "hi" + 10 + 20!',
      make: (v, C) => ({
        lines: ['System.out.println(10 + 20 + " tests");   // "30 tests"', 'System.out.println("tests " + 10 + 20);  // "tests 1020"!'],
        steps: [
          { ln: 1, bubble: 'Left-to-right: 10 + 20 adds first -> 30!', body: C.box(130, 110, 480, 95, '10 + 20 + " tests"', '30 + " tests" -> "30 tests"', '#dcfce7', '#16a34a', true), text: 'Before hitting a String, <code>+</code> is math addition!' },
          { ln: 2, err: [2], con: ['30 tests', '<span class="e">tests 1020</span>'], bubble: 'TRAP! Once String appears, + glues text!', bBg: '#fee2e2', body: C.box(130, 110, 480, 95, '"tests " + 10 + 20', '"tests 10" + 20 -> "tests 1020"!', '#fee2e2', '#dc2626', true), text: 'After a String, every <code>+</code> becomes text glue! Put <code>(10 + 20)</code> in parentheses.' }
        ]
      })
    }),
    B.scenes({
      slug: '3-4-increment-shortcuts', month: M, title: '3.4 Assignment shortcuts and increment',
      subtitle: 'See the difference between i++ (use THEN add 1) and ++i (add 1 THEN use).',
      make: (v, C) => ({
        lines: ['int a = 5; int x = a++; // x=5, a=6', 'int b = 5; int y = ++b; // y=6, b=6'],
        steps: [
          { ln: 1, bubble: 'a++: Hand over 5 first, THEN bump a to 6!', body: C.box(80, 110, 260, 95, 'Post (a++)', 'x gets 5, then a becomes 6', '#fef3c7', '#d97706', true), text: 'Post-increment <code>a++</code> gives the old value first, then increments.' },
          { ln: 2, ok: [2], bubble: '++b: Bump b to 6 first, THEN hand over 6!', body: C.box(400, 110, 260, 95, 'Pre (++b)', 'b becomes 6, y gets 6', '#dcfce7', '#16a34a', true), text: 'Pre-increment <code>++b</code> increments first, then returns the new value.' }
        ]
      })
    }),
    B.scenes({
      slug: '3-5-comparison-operators', month: M, title: '3.5 Comparison operators',
      subtitle: 'Watch ==, !=, >, >= return true/false boolean traffic lights.',
      make: (v, C) => ({
        lines: ['int age = 20;', 'boolean adult = age >= 18; // true', 'boolean same = (age == 18); // false'],
        steps: [
          { ln: 2, ok: [2], bubble: '20 >= 18 is TRUE (Green light)!', body: C.box(110, 110, 240, 90, 'age >= 18', 'true', '#dcfce7', '#16a34a', true) + C.trafficLight(450, 115, 'green'), text: 'Every comparison produces a <code>boolean</code> (<code>true</code> or <code>false</code>).' },
          { ln: 3, bubble: '= assigns, == compares!', body: C.box(110, 110, 240, 90, 'age == 18', 'false', '#fee2e2', '#dc2626', true) + C.trafficLight(450, 115, 'red'), text: 'Never confuse <code>=</code> (store value) with <code>==</code> (compare two primitives).' }
        ]
      })
    }),
    B.scenes({
      slug: '3-6-logical-operators', month: M, title: '3.6 Logical operators',
      subtitle: 'Watch && short-circuit (stop early) so null checks prevent NullPointerException!',
      make: (v, C) => ({
        lines: ['String s = null;', 'if (s != null && s.length() > 0) {', '    System.out.println("Valid");', '}'],
        steps: [
          { ln: 2, ok: [2], bubble: 's != null is FALSE -> && stops immediately! SAFE!', body: C.trafficLight(90, 115, 'red') + C.box(165, 110, 220, 90, 'Left: s != null', 'FALSE -> SHORT CIRCUIT!', '#dcfce7', '#16a34a', true) + C.box(420, 110, 260, 90, 'Right: s.length()', 'SKIPPED (No Crash!)', '#f1f5f9', '#64748b'), text: 'Because <code>&&</code> short-circuits when the left side is false, <code>s.length()</code> never runs on <code>null</code>!' }
        ]
      })
    }),
    B.scenes({
      slug: '3-7-ternary-operator', month: M, title: '3.7 Ternary operator',
      subtitle: 'See condition ? ifTrue : ifFalse as a compact 1-line fork in the road.',
      inputs: [{ id: 'p', label: 'passed', type: 'select', val: 'true', options: [{ v: 'true', t: 'true -> "PASS"' }, { v: 'false', t: 'false -> "FAIL"' }] }],
      make: (v, C) => {
        const ok = v.p === 'true';
        return {
          lines: [`boolean passed = ${v.p};`, 'String status = passed ? "PASS" : "FAIL";'],
          steps: [{ ln: 2, ok: ok?[2]:[], err: ok?[]:[2], bubble: ok?'true branch -> "PASS"!':'false branch -> "FAIL"!',
            body: C.box(70, 115, 190, 85, 'Condition', String(v.p), ok?'#dcfce7':'#fee2e2', ok?'#16a34a':'#dc2626', true) + C.arrow(270, 157, 390, 157, 'picks', true) + C.box(405, 115, 220, 85, 'status', ok?'"PASS"':'"FAIL"', ok?'#dcfce7':'#fee2e2', ok?'#16a34a':'#dc2626', true),
            text: 'Ternary <code>? :</code> picks one of two values in a single line.' }]
        };
      }
    }),
    B.scenes({
      slug: '3-8-math-methods', month: M, title: '3.8 Useful Math methods',
      subtitle: 'Compare Math.max, Math.abs, Math.round, and Math.random() at work.',
      make: (v, C) => ({
        lines: ['Math.max(10, 25);    // 25', 'Math.abs(-15);       // 15', 'Math.round(4.6);     // 5', '(int)(Math.random() * 100) + 1; // 1..100'],
        steps: [
          { ln: 1, ok: [1,2,3], bubble: 'Ready-made math helpers!', body: C.box(40, 110, 160, 85, 'Math.max', '25', '#dbeafe', '#2563eb', true) + C.box(220, 110, 160, 85, 'Math.abs(-15)', '15', '#fef3c7', '#d97706') + C.box(400, 110, 160, 85, 'Math.round(4.6)', '5', '#dcfce7', '#16a34a'), text: 'Java\'s <code>Math</code> class gives instant max, min, absolute difference, rounding, and random numbers.' }
        ]
      })
    }),

    // Day 4 (2 topics)
    B.scenes({
      slug: '4-1-scanner', month: M, title: '4.1 Scanner',
      subtitle: 'Watch Scanner listen to System.in (your keyboard) and fill variables.',
      make: (v, C) => ({
        lines: ['Scanner sc = new Scanner(System.in);', 'String name = sc.nextLine();', 'int age = sc.nextInt();', 'sc.close();'],
        steps: [
          { ln: 2, ok: [2], bubble: 'Scanner reads your keyboard line by line!', body: C.person(115, 140, 'User Typing', '#2563eb', 'happy', true) + C.arrow(175, 165, 295, 165, 'System.in', true) + C.robot(380, 140, 'Scanner', '#60a5fa', true) + C.arrow(440, 165, 520, 165, 'fills', true) + C.box(530, 115, 180, 85, 'name / age', 'Saved!', '#dcfce7', '#16a34a', true), text: '<code>Scanner</code> reads text with <code>nextLine()</code>, ints with <code>nextInt()</code>, and doubles with <code>nextDouble()</code>.' }
        ]
      })
    }),
    B.scenes({
      slug: '4-2-scanner-trap', month: M, title: '4.2 The nextInt / nextLine trap',
      subtitle: 'See why nextInt() leaves the Enter key (\\n) on the conveyor belt so nextLine() reads blank!',
      inputs: [{ id: 'fix', label: 'Version', type: 'select', val: 'bug', options: [{ v: 'bug', t: 'Buggy (skips name!)' }, { v: 'fix', t: 'Fixed (extra sc.nextLine())' }] }],
      make: (v, C) => {
        const fixed = v.fix === 'fix';
        return {
          lines: fixed ? ['int age = sc.nextInt();', 'sc.nextLine(); // throw away \\n!', 'String name = sc.nextLine();'] : ['int age = sc.nextInt();', 'String name = sc.nextLine(); // eats \\n!'],
          steps: [
            { ln: 1, bubble: 'nextInt() left \\n ticket on the belt!', body: C.box(60, 115, 160, 75, '25', 'Grabbed ✓', '#dcfce7', '#16a34a') + C.box(250, 115, 160, 75, '\\n (Enter)', 'Left behind!', '#fef3c7', '#d97706', true) + C.box(440, 115, 180, 75, '"Asha"', 'Waiting...', '#dbeafe', '#2563eb'), text: '<code>nextInt()</code> stops right before the Enter key <code>\\n</code>.' },
            { ln: fixed?3:2, ok: fixed?[3]:[], err: fixed?[]:[2], bubble: fixed?'Extra nextLine() cleared \\n -> got "Asha"!':'TRAP! nextLine() ate \\n -> got ""!', bBg: fixed?'#dcfce7':'#fee2e2',
              body: C.box(220, 110, 320, 95, 'String name', fixed?'"Asha" ✓':'"" (EMPTY BUG!)', fixed?'#dcfce7':'#fee2e2', fixed?'#16a34a':'#dc2626', true),
              text: fixed ? 'Adding one extra <code>sc.nextLine();</code> sweeps away the leftover Enter key!' : 'Without clearing <code>\\n</code>, <code>nextLine()</code> reads an empty string immediately.' }
          ]
        };
      }
    }),

    // Day 5 (5 topics)
    B.scenes({
      slug: '5-1-if', month: M, title: '5.1 if',
      subtitle: 'Watch the Green/Red Gate decide whether to enter the if { ... } block.',
      inputs: [{ id: 's', label: 'HTTP Status', type: 'number', val: 500, w: '85px' }],
      make: (v, C) => {
        const s = parseInt(v.s, 10) || 500;
        const hit = s >= 400;
        return {
          lines: [`int status = ${s};`, 'if (status >= 400) {', '    System.out.println("FAIL");', '}'],
          steps: [
            { ln: 2, ok: hit?[3]:[], bubble: hit?`${s} >= 400 is TRUE -> Enter gate!`:`${s} >= 400 is FALSE -> Skip block!`,
              body: C.trafficLight(110, 115, hit?'green':'red') + C.box(195, 110, 220, 90, `Check ${s} >= 400`, hit?'TRUE -> Run body':'FALSE -> Skip!', hit?'#dcfce7':'#f1f5f9', hit?'#16a34a':'#64748b', true),
              text: hit ? 'Condition is true, so execution enters the curly braces.' : 'Condition is false, so Java jumps straight past the closing <code>}</code>.' }
          ]
        };
      }
    }),
    B.scenes({
      slug: '5-2-if-else-ladder', month: M, title: '5.2 if / else and the else-if ladder',
      subtitle: 'Enter marks (0–100) and watch Java walk down the else-if ladder stopping at the FIRST true branch.',
      inputs: [{ id: 'm', label: 'Marks', type: 'number', val: 82, min: 0, max: 100, w: '80px' }],
      make: (v, C) => {
        const m = parseInt(v.m, 10) || 82;
        const g = m>=90?'A':(m>=75?'B':(m>=60?'C':'Fail'));
        return {
          lines: [`int marks = ${m};`, 'if (marks >= 90) System.out.println("A");', 'else if (marks >= 75) System.out.println("B");', 'else if (marks >= 60) System.out.println("C");', 'else System.out.println("Fail");'],
          steps: [
            { ln: m>=90?2:(m>=75?3:(m>=60?4:5)), ok: [m>=90?2:(m>=75?3:(m>=60?4:5))], con: [`<span class="p">Grade: ${g}</span>`],
              bubble: `Marks ${m} -> stops at Grade ${g}!`,
              body: ['90+ -> A', '75+ -> B', '60+ -> C', 'else -> Fail'].map((t, i) => {
                const active = (i===0&&g==='A')||(i===1&&g==='B')||(i===2&&g==='C')||(i===3&&g==='Fail');
                return C.box(40+i*172, 115, 158, 90, `Rung ${i+1}`, t, active?'#dcfce7':'#f1f5f9', active?'#16a34a':'#94a3b8', active);
              }).join(''),
              text: `Java checks top to bottom and exits the entire ladder the moment <b>Grade ${g}</b> matches!` }
          ]
        };
      }
    }),
    B.scenes({
      slug: '5-3-nested-if', month: M, title: '5.3 Nested if',
      subtitle: 'Pass Door 1 (username) AND Door 2 (password) to unlock Login.',
      inputs: [{ id: 'u', label: 'User OK?', type: 'select', val: '1', options: [{ v: '1', t: 'Yes' }, { v: '0', t: 'No' }] }, { id: 'p', label: 'Pass OK?', type: 'select', val: '1', options: [{ v: '1', t: 'Yes' }, { v: '0', t: 'No' }] }],
      make: (v, C) => {
        const u = v.u==='1', p = v.p==='1';
        return {
          lines: ['if (userOk) {', '    if (passOk) System.out.println("Welcome!");', '    else System.out.println("Wrong password");', '} else System.out.println("Unknown user");'],
          steps: [{ ln: !u?4:(p?2:3), ok: u&&p?[2]:[], err: !(u&&p)?[!u?4:3]:[], bubble: !u?'Blocked at Door 1!':(p?'Passed BOTH doors!':'Passed Door 1, blocked at Door 2!'),
            body: C.box(80, 110, 210, 95, 'Door 1: userOk', u?'OPEN ✓':'LOCKED ❌', u?'#dcfce7':'#fee2e2', u?'#16a34a':'#dc2626', true) + C.arrow(300, 157, 375, 157, '', u) + C.box(385, 110, 225, 95, 'Door 2: passOk', !u?'Not reached':(p?'OPEN ✓ -> Welcome!':'WRONG PASS ❌'), u&&p?'#dcfce7':(!u?'#f1f5f9':'#fee2e2'), u&&p?'#16a34a':(!u?'#94a3b8':'#dc2626'), u),
            text: 'Inner <code>if</code> only runs if the outer <code>if</code> opens Door 1 first!' }]
        };
      }
    }),
    B.scenes({
      slug: '5-4-if-mistakes', month: M, title: '5.4 Mistakes that compile but are wrong',
      subtitle: 'Spot the sneaky semicolon trap `if (x > 10);` and `==` on Strings!',
      make: (v, C) => ({
        lines: ['int x = 3;', 'if (x > 10);   // SNEAKY SEMICOLON!', '    System.out.println("Always prints!");'],
        steps: [
          { ln: 2, err: [2], con: ['<span class="e">Always prints!</span>'], bubble: 'Semicolon ends the if early—line 3 runs ALWAYS!', bBg: '#fee2e2',
            body: C.box(140, 105, 480, 100, 'if (x > 10);  <-- BUG!', 'Java thinks the if body is EMPTY, so line 3 always runs!', '#fee2e2', '#dc2626', true),
            text: 'Never put <code>;</code> after <code>if (...)</code>! Also always compare Strings with <code>.equals()</code>, not <code>==</code>.' }
        ]
      })
    }),
    B.scenes({
      slug: '5-5-switch', month: M, title: '5.5 switch',
      subtitle: 'Pick a browser and watch Java 14+ arrow switch jump directly to the matching track.',
      inputs: [{ id: 'br', label: 'browser', type: 'select', val: 'chrome', options: [{ v: 'chrome', t: 'chrome' }, { v: 'firefox', t: 'firefox' }, { v: 'safari', t: 'safari (default)' }] }],
      make: (v, C) => {
        const ln = v.br==='chrome'?2:(v.br==='firefox'?3:4);
        return {
          lines: [`switch ("${v.br}") {`, '    case "chrome"  -> launchChrome();', '    case "firefox" -> launchFirefox();', '    default        -> throw new RuntimeException();', '}'],
          steps: [{ ln, ok: v.br!=='safari'?[ln]:[], err: v.br==='safari'?[4]:[], bubble: `Train switch jumped straight to ${v.br}!`,
            body: C.box(50, 115, 175, 85, 'Input', `"${v.br}"`, '#dbeafe', '#2563eb', true) + C.arrow(235, 157, 345, 157, 'matches', true) + C.box(355, 105, 315, 105, `case "${v.br==='safari'?'default':v.br}"`, v.br==='safari'?'Unsupported browser!':`Launching ${v.br}!`, v.br==='safari'?'#fee2e2':'#dcfce7', v.br==='safari'?'#dc2626':'#16a34a', true),
            text: 'Modern arrow <code>switch (x) { case ... -> ... }</code> has no fall-through bug (no <code>break</code> needed!).' }]
        };
      }
    }),

    // Day 6 (8 topics — EVERY SINGLE ONE!)
    B.scenes({
      slug: '6-1-why-loops', month: M, title: '6.1 Why loops',
      subtitle: 'Compare writing 100 copy-pasted println lines vs 1 smart repeating loop!',
      make: (v, C) => ({
        lines: ['// WITHOUT loop: 100 lines!', 'System.out.println("Running test 1");', '// ... 98 more lines ...', '// WITH loop: 3 lines!', 'for (int i = 1; i <= 100; i++) {', '    System.out.println("Running test " + i);', '}'],
        steps: [
          { ln: 2, bubble: 'Copy-pasting 100 lines is slow & error-prone!', body: C.person(115, 140, 'Tired Tester', '#ef4444', 'sad', true) + C.box(240, 95, 450, 115, '100 Manual Lines', 'println(1), println(2)... println(100) 😫', '#fee2e2', '#dc2626', true), text: 'Imagine looping over 500 products or 100 Excel rows by copy-pasting!' },
          { ln: 5, ok: [5,6], bubble: '1 loop repeats cleanly for 10 or 10,000 items!', body: C.robot(125, 140, 'Loop Robot', '#16a34a', true) + C.arrow(195, 165, 295, 165, 'repeats', true, '#16a34a') + C.box(305, 95, 390, 115, '3-Line Loop', 'Runs 1..100 automatically! 🔄', '#dcfce7', '#16a34a', true), text: 'A loop repeats a block automatically while a condition stays true.' }
        ]
      })
    }),
    B.scenes({
      slug: '6-2-the-for-loop', month: M, title: '6.2 The for loop',
      subtitle: 'Enter N (1–6) and watch all 4 stations of a for loop run in exact order: 1. start → 2. condition → 3. body → 4. i++.',
      inputs: [{ id: 'n', label: 'Repeat N', type: 'number', val: 4, min: 1, max: 6, w: '75px' }],
      make: (v, C) => {
        const N = Math.max(1, Math.min(6, parseInt(v.n, 10) || 4));
        const lines = [`for (int i = 1; i <= ${N}; i++) {`, '    System.out.println("Running test " + i);', '}'];
        const steps = [];
        const out = [];
        const draw = (st, iVal, cond, msg, bg) => C.svg(`
          ${C.bubble(175, 12, msg, 410, bg || '#fef9c3')}
          ${C.box(30, 105, 155, 88, '1. start (once)', `i = ${iVal}`, st===1?'#fef3c7':'#dbeafe', '#2563eb', st===1)}
          ${C.arrow(190, 149, 220, 149, '', st===2)}
          ${C.box(225, 105, 165, 88, `2. i <= ${N}?`, cond, st===2?(cond.includes('false')?'#fee2e2':'#dcfce7'):'#f1f5f9', cond.includes('false')?'#dc2626':'#16a34a', st===2)}
          ${C.arrow(395, 149, 425, 149, 'true', st===3, '#16a34a')}
          ${C.box(430, 105, 155, 88, '3. body', `Print test ${iVal}`, st===3?'#dcfce7':'#f1f5f9', '#16a34a', st===3)}
          ${C.arrow(590, 149, 620, 149, '', st===4)}
          ${C.box(625, 105, 110, 88, '4. i++', `${iVal} -> ${iVal+1}`, st===4?'#fef3c7':'#f1f5f9', '#d97706', st===4)}
          <path d="M 680 200 Q 480 270 310 200" fill="none" stroke="#d97706" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#arr)"/>
          <text x="495" y="258" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">Loop back to Step 2 (condition)!</text>
        `, 285);

        steps.push({ ln: 1, text: `<b>Step 1 (once):</b> Create counter <code>i = 1</code>.`, svg: draw(1, 1, 'waiting', 'Step 1: int i = 1 (runs only ONCE!)') });
        for (let i = 1; i <= N; i++) {
          steps.push({ ln: 1, con: [...out], text: `<b>Step 2:</b> Check <code>${i} &lt;= ${N}</code> → <b>true</b>!`, svg: draw(2, i, `${i} <= ${N} (true ✓)`, `Check: ${i} <= ${N} is TRUE!`, '#dcfce7') });
          out.push(`Running test ${i}`);
          steps.push({ ln: 2, ok: [2], con: [...out], text: `<b>Step 3:</b> Body prints <code>Running test ${i}</code>.`, svg: draw(3, i, 'true', `Printed "Running test ${i}"!`, '#dcfce7') });
          steps.push({ ln: 1, con: [...out], text: `<b>Step 4:</b> <code>i++</code> bumps <code>i</code> from ${i} to <b>${i+1}</b> and loops back to Step 2!`, svg: draw(4, i, 'next round', `i++ updates i to ${i+1}!`) });
        }
        steps.push({ ln: 1, err: [1], con: [...out, '<span class="i">(loop ends)</span>'], text: `<b>Exit!</b> <code>${N+1} &lt;= ${N}</code> is <b>false</b>, so the loop finishes.`, svg: draw(2, N+1, `${N+1} <= ${N} (false ❌)`, `${N+1} <= ${N} is FALSE -> EXIT loop!`, '#fee2e2') });
        return { lines, steps };
      }
    }),
    B.scenes({
      slug: '6-3-while-do-while', month: M, title: '6.3 while and do-while',
      subtitle: 'Compare checking the locked door BEFORE entering (while) vs stepping inside once FIRST (do-while).',
      inputs: [{ id: 'k', label: 'Loop', type: 'select', val: 'do', options: [{ v: 'while', t: 'while (checks door first)' }, { v: 'do', t: 'do-while (runs once, then checks)' }] }],
      make: (v, C) => {
        const isDo = v.k === 'do';
        return {
          lines: isDo ? ['int x = 10;', 'do { System.out.println("Ran once!"); } while (x < 5);'] : ['int x = 10;', 'while (x < 5) { System.out.println("Never!"); }'],
          steps: [{ ln: 2, ok: isDo?[2]:[], err: isDo?[]:[2], con: isDo?['<span class="p">Ran once!</span>']:['(nothing printed)'],
            bubble: isDo?'do-while runs ONCE BEFORE checking x < 5!':'while checked x < 5 first (false) -> 0 runs!', bBg: isDo?'#dcfce7':'#fee2e2',
            body: C.box(100, 105, 250, 95, isDo?'1. Run Body FIRST':'1. Check (10 < 5) FIRST', isDo?'Prints "Ran once!" ✓':'FALSE -> Blocked!', isDo?'#dcfce7':'#fee2e2', isDo?'#16a34a':'#dc2626', true) + C.arrow(360, 152, 435, 152, '', true) + C.box(445, 105, 240, 95, isDo?'2. Check (10 < 5)':'2. Body', isDo?'FALSE -> Stop after 1 run':'Skipped completely!', '#f1f5f9', '#64748b'),
            text: isDo ? '<code>do-while</code> always executes at least once before checking the condition.' : '<code>while</code> checks first—if false initially, body runs 0 times.' }]
        };
      }
    }),
    B.scenes({
      slug: '6-4-break-continue', month: M, title: '6.4 break and continue',
      subtitle: 'Watch break jump out the Emergency Exit vs continue skip just ONE round!',
      inputs: [{ id: 'op', label: 'Keyword', type: 'select', val: 'break', options: [{ v: 'break', t: 'break (Emergency Exit!)' }, { v: 'continue', t: 'continue (Skip 1 round!)' }] }],
      make: (v, C) => {
        const br = v.op === 'break';
        return {
          lines: ['for (int i = 1; i <= 5; i++) {', `    if (i == 3) ${br?'break;':'continue;'}`, '    System.out.print(i + " ");', '}'],
          steps: [{ ln: 2, ok: [3], con: [br?'<span class="e">1 2 (exited at 3!)</span>':'<span class="p">1 2 4 5 (skipped 3!)</span>'],
            bubble: br?'break = EXIT whole loop at i==3!':'continue = SKIP i==3, keep going to 4 & 5!', bBg: br?'#fee2e2':'#fef3c7',
            body: [1,2,3,4,5].map((num, idx) => {
              const st = num<3?'done':(num===3?(br?'stop':'skip'):(br?'dead':'done'));
              return C.box(35+idx*140, 115, 125, 85, `Round ${num}`, st==='done'?`Printed ${num}`:(st==='stop'?'BREAK! EXIT!':(st==='skip'?'SKIPPED!':'Never ran')), st==='done'?'#dcfce7':(st==='stop'?'#fee2e2':(st==='skip'?'#fef3c7':'#f1f5f9')), st==='done'?'#16a34a':(st==='stop'?'#dc2626':'#d97706'), num===3);
            }).join(''),
            text: br ? '<code>break</code> leaves the loop immediately—4 and 5 never run.' : '<code>continue</code> skips ONLY round 3 and continues with 4 and 5.' }]
        };
      }
    }),
    B.scenes({
      slug: '6-5-nested-loops', month: M, title: '6.5 Nested loops',
      subtitle: 'Watch the Outer Loop (Row) wait while the Inner Loop (Columns) finishes every cell in that row!',
      make: (v, C) => {
        const lines = ['for (int r = 1; r <= 2; r++) {', '    for (int c = 1; c <= 3; c++) {', '        System.out.print(r + "," + c + " ");', '    }', '}'];
        const cells = [['1,1','1,2','1,3'],['2,1','2,2','2,3']];
        const steps = [];
        for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
          steps.push({ ln: 3, ok: [3], bubble: `Outer r=${r+1}, Inner c=${c+1}!`, body: C.grid2d(220, 115, cells, r, c, `Row r=${r+1} (outer), Col c=${c+1} (inner)`), text: `Outer loop pauses at <code>r=${r+1}</code> while inner loop steps <code>c = 1, 2, 3</code>.` });
        }
        return { lines, steps };
      }
    }),
    B.scenes({
      slug: '6-6-infinite-loops', month: M, title: '6.6 Infinite loops',
      subtitle: 'See what happens when a while loop forgets i++ — spinning forever until you press Stop!',
      make: (v, C) => ({
        lines: ['int i = 1;', 'while (i <= 5) {', '    System.out.println(i);', '    // FORGOT i++; -> FOREVER!', '}'],
        steps: [{ ln: 2, err: [2], bubble: 'i stays 1 forever! Click red Stop square!', bBg: '#fee2e2',
          body: C.robot(140, 140, 'Spinning Bot', '#fca5a5', true, 'err') + C.box(270, 105, 360, 95, 'while (1 <= 5)', '1, 1, 1, 1, 1... INFINITE!', '#fee2e2', '#dc2626', true),
          text: 'Always make sure your loop counter moves closer to the stop condition!' }]
      })
    }),
    B.scenes({
      slug: '6-7-classic-loop-programs', month: M, title: '6.7 Classic loop programs (explained)',
      subtitle: 'Watch the Digit-Peeler machine reverse or sum digits of any number!',
      inputs: [{ id: 'n', label: 'Number', type: 'number', val: 482, w: '90px' }],
      make: (v, C) => {
        let n = Math.max(1, parseInt(v.n, 10) || 482), sum = 0;
        const steps = [];
        while (n > 0) {
          const d = n % 10; sum += d; const nxt = Math.trunc(n/10);
          steps.push({ ln: 3, ok: nxt===0?[5]:[], bubble: `Peeled ${d}! sum = ${sum}, next num = ${nxt}`, body: C.box(80, 110, 175, 90, 'num', String(n), '#dbeafe', '#2563eb') + C.arrow(265, 155, 330, 155, '% 10', true) + C.box(340, 110, 120, 90, 'digit', String(d), '#fef3c7', '#d97706', true) + C.box(490, 110, 175, 90, 'sum', String(sum), '#dcfce7', '#16a34a', true), text: `<code>${n} % 10 = ${d}</code>, add to sum → <b>${sum}</b>, then <code>${n} / 10 = ${nxt}</code>.` });
          n = nxt;
        }
        return { lines: [`int num = ${v.n}, sum = 0;`, 'while (num > 0) {', '    sum += num % 10;', '    num /= 10;', '} // sum = ' + sum], steps };
      }
    }),
    B.scenes({
      slug: '6-8-pattern-programs', month: M, title: '6.8 Pattern programs (asked in written tests)',
      subtitle: 'See how row number r controls how many stars get printed in a triangle!',
      make: (v, C) => ({
        lines: ['for (int r = 1; r <= 4; r++) {', '    for (int c = 1; c <= r; c++) System.out.print("* ");', '    System.out.println();', '}'],
        steps: [1,2,3,4].map(r => ({
          ln: 2, ok: [2], bubble: `Row r=${r} prints ${r} star(s)!`,
          body: C.box(170, 85, 420, 175, `Triangle up to Row ${r}`, Array.from({length:r}, (_,i)=>'* '.repeat(i+1)).join('  |  '), '#fef3c7', '#d97706', true),
          text: `Outer loop sets row <code>r = ${r}</code>; inner loop runs <code>1..${r}</code> printing ${r} stars.`
        }))
      })
    }),

    // Day 7 (2 topics)
    B.scenes({
      slug: '7-1-why-debugging', month: M, title: '7.1 Why debugging matters for testers',
      subtitle: 'See how pausing execution with X-Ray vision beats guessing when a test fails.',
      make: (v, C) => ({
        lines: ['// Test failed at row #37!', '// Use Breakpoint -> inspect variables live!'],
        steps: [{ ln: 2, ok: [2], bubble: 'Debugger gives you X-Ray vision inside running code!', body: C.robot(130, 140, 'Debugger X-Ray', '#8b5cf6', true) + C.box(260, 105, 410, 100, 'Paused at Breakpoint', 'See exact values of every variable!', '#dcfce7', '#16a34a', true), text: 'Instead of guessing why a test failed, pause the JVM and inspect the exact state.' }]
      })
    }),
    B.scenes({
      slug: '7-2-using-debugger', month: M, title: '7.2 Using the debugger',
      subtitle: 'Compare F8 (Step Over), F7 (Step Into), F9 (Resume), and Conditional Breakpoints.',
      make: (v, C) => ({
        lines: ['int a = 5;        // 🔴 Breakpoint here', 'int res = add(a); // F7 goes inside | F8 steps over', 'System.out.println(res); // F9 resumes'],
        steps: [
          { ln: 1, bubble: 'Red dot pauses before line 1 runs!', body: C.box(60, 110, 195, 90, 'F8 · Step Over', 'Run line, stay here', '#dbeafe', '#2563eb', true) + C.box(280, 110, 195, 90, 'F7 · Step Into', 'Dive inside method()', '#fef3c7', '#d97706') + C.box(500, 110, 195, 90, 'F9 · Resume', 'Jump to next red dot', '#dcfce7', '#16a34a'), text: 'Click the gutter for a red dot, click the Bug icon, then step line by line!' }
        ]
      })
    })
  ]);
})();
