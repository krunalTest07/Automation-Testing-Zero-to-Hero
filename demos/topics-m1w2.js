// Month 1 · Week 2 (ch01b-java-week2.md): ALL 35 sub-topics as PowerCert-style Cartoons!
(function () {
  const B = CartoonBuilder;
  const M = 'Month 1 · Week 2';
  B.register([
    // Day 8: Methods (9 topics)
    B.scenes({
      slug: '8-1-why-methods', month: M, title: '8.1 Why methods',
      subtitle: 'See how packing repeated login steps into one login() button eliminates copy-paste across tests!',
      make: (v, C) => ({
        lines: ['// Call one reusable button everywhere:', 'login("user1", "pass1");', 'login("user2", "pass2");'],
        steps: [
          { ln: 1, ok: [2,3], bubble: 'Write login() ONCE, press the button in 50 tests!',
            body: C.box(50, 100, 210, 100, 'login(user, pass)', '1 reusable machine!', '#dbeafe', '#2563eb', true) + C.arrow(270, 150, 385, 115, 'Test 1', true) + C.arrow(270, 150, 385, 185, 'Test 2', true) + C.box(395, 75, 240, 62, 'CartTest', 'Calls login()', '#dcfce7', '#16a34a') + C.box(395, 158, 240, 62, 'CheckoutTest', 'Calls login()', '#dcfce7', '#16a34a'),
            text: 'Fix a bug in <code>login()</code> once and every test gets the fix automatically!' }
        ]
      })
    }),
    B.scenes({
      slug: '8-2-anatomy-method', month: M, title: '8.2 Anatomy of a method',
      subtitle: 'Label every part of `static int add(int a, int b)` like a cartoon vending machine.',
      make: (v, C) => ({
        lines: ['static int add(int a, int b) {', '    return a + b;', '}'],
        steps: [
          { ln: 1, bubble: 'Inputs (a, b) go IN -> return value (int) comes OUT!',
            body: C.box(40, 105, 165, 90, 'Inputs (Params)', 'int a, int b', '#fef3c7', '#d97706', true) + C.arrow(215, 150, 285, 150, 'enter', true) + C.box(295, 95, 180, 110, 'Method: add', 'return a + b;', '#dbeafe', '#2563eb', true) + C.arrow(485, 150, 555, 150, 'returns', true, '#16a34a') + C.box(565, 105, 155, 90, 'Return Type', 'int result', '#dcfce7', '#16a34a', true),
            text: 'Return type (`int` or `void`), method name (`add`), parameters (`(int a, int b)`), and body `{ ... }`.' }
        ]
      })
    }),
    B.scenes({
      slug: '8-3-four-shapes', month: M, title: '8.3 Four shapes of methods',
      subtitle: 'Switch between void/no-param, void/with-param, return/no-param, and return/with-param.',
      inputs: [{ id: 'sh', label: 'Shape', type: 'select', val: '4', options: [{ v: '1', t: '1. No inputs, void' }, { v: '2', t: '2. With inputs, void' }, { v: '3', t: '3. No inputs, returns value' }, { v: '4', t: '4. With inputs, returns value' }] }],
      make: (v, C) => {
        const map = {
          '1': ['void printLine() { System.out.println("---"); }', 'No coin in, no gift out (just prints)!'],
          '2': ['void greet(String name) { System.out.println("Hi " + name); }', 'Name goes IN, prints directly (void)!'],
          '3': ['int getPort() { return 8080; }', 'No input needed, hands back 8080!'],
          '4': ['double totalWithTax(double p) { return p * 1.18; }', 'Price IN -> Total with GST OUT!']
        }[v.sh];
        return { lines: [map[0]], steps: [{ ln: 1, ok: [1], bubble: map[1], body: C.robot(125, 140, 'Method Box', '#60a5fa', true) + C.box(250, 105, 450, 95, `Shape ${v.sh}`, map[1], '#dcfce7', '#16a34a', true), text: map[1] }] };
      }
    }),
    B.scenes({
      slug: '8-4-call-stack', month: M, title: '8.4 What happens when a method is called: the call stack',
      subtitle: 'Watch plates push onto the Call Stack when methods call each other and pop on return!',
      make: (v, C) => ({
        lines: ['void main() { a(); }', 'void a() { b(); }', 'void b() { System.out.println("Hi"); }'],
        steps: [
          { ln: 1, bubble: 'main() plate on bottom!', body: C.box(220, 210, 320, 62, '1. main()', 'Paused', '#dbeafe', '#2563eb', true), text: '<code>main()</code> starts at the bottom of the Call Stack.' },
          { ln: 2, bubble: 'a() stacked on top, then b() on top!', body: C.box(220, 75, 320, 60, '3. b() (ACTIVE!)', 'Running...', '#dcfce7', '#16a34a', true) + C.box(220, 142, 320, 60, '2. a()', 'Waiting for b()', '#fef3c7', '#d97706') + C.box(220, 209, 320, 60, '1. main()', 'Waiting for a()', '#dbeafe', '#2563eb'), text: 'Each call stacks a fresh plate on top (LIFO: Last In, First Out).' },
          { ln: 3, ok: [3], bubble: 'b() pops, then a() pops, back to main()!', body: C.box(220, 210, 320, 62, '1. main()', 'Resumed & Done!', '#dcfce7', '#16a34a', true), text: 'When a method finishes, its plate pops off and control returns to the caller below.' }
        ]
      })
    }),
    B.scenes({
      slug: '8-5-pass-by-value', month: M, title: '8.5 Pass by value',
      subtitle: 'See why changing a parameter inside a method never changes the caller\'s primitive variable.',
      make: (v, C) => ({
        lines: ['static void bump(int x) { x = x + 10; }', 'int n = 5; bump(n); // n is STILL 5!'],
        steps: [
          { ln: 2, ok: [2], bubble: 'Photocopied 5 -> bump changed copy to 15, original n stays 5!', body: C.box(75, 110, 210, 95, 'main: n', '5 (SAFE!)', '#dcfce7', '#16a34a', true) + C.arrow(295, 157, 420, 157, 'copy of 5', true) + C.box(435, 110, 235, 95, 'bump: x (copy)', '5 -> 15 (thrown away)', '#fef3c7', '#d97706'), text: 'Java is ALWAYS pass-by-value: primitives pass a copy of the number; objects pass a copy of the reference address.' }
        ]
      })
    }),
    B.scenes({
      slug: '8-6-scope', month: M, title: '8.6 Scope: where a variable lives',
      subtitle: 'Variables born inside { ... } vanish the moment the closing } brace is reached!',
      make: (v, C) => ({
        lines: ['for (int i = 0; i < 3; i++) {', '    int inside = i * 2;', '}', '// System.out.println(inside); // ERROR: out of scope!'],
        steps: [
          { ln: 4, err: [4], bubble: 'Variable inside died at } — invisible outside!', bBg: '#fee2e2', body: C.box(100, 105, 260, 100, '{ loop room }', 'int inside lives ONLY here', '#dbeafe', '#2563eb') + C.box(410, 105, 250, 100, 'Outside { }', 'inside? NOT FOUND ❌', '#fee2e2', '#dc2626', true), text: 'A variable exists only inside the pair of curly braces <code>{ }</code> where it was declared.' }
        ]
      })
    }),
    B.scenes({
      slug: '8-7-method-overloading', month: M, title: '8.7 Method overloading',
      subtitle: 'Same method name, different parameter boxes! Watch Java pick the matching overload at compile time.',
      inputs: [{ id: 'c', label: 'Call', type: 'select', val: '2', options: [{ v: '1', t: 'add(2, 3) -> 2 ints' }, { v: '2', t: 'add(2, 3, 4) -> 3 ints' }, { v: '3', t: 'add(2.5, 3.5) -> 2 doubles' }] }],
      make: (v, C) => {
        const ln = Number(v.c);
        return {
          lines: ['int add(int a, int b) { ... }', 'int add(int a, int b, int c) { ... }', 'double add(double a, double b) { ... }'],
          steps: [{ ln, ok: [ln], bubble: `Matched overload #${ln} by parameter count/type!`, body: [1,2,3].map(i=>C.box(45+(i-1)*235, 110, 215, 95, `Overload #${i}`, ['(int, int)', '(int, int, int)', '(double, double)'][i-1], i===ln?'#dcfce7':'#f1f5f9', i===ln?'#16a34a':'#94a3b8', i===ln)).join(''), text: 'Overloading = same name, different parameter list (count or types). Return type alone cannot overload!' }]
        };
      }
    }),
    B.scenes({
      slug: '8-8-varargs', month: M, title: '8.8 Varargs',
      subtitle: 'Watch varargs pack 1, 2, or 5 arguments into a neat array automatically!',
      make: (v, C) => ({
        lines: ['static void logAll(String... tags) {', '    for (String t : tags) System.out.println(t);', '}', 'logAll("smoke", "login", "p1");'],
        steps: [
          { ln: 4, ok: [1,4], bubble: '"smoke", "login", "p1" auto-packed into String[]!', body: C.lockerRow(200, 125, ['"smoke"', '"login"', '"p1"'], 1, -1, 'tags (String... auto array)'), text: 'Varargs (`Type... name`) accepts any number of arguments and must be the LAST parameter.' }
        ]
      })
    }),
    B.scenes({
      slug: '8-9-good-methods', month: M, title: '8.9 Writing good methods',
      subtitle: 'One clear job + verb name (`clickLogin`, `isCartEmpty`) makes tests read like English.',
      make: (v, C) => ({
        lines: ['// Bad: doEverything(1, true, "x");', '// Good:', 'boolean isDiscountValid(double price) { ... }'],
        steps: [{ ln: 3, ok: [3], bubble: 'Short, single-job, verb/is-name = clean framework!', body: C.box(150, 110, 460, 95, 'Golden Rule', '15–20 lines max · verb name · early return!', '#dcfce7', '#16a34a', true), text: 'Boolean methods start with <code>is</code>/<code>has</code>/<code>can</code>; actions start with verbs.' }]
      })
    }),

    // Day 9: Arrays (9 topics — EVERY SINGLE ONE!)
    B.scenes({
      slug: '9-1-what-array-is', month: M, title: '9.1 What an array is',
      subtitle: 'See an array as a row of numbered lockers sitting side-by-side starting at index 0!',
      make: (v, C) => ({
        lines: ['String[] browsers = {"Chrome", "Firefox", "Edge", "Safari"};', '// Index:               0         1         2       3'],
        steps: [
          { ln: 1, ok: [1], bubble: 'All lockers hold the SAME type, numbered starting at 0!',
            body: C.lockerRow(180, 125, ['"Chrome"', '"Firefox"', '"Edge"', '"Safari"'], 0, -1, 'browsers (length = 4, indexes 0..3)'),
            text: 'An array stores a fixed number of values of the same type, indexed <code>0</code> to <code>length - 1</code>.' }
        ]
      })
    }),
    B.scenes({
      slug: '9-2-creating-arrays', month: M, title: '9.2 Creating arrays',
      subtitle: 'Compare creating empty default lockers (`new int[4]`) vs pre-filled `{10, 20, 30}`.',
      make: (v, C) => ({
        lines: ['int[] empty = new int[4];       // [0, 0, 0, 0]', 'int[] nums  = {10, 20, 30, 40}; // known values'],
        steps: [
          { ln: 1, bubble: 'new int[4] gives 4 zeroed lockers!', body: C.lockerRow(180, 125, ['0', '0', '0', '0'], -1, -1, 'new int[4] (defaults)'), text: '<code>new int[4]</code> creates 4 lockers filled with <code>0</code> (or <code>null</code> for Strings, <code>false</code> for booleans).' },
          { ln: 2, ok: [2], bubble: '{10, 20, 30, 40} fills lockers right away!', body: C.lockerRow(180, 125, ['10', '20', '30', '40'], 2, -1, 'nums = {10, 20, 30, 40}'), text: 'Use curly braces when you already know all values upfront.' }
        ]
      })
    }),
    B.scenes({
      slug: '9-3-looping-arrays', month: M, title: '9.3 Looping over arrays',
      subtitle: 'Compare index `for` loop (gives you `i`) vs `for-each` loop (`for (String b : browsers)`).',
      make: (v, C) => {
        const arr = ['Chrome', 'Firefox', 'Edge'];
        return {
          lines: ['for (int i = 0; i < arr.length; i++) { ... }', 'for (String b : arr) { System.out.println(b); }'],
          steps: arr.map((item, i) => ({
            ln: 2, ok: [2], bubble: `Visiting locker [${i}] -> "${item}"!`,
            body: C.lockerRow(220, 125, arr, i, -1, `for-each visiting "${item}"`),
            text: `Use <code>i</code> when you need the index number; use <code>for (String b : arr)</code> when you just need each item.`
          }))
        };
      }
    }),
    B.scenes({
      slug: '9-4-array-error', month: M, title: '9.4 The most common array error',
      subtitle: 'Watch what happens when you try to open locker [3] on a 3-locker array (indexes 0, 1, 2)!',
      make: (v, C) => ({
        lines: ['int[] a = {10, 20, 30}; // valid: 0, 1, 2', 'System.out.println(a[3]); // CRASH!'],
        steps: [
          { ln: 2, err: [2], con: ['<span class="e">ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3</span>'],
            bubble: 'Locker [3] DOES NOT EXIST! Only 0, 1, 2!', bBg: '#fee2e2',
            body: C.lockerRow(170, 125, ['10', '20', '30', '❌ NO [3]!'], -1, 3, 'Length = 3 -> last valid index is length - 1 (2)!'),
            text: 'Always use <code>i &lt; arr.length</code> (strictly less than!), never <code>i &lt;= arr.length</code>!' }
        ]
      })
    }),
    B.scenes({
      slug: '9-5-array-algorithms', month: M, title: '9.5 Common array algorithms',
      subtitle: 'Watch the "Champion Belt" max-finder walk through an array keeping the biggest value.',
      make: (v, C) => {
        const arr = [14, 42, 9, 87, 31];
        let best = arr[0];
        return {
          lines: ['int max = arr[0];', 'for (int x : arr) if (x > max) max = x;'],
          steps: arr.map((x, i) => {
            if (x > best) best = x;
            return { ln: 2, ok: i===4?[2]:[], bubble: `Checking ${x} -> Champion max is ${best}!`,
              body: C.lockerRow(130, 100, arr.map(String), i, -1, `Current Champion max = ${best}`),
              text: `Step ${i+1}: compare <code>${x}</code> against current <code>max (${best})</code>.` };
          })
        };
      }
    }),
    B.scenes({
      slug: '9-6-arrays-helper', month: M, title: '9.6 The Arrays helper class',
      subtitle: 'See Arrays.toString(), Arrays.sort(), Arrays.equals(), and Arrays.copyOf() in action.',
      make: (v, C) => ({
        lines: ['int[] a = {5, 1, 4, 2};', 'Arrays.sort(a);               // [1, 2, 4, 5]', 'System.out.println(Arrays.toString(a));'],
        steps: [
          { ln: 1, bubble: 'Printing a directly gives ugly [I@6d06d69c!', body: C.lockerRow(180, 125, ['5','1','4','2'], -1, -1, 'Before Arrays.sort(a)'), text: 'Never print an array directly—use <code>Arrays.toString(a)</code>.' },
          { ln: 2, ok: [2,3], bubble: 'Arrays.sort(a) arranged [1, 2, 4, 5]!', body: C.lockerRow(180, 125, ['1','2','4','5'], 0, -1, 'After Arrays.sort(a)'), text: '<code>Arrays.equals(a, b)</code> compares contents (whereas <code>a == b</code> only compares addresses!).' }
        ]
      })
    }),
    B.scenes({
      slug: '9-7-arrays-methods', month: M, title: '9.7 Arrays and methods',
      subtitle: 'Because an array lives on the Heap, a method CAN edit lockers inside the caller\'s array!',
      make: (v, C) => ({
        lines: ['static void doubleFirst(int[] a) { a[0] *= 2; }', 'int[] nums = {5, 10}; doubleFirst(nums); // {10, 10}!'],
        steps: [{ ln: 2, ok: [2], bubble: 'Both point to SAME Heap lockers -> nums[0] became 10!', body: C.box(60, 115, 175, 85, 'Stack: nums & a', 'Same Heap address!', '#dbeafe', '#2563eb') + C.arrow(245, 157, 350, 157, 'shared', true) + C.lockerRow(365, 125, ['10!', '10'], 0, -1, 'Heap Array'), text: 'Unlike primitives, passing an array passes a copy of its address—so mutating elements updates the caller\'s array.' }]
      })
    }),
    B.scenes({
      slug: '9-8-2d-arrays', month: M, title: '9.8 Two-dimensional arrays',
      subtitle: 'Think of int[][] like an Excel spreadsheet: [row][column]!',
      make: (v, C) => {
        const m = [['u1','p1'],['u2','p2'],['u3','p3']];
        return {
          lines: ['String[][] creds = {{"u1","p1"}, {"u2","p2"}, {"u3","p3"}};', 'creds[1][0]; // row 1, col 0 -> "u2"'],
          steps: [{ ln: 2, ok: [2], bubble: 'creds[1][0] = Row 1, Column 0 -> "u2"!', body: C.grid2d(260, 105, m, 1, 0, 'Excel-like 2D Array (TestNG DataProvider!)'), text: 'TestNG <code>@DataProvider</code> returns <code>Object[][]</code>—a 2D table of test rows and columns!' }]
        };
      }
    }),
    B.scenes({
      slug: '9-9-main-args', month: M, title: "9.9 main's String[] args",
      subtitle: 'See command-line arguments arrive inside main(String[] args) like `java App chrome qa`.',
      make: (v, C) => ({
        lines: ['// Run: java App chrome qa', 'public static void main(String[] args) {', '    System.out.println(args[0]); // "chrome"', '}'],
        steps: [{ ln: 3, ok: [3], bubble: 'Terminal words became args[0]="chrome", args[1]="qa"!', body: C.lockerRow(230, 125, ['"chrome"', '"qa"'], 0, -1, 'String[] args'), text: 'That\'s what <code>String[] args</code> in <code>main</code> is for—command-line inputs!' }]
      })
    }),

    // Day 10: Strings part 1 (6 topics)
    B.scenes({
      slug: '10-1-strings-objects', month: M, title: '10.1 Strings are objects',
      subtitle: 'Unlike primitives, a String variable holds an address pointing to a String object with built-in methods.',
      make: (v, C) => ({
        lines: ['String title = "Swag Labs";', 'int len = title.length(); // 9'],
        steps: [{ ln: 2, ok: [2], bubble: 'title points to a String object with superpowers!', body: C.box(70, 115, 160, 80, 'Stack: title', '@Heap#5', '#dbeafe', '#2563eb') + C.arrow(240, 155, 345, 155, 'points', true) + C.box(355, 95, 290, 115, 'String Object', '"Swag Labs" · .length() .trim()', '#dcfce7', '#16a34a', true), text: 'Because <code>String</code> is a class, you can call methods like <code>.length()</code> and <code>.trim()</code> on it.' }]
      })
    }),
    B.scenes({
      slug: '10-2-string-pool', month: M, title: '10.2 Two ways to create a String and the String pool',
      subtitle: 'Literals share one VIP String Pool locker; `new String()` forces a separate Heap object.',
      make: (v, C) => ({
        lines: ['String a = "QA";', 'String b = "QA";             // reuses pool!', 'String c = new String("QA"); // new heap box!'],
        steps: [{ ln: 3, ok: [2], bubble: 'a & b share VIP Pool; c sits alone on Heap!', body: C.box(60, 95, 280, 90, 'VIP String Pool', 'a & b -> "QA" (1 copy!)', '#dbeafe', '#2563eb', true) + C.box(400, 95, 280, 90, 'Regular Heap', 'c -> new "QA" (separate)', '#fef3c7', '#d97706', true), text: 'Always write <code>String s = "QA";</code>—never <code>new String("QA")</code>.' }]
      })
    }),
    B.scenes({
      slug: '10-3-comparing-strings', month: M, title: '10.3 Comparing Strings correctly',
      subtitle: '== checks if two arrows point to the same box; .equals() checks the actual letters!',
      make: (v, C) => ({
        lines: ['String a = "PASS";', 'String c = new String("PASS");', 'a == c;        // false (different boxes!)', 'a.equals(c);   // true  (same letters!)'],
        steps: [{ ln: 4, ok: [4], err: [3], bubble: 'NEVER use == on Strings! Always use .equals()!', body: C.box(85, 105, 260, 95, 'a == c', 'false (different addresses!)', '#fee2e2', '#dc2626') + C.box(400, 105, 260, 95, 'a.equals(c)', 'true (same letters!)', '#dcfce7', '#16a34a', true), text: 'Use <code>"PASS".equals(actual)</code> (literal first!) to also stay safe from <code>NullPointerException</code>.' }]
      })
    }),
    B.scenes({
      slug: '10-4-immutability', month: M, title: '10.4 Immutability: Strings never change',
      subtitle: 'Calling s.toUpperCase() leaves the old String untouched and builds a brand-new String!',
      make: (v, C) => ({
        lines: ['String s = "hello";', 's.toUpperCase();          // ignored!', 'System.out.println(s);    // STILL "hello"!', 's = s.toUpperCase();      // NOW "HELLO"'],
        steps: [
          { ln: 3, err: [2], bubble: 'TRAP! s is STILL "hello" because you didn\'t save the result!', bBg: '#fee2e2', body: C.box(100, 110, 220, 90, 's points here', '"hello" (untouched!)', '#dbeafe', '#2563eb', true) + C.box(400, 110, 240, 90, 'New "HELLO"', 'Thrown away! Nobody pointed to it!', '#fee2e2', '#dc2626'), text: 'Strings are immutable (carved in stone). Always assign the return value: <code>s = s.toUpperCase();</code>' }
        ]
      })
    }),
    B.scenes({
      slug: '10-5-immutability-cost', month: M, title: '10.5 The cost of immutability: building Strings in loops',
      subtitle: 'Using + inside a 10,000-step loop creates 10,000 trash objects; StringBuilder edits 1 box!',
      make: (v, C) => ({
        lines: ['// Slow: creates trash every round', 'String s = ""; for (...) s += i;', '// Fast: 1 editable StringBuilder!', 'StringBuilder sb = new StringBuilder(); sb.append(i);'],
        steps: [{ ln: 4, ok: [4], bubble: 'String + makes trash copies; StringBuilder edits in place!', body: C.box(70, 105, 270, 95, 's += i in loop', '1000s of discarded copies 🐢', '#fee2e2', '#dc2626') + C.box(390, 105, 290, 95, 'StringBuilder.append()', '1 single box · super fast ⚡', '#dcfce7', '#16a34a', true), text: 'Use <code>StringBuilder</code> whenever building text inside a loop.' }]
      })
    }),
    B.scenes({
      slug: '10-6-empty-blank-null', month: M, title: '10.6 Empty, blank and null',
      subtitle: 'Spot the difference between null (no box), "" (empty box), and "   " (only spaces).',
      make: (v, C) => ({
        lines: ['String a = null;  // NO object -> calling methods crashes!', 'String b = "";    // isEmpty() = true, isBlank() = true', 'String c = "   "; // isEmpty() = false, isBlank() = true'],
        steps: [{ ln: 3, ok: [2,3], err: [1], bubble: 'null = no box | "" = empty | "   " = blank spaces!',
          body: C.box(45, 110, 205, 95, 'null', 'No box! Crash on .trim()', '#fee2e2', '#dc2626') + C.box(275, 110, 205, 95, '""', 'length 0 · isEmpty ✓', '#fef3c7', '#d97706') + C.box(505, 110, 210, 95, '"   "', 'length 3 · isBlank ✓', '#dcfce7', '#16a34a', true),
          text: 'Always check <code>s != null && !s.isBlank()</code> when validating input fields.' }]
      })
    }),

    // Day 11: String methods & StringBuilder (4 topics)
    B.scenes({
      slug: '11-1-string-methods', month: M, title: '11.1 String methods reference',
      subtitle: 'See trim(), substring(), replace(), contains(), and split() transform a sample string.',
      make: (v, C) => ({
        lines: ['String s = "  Java QA  ";', 's.trim();            // "Java QA"', 's.trim().split(" "); // ["Java", "QA"]'],
        steps: [{ ln: 2, ok: [2,3], bubble: 'Chain String tools: trim -> replace -> split!', body: C.box(90, 110, 560, 95, '"  Java QA  " -> .trim() -> .split(" ")', '["Java", "QA"]', '#dcfce7', '#16a34a', true), text: 'Master <code>trim</code>, <code>contains</code>, <code>replace</code>, <code>substring</code>, <code>split</code>, and <code>equalsIgnoreCase</code>.' }]
      })
    }),
    B.scenes({
      slug: '11-2-extracting-values', month: M, title: '11.2 Extracting values from page text (real tester problems)',
      subtitle: 'Watch real QA text `"Total: Rs 1,499.50"` get cleaned into `double 1499.50` for assertions!',
      make: (v, C) => ({
        lines: ['String raw = "Total: Rs 1,499.50";', 'String clean = raw.replaceAll("[^0-9.]", ""); // "1499.50"', 'double price = Double.parseDouble(clean);'],
        steps: [
          { ln: 2, bubble: 'Regex [^0-9.] strips everything except digits & dot!', body: C.box(55, 110, 260, 90, 'Raw UI Text', '"Total: Rs 1,499.50"', '#fef3c7', '#d97706') + C.arrow(325, 155, 420, 155, 'clean', true) + C.box(430, 110, 260, 90, 'double price', '1499.50 ✓', '#dcfce7', '#16a34a', true), text: 'Web pages show currency symbols and commas—clean them first, then parse to <code>double</code>!' }
        ]
      })
    }),
    B.scenes({
      slug: '11-3-char-class', month: M, title: '11.3 Characters and the Character class',
      subtitle: 'Inspect letters, digits, and uppercase/lowercase checks with Character.isDigit() & isLetter().',
      make: (v, C) => ({
        lines: ['Character.isDigit(\'7\');   // true', 'Character.isLetter(\'A\');  // true', 'Character.isUpperCase(\'a\'); // false'],
        steps: [{ ln: 1, ok: [1,2], bubble: 'Character helpers check individual chars without regex!', body: C.box(130, 110, 480, 95, "Inspecting '7' & 'A'", 'isDigit(7)=true · isLetter(A)=true', '#dbeafe', '#2563eb', true), text: 'Looping with <code>s.toCharArray()</code> + <code>Character.isDigit(c)</code> solves many interview tasks cleanly.' }]
      })
    }),
    B.scenes({
      slug: '11-4-stringbuilder', month: M, title: '11.4 StringBuilder',
      subtitle: 'Watch StringBuilder append, insert, and reverse in-place inside a single mutable buffer!',
      inputs: [{ id: 'w', label: 'Word', type: 'text', val: 'selenium', w: '120px' }],
      make: (v, C) => {
        const w = v.w || 'selenium';
        const rev = w.split('').reverse().join('');
        return {
          lines: [`StringBuilder sb = new StringBuilder("${w}");`, 'sb.reverse();', 'String out = sb.toString();'],
          steps: [{ ln: 2, ok: [2,3], con: [`<span class="p">${LabKit.esc(rev)}</span>`], bubble: `Reversed in place -> "${rev}"!`, body: C.box(100, 110, 220, 90, 'Before', w, '#dbeafe', '#2563eb') + C.arrow(330, 155, 420, 155, '.reverse()', true) + C.box(430, 110, 220, 90, 'Same Buffer', rev, '#dcfce7', '#16a34a', true), text: '<code>StringBuilder</code> is mutable &amp; fast; <code>StringBuffer</code> is the thread-safe (synchronized) older sibling.' }]
        };
      }
    }),

    // Day 12: Wrapper classes (5 topics)
    B.scenes({
      slug: '12-1-wrappers', month: M, title: '12.1 Wrapper classes',
      subtitle: 'See why ArrayList rejects raw `int` and wraps it into an `Integer` object box!',
      make: (v, C) => ({
        lines: ['// ArrayList<int> list; // ERROR! Primitives forbidden', 'ArrayList<Integer> list = new ArrayList<>(); // OK!'],
        steps: [{ ln: 2, ok: [2], bubble: 'Collections only accept Objects -> wrap int inside Integer!', body: C.box(90, 110, 230, 90, 'ArrayList<int>', 'REJECTED ❌', '#fee2e2', '#dc2626') + C.box(390, 110, 260, 90, 'ArrayList<Integer>', 'ACCEPTED ✓ (Object wrapper)', '#dcfce7', '#16a34a', true), text: 'Every primitive has an object wrapper: <code>int → Integer</code>, <code>double → Double</code>, <code>boolean → Boolean</code>.' }]
      })
    }),
    B.scenes({
      slug: '12-2-autoboxing', month: M, title: '12.2 Autoboxing and unboxing',
      subtitle: 'Watch Java auto-pack `int -> Integer`, and spot the `null` unboxing crash!',
      make: (v, C) => ({
        lines: ['Integer boxed = 42;    // autoboxing', 'int plain = boxed;     // unboxing', 'Integer empty = null; int boom = empty; // NPE!'],
        steps: [{ ln: 3, ok: [1,2], err: [3], bubble: 'Auto-packing works great—until unboxing null crashes!', body: C.box(90, 105, 250, 95, '42 <-> Integer', 'Auto-boxed & unboxed ✓', '#dcfce7', '#16a34a') + C.box(390, 105, 270, 95, 'int boom = null', 'NullPointerException! 💥', '#fee2e2', '#dc2626', true), text: 'Unboxing a <code>null</code> wrapper throws <code>NullPointerException</code>.' }]
      })
    }),
    B.scenes({
      slug: '12-3-wrapper-methods', month: M, title: '12.3 Useful wrapper methods',
      subtitle: 'Turn text into numbers with `Integer.parseInt()` and `Double.parseDouble()`.',
      make: (v, C) => ({
        lines: ['int n = Integer.parseInt("123");', 'double d = Double.parseDouble("9.99");', 'boolean b = Boolean.parseBoolean("TRUE");'],
        steps: [{ ln: 1, ok: [1,2,3], bubble: 'parseInt / parseDouble turn page text into math numbers!', body: C.box(140, 110, 480, 95, '"123" -> Integer.parseInt -> 123', 'Ready for math & assertions!', '#dcfce7', '#16a34a', true), text: 'Essential for parsing prices, counts, and config timeouts.' }]
      })
    }),
    B.scenes({
      slug: '12-4-wrapper-trap', month: M, title: '12.4 Comparing wrappers: another == trap',
      subtitle: 'Why 127 == 127 is true, yet 128 == 128 is FALSE (Integer cache is -128..127)!',
      make: (v, C) => ({
        lines: ['Integer a = 127, b = 127; a == b; // true (cached!)', 'Integer c = 128, d = 128; c == d; // FALSE!', 'c.equals(d);                      // true!'],
        steps: [{ ln: 2, err: [2], ok: [3], bubble: 'Cache only holds -128..127! Always use .equals()!', body: C.box(70, 105, 260, 95, '127 == 127', 'true (same cached box)', '#dbeafe', '#2563eb') + C.box(380, 105, 290, 95, '128 == 128', 'FALSE! (2 objects) -> use .equals()', '#fee2e2', '#dc2626', true), text: 'Famous interview trap: Java caches <code>Integer</code> objects only from <code>-128</code> to <code>127</code>.' }]
      })
    }),
    B.scenes({
      slug: '12-5-integer-overflow', month: M, title: '12.5 Integer overflow',
      subtitle: 'Watch Integer.MAX_VALUE + 1 wrap silently around to a huge NEGATIVE number!',
      make: (v, C) => ({
        lines: ['int big = Integer.MAX_VALUE; // 2,147,483,647', 'System.out.println(big + 1); // -2,147,483,648!', 'long safe = (long) big + 1;  // 2,147,483,648'],
        steps: [{ ln: 2, err: [2], ok: [3], bubble: 'Odometer wrapped past MAX to -2,147,483,648!', body: C.box(90, 105, 260, 95, 'int big + 1', '-2,147,483,648 (OVERFLOW!)', '#fee2e2', '#dc2626', true) + C.box(390, 105, 260, 95, 'long safe', '2,147,483,648 ✓', '#dcfce7', '#16a34a'), text: 'Use <code>long</code> for timestamps, file sizes, and factorials.' }]
      })
    }),

    // Day 13: Recursion & String set (2 topics)
    B.scenes({
      slug: '13-1-recursion', month: M, title: '13.1 Recursion',
      subtitle: 'Watch factorial(4) open nested Russian dolls down to base case 1, then multiply back up!',
      make: (v, C) => ({
        lines: ['static long fact(int n) {', '    if (n <= 1) return 1; // BASE CASE stops!', '    return n * fact(n - 1);', '}'],
        steps: [
          { ln: 3, bubble: 'Opening dolls: fact(4) -> fact(3) -> fact(2) -> fact(1)!', body: [4,3,2,1].map((n,i)=>C.box(65+i*160, 110, 145, 85, `fact(${n})`, n===1?'Base: 1!':`${n} * fact(${n-1})`, n===1?'#dcfce7':'#fef3c7', n===1?'#16a34a':'#d97706', true)).join(''), text: 'Without a base case, recursion calls itself forever and crashes with <code>StackOverflowError</code>!' },
          { ln: 2, ok: [2], con: ['<span class="p">fact(4) = 24</span>'], bubble: 'Unwinding back up: 1 -> 2 -> 6 -> 24!', body: C.box(210, 110, 340, 95, 'Answer Unwound', '4 * 3 * 2 * 1 = 24 ✓', '#dcfce7', '#16a34a', true), text: 'Each frame returns its multiplied value back to the caller above it.' }
        ]
      })
    }),
    B.scenes({
      slug: '13-2-string-program-set', month: M, title: '13.2 The String program set (with explanations)',
      subtitle: 'Watch the Two-Pointer Palindrome / Reverse Scanner meet in the middle of any word!',
      inputs: [{ id: 's', label: 'Word', type: 'text', val: 'madam', w: '120px' }],
      make: (v, C) => {
        const s = (v.s || 'madam').toLowerCase();
        const chars = s.slice(0, 7).split('');
        const ok = s === s.split('').reverse().join('');
        return {
          lines: ['int l = 0, r = s.length() - 1;', 'while (l < r) {', '    if (s.charAt(l++) != s.charAt(r--)) return false;', '} return true;'],
          steps: [{ ln: 3, ok: ok?[4]:[], err: ok?[]:[3], bubble: ok?`"${s}" matches from both ends -> PALINDROME!`:`"${s}" mismatched -> NOT palindrome!`,
            body: C.lockerRow(80, 125, chars, 0, ok?-1:chars.length-1, `Two Pointers: L=0 and R=${chars.length-1}`),
            text: 'Two-pointer comparison checks front vs back in <code>O(n)</code> time with zero extra memory!' }]
        };
      }
    })
  ]);
})();
