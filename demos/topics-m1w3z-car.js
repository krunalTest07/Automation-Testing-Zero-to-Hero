// Month 1 · Week 3 OOP — the CAR story. Replaces the one-picture OOP cartoons with easy,
// real-life multi-scene animations: class = the TYPE "Car" (design), object = a real car.
(function () {
  const B = CartoonBuilder;
  const M = 'Month 1 · Week 3';
  const esc = LabKit.esc;

  const COLOURS = { Red: '#ef4444', Blue: '#3b82f6', Green: '#22c55e', Black: '#334155', White: '#e2e8f0', Grey: '#94a3b8' };
  const colourInput = { id: 'col', label: 'Your car colour', type: 'select', val: 'Red', options: ['Red', 'Blue', 'Green', 'Black', 'White'].map(c => ({ v: c, t: c })) };
  const plateInput = { id: 'plate', label: 'Number plate', type: 'text', val: 'MH12-AB-1111', w: '130px' };

  // ----- small sprites for the car story -----
  function blueprint(x, y, w, title, lines, active) {
    const h = 40 + lines.length * 21;
    let grid = '';
    for (let gx = x + 20; gx < x + w; gx += 20) grid += `<line x1="${gx}" y1="${y}" x2="${gx}" y2="${y + h}" stroke="#93c5fd" stroke-width=".6"/>`;
    for (let gy = y + 20; gy < y + h; gy += 20) grid += `<line x1="${x}" y1="${gy}" x2="${x + w}" y2="${gy}" stroke="#93c5fd" stroke-width=".6"/>`;
    return `<g class="${active ? 'c-pop' : ''}">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#1e40af" stroke="#1e293b" stroke-width="2.8"/>
      ${grid}
      <text x="${x + w / 2}" y="${y + 24}" text-anchor="middle" font-size="14" font-weight="900" fill="#fef08a">📐 ${esc(title)}</text>
      ${lines.map((l, i) => `<text x="${x + 14}" y="${y + 48 + i * 21}" font-size="12.5" font-weight="700" fill="#fff" font-family="DejaVu Sans Mono, monospace">${esc(l)}</text>`).join('')}
    </g>`;
  }
  function plate(x, y, text) {
    return `<rect x="${x - 50}" y="${y}" width="100" height="20" rx="4" fill="#fefce8" stroke="#1e293b" stroke-width="2"/>
      <text x="${x}" y="${y + 14.5}" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0f172a" font-family="DejaVu Sans Mono, monospace">${esc(text)}</text>`;
  }
  // A car object: name tag above, the car, plate below.
  function carObj(x, y, name, colour, plateText, active) {
    const fill = COLOURS[colour] || colour || COLOURS.Grey;
    return `<g>
      <rect x="${x - 52}" y="${y - 40}" width="104" height="20" rx="8" fill="#fff" stroke="#1e293b" stroke-width="2"/>
      <text x="${x}" y="${y - 25.5}" text-anchor="middle" font-size="11" font-weight="900" fill="#0f172a">${esc(name)}</text>
      ${LabKit.C.car(x, y, colour || 'null', fill, active)}
      ${plate(x, y + 58, plateText)}
    </g>`;
  }
  function bike(x, y, label, active) {
    return `<g class="${active ? 'c-bob' : ''}">
      <circle cx="${x - 30}" cy="${y + 30}" r="16" fill="none" stroke="#1e293b" stroke-width="4"/>
      <circle cx="${x + 30}" cy="${y + 30}" r="16" fill="none" stroke="#1e293b" stroke-width="4"/>
      <path d="M ${x - 30} ${y + 30} L ${x - 8} ${y} L ${x + 18} ${y} L ${x + 30} ${y + 30} M ${x - 8} ${y} L ${x + 4} ${y + 30} L ${x - 30} ${y + 30}" fill="none" stroke="#f59e0b" stroke-width="5" stroke-linejoin="round"/>
      <path d="M ${x + 18} ${y} L ${x + 22} ${y - 14} L ${x + 34} ${y - 16}" fill="none" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
      <rect x="${x - 18}" y="${y - 8}" width="22" height="7" rx="3" fill="#1e293b"/>
      <rect x="${x - 48}" y="${y + 54}" width="96" height="22" rx="8" fill="#fff" stroke="#1e293b" stroke-width="2"/>
      <text x="${x}" y="${y + 69}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">${esc(label)}</text>
    </g>`;
  }
  function speech(x, y, text, w = 120, bg = '#fff') {
    return `<g class="c-pop">
      <rect x="${x}" y="${y}" width="${w}" height="32" rx="12" fill="${bg}" stroke="#1e293b" stroke-width="2.2"/>
      <path d="M ${x + 18} ${y + 32} L ${x + 12} ${y + 44} L ${x + 30} ${y + 32}" fill="${bg}" stroke="#1e293b" stroke-width="2.2"/>
      <text x="${x + w / 2}" y="${y + 21}" text-anchor="middle" font-size="13" font-weight="900" fill="#0f172a">${esc(text)}</text>
    </g>`;
  }
  function keyTag(x, y, name, broken) {
    return `<g class="c-pop">
      <rect x="${x}" y="${y}" width="120" height="36" rx="10" fill="${broken ? '#fee2e2' : '#fef3c7'}" stroke="${broken ? '#dc2626' : '#d97706'}" stroke-width="2.6"/>
      <text x="${x + 22}" y="${y + 24}" text-anchor="middle" font-size="18">🔑</text>
      <text x="${x + 72}" y="${y + 23}" text-anchor="middle" font-size="12.5" font-weight="900" fill="#0f172a" font-family="DejaVu Sans Mono, monospace">${esc(name)}</text>
    </g>`;
  }
  const label = (x, y, t, size = 13, color = '#1e293b') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="900" fill="${color}">${esc(t)}</text>`;
  const down = (svg, dy) => `<g transform="translate(0,${dy})">${svg}</g>`;
  const plateOf = v => String(v.plate || 'MH12-AB-1111').slice(0, 13).toUpperCase();
  const colOf = v => v.col || 'Red';
  const other = c => (c === 'Blue' ? 'Green' : 'Blue');

  B.register([
    // ---------------- 15.1 class vs object ----------------
    B.scenes({
      slug: '15-1-why-classes', month: M, title: '15.1 Why we need classes and objects',
      short: '15.1 Class vs object (Car)',
      subtitle: 'Class = the TYPE (the word "Car", a design on paper). Object = a real car you can drive, with its own colour and number plate.',
      inputs: [colourInput, plateInput],
      make: (v, C) => {
        const col = colOf(v), pl = plateOf(v), col2 = other(col);
        const bp = a => blueprint(30, 70, 250, 'class Car', ['String colour;', 'String number;', 'void drive()'], a);
        return {
          lines: ['class Car {                       // the TYPE = design', '    String colour;                // every car HAS a colour', '    String number;                // every car HAS a number', '    void drive() { System.out.println(number + " is driving"); }', '}', `Car myCar = new Car();            // a REAL car (object)`, `myCar.colour = "${col}"; myCar.number = "${pl}";`, 'Car friendCar = new Car();', `friendCar.colour = "${col2}"; friendCar.number = "KA01-XY-2222";`, 'myCar.drive();                    // only MY car moves'],
          steps: [
            { ln: 1, ok: [1, 2, 3, 4, 5], bubble: 'class Car = a design on paper. You cannot drive paper!', body: bp(true) + label(520, 150, 'No real car yet…', 15, '#64748b') + label(520, 175, '(a class alone does nothing)', 12, '#64748b'), text: 'A <b>class</b> is a <b>type</b> or design. <code>Car</code> says: every car will HAVE a colour and a number, and CAN <code>drive()</code>. But it is only paper.' },
            { ln: 6, ok: [6, 7], bubble: 'new Car() = the factory builds ONE real car (object)', body: bp(false) + C.arrow(290, 150, 400, 150, 'new Car()', true) + carObj(560, 140, 'myCar', col, pl, true), text: `<code>new Car()</code> builds a real <b>object</b>. We paint it <b>${esc(col)}</b> and fit plate <b>${esc(pl)}</b>. Now you have a car you can drive!` },
            { ln: 8, ok: [8, 9], bubble: 'Same class → many objects, each with its OWN colour & number', body: bp(false) + down(C.arrow(290, 110, 380, 110, '', true) + C.arrow(290, 150, 380, 232, '', true) + carObj(490, 95, 'myCar', col, pl) + carObj(490, 232, 'friendCar', col2, 'KA01-XY-2222', true) + label(660, 170, '1 design', 13) + label(660, 190, '2 cars', 13), 25), h: 345, text: 'One class, two objects. Painting your car does <b>not</b> paint your friend\'s car. Each object keeps its own values.' },
            { ln: 10, ok: [10], con: [`<span class="p">${esc(pl)} is driving</span>`], bubble: 'myCar.drive() → only THAT object acts', body: bp(false) + down(`<g class="c-drive">${carObj(600, 95, 'myCar', col, pl, true)}</g>` + C.arrow(440, 112, 535, 112, 'drive()', true, '#2563eb') + carObj(490, 232, 'friendCar', col2, 'KA01-XY-2222'), 25) + speech(630, 22, 'Vroom! 💨', 110), h: 345, text: 'The dot <code>myCar.drive()</code> means "THIS car, drive". Only your car moves; your friend\'s car stays parked.' },
            { ln: 1, bubble: 'Class = the TYPE (Car, TestCase) · Object = the real thing (myCar, tc1)', body: blueprint(30, 80, 250, 'class TestCase', ['String id;', 'String status;', 'void execute()'], true) + C.arrow(290, 125, 390, 110, '', true) + C.arrow(290, 175, 390, 205, '', true) + C.box(400, 75, 300, 75, 'tc1 (object)', 'TC-01 Valid login → PASS', '#dcfce7', '#16a34a', true) + C.box(400, 175, 300, 75, 'tc2 (object)', 'TC-02 Wrong password → FAIL', '#fee2e2', '#dc2626', true), text: 'Testers use the same idea every day: <code>TestCase</code> is the type, each real test case is an object. Later, <code>LoginPage</code> is a class and <code>new LoginPage(driver)</code> is an object.' }
          ]
        };
      }
    }),

    // ---------------- 15.2 first class: fields + dot ----------------
    B.scenes({
      slug: '15-2-first-class', month: M, title: '15.2 Your first class and objects',
      short: '15.2 Build & paint a car object',
      subtitle: 'Create a car object, fill its fields with the dot (.) and call its method — one line at a time.',
      inputs: [colourInput, plateInput],
      make: (v, C) => {
        const col = colOf(v), pl = plateOf(v);
        return {
          lines: ['Car myCar = new Car();      // 1. build an empty car', `myCar.colour = "${col}";     // 2. paint it`, `myCar.number = "${pl}"; // 3. fit the plate`, 'myCar.drive();              // 4. use it'],
          steps: [
            { ln: 1, bubble: 'new Car() → a brand-new car with EMPTY fields', body: carObj(380, 120, 'myCar', null, '— null —', true) + label(380, 240, 'colour = null   number = null', 13, '#64748b'), text: 'A fresh object has empty fields: text fields start as <code>null</code> (nothing yet).' },
            { ln: 2, ok: [2], bubble: `myCar.colour = "${col}" → paint THIS car`, body: carObj(380, 120, 'myCar', col, '— null —', true) + speech(610, 60, '🎨 painted!', 120) + label(380, 240, `colour = "${col}"   number = null`, 13, '#16a34a'), text: 'The <b>dot</b> means "inside this object". <code>myCar.colour</code> = the colour of <b>my</b> car.' },
            { ln: 3, ok: [2, 3], bubble: 'myCar.number = … → fit the number plate', body: carObj(380, 120, 'myCar', col, pl, true) + label(380, 240, `colour = "${col}"   number = "${pl}"`, 13, '#16a34a'), text: 'Now both fields have values. The object is ready.' },
            { ln: 4, ok: [1, 2, 3, 4], con: [`<span class="p">${esc(pl)} is driving</span>`], bubble: 'myCar.drive() → the method uses THIS car\'s own number', body: carObj(470, 120, 'myCar', col, pl, true) + C.arrow(250, 150, 395, 150, 'drive()', true, '#2563eb') + speech(600, 62, 'Vroom! 💨', 110), text: `<code>drive()</code> prints <code>number + " is driving"</code>, so it prints <b>${esc(pl)} is driving</b>.` }
          ]
        };
      }
    }),

    // ---------------- 15.3 stack vs heap: car keys ----------------
    B.scenes({
      slug: '15-3-stack-vs-heap', month: M, title: '15.3 What `new` actually does in memory (Stack vs Heap)',
      short: '15.3 Car keys (Stack) & cars (Heap)',
      subtitle: 'The variable is a KEY in your pocket (Stack). The object is the CAR in the parking lot (Heap). Two keys can open the same car!',
      inputs: [colourInput],
      make: (v, C) => {
        const col = colOf(v);
        const lots = label(160, 32, 'STACK = your pocket (keys)', 13) + label(540, 32, 'HEAP = parking lot (cars)', 13) + `<line x1="330" y1="20" x2="330" y2="300" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 6"/>`;
        return {
          lines: ['Car myCar = new Car();', `myCar.colour = "${col}";`, 'Car copy = myCar;         // copies the KEY, not the car!', 'copy.colour = "Black";    // repaint using the 2nd key', 'System.out.println(myCar.colour);  // Black!', 'Car ghost = null;         // a key for no car', 'ghost.drive();            // 💥 NullPointerException'],
          steps: [
            { ln: 1, ok: [1, 2], bubble: 'new Car() parks a car in the Heap; myCar is the key', body: down(lots + keyTag(90, 110, 'myCar') + C.arrow(215, 128, 455, 128, 'opens', true) + carObj(540, 120, 'car #1', col, 'MH12-AB-1111', true), 50), h: 350, text: '<code>myCar</code> does not hold the car. It holds a <b>key</b> (memory address) that opens the car.' },
            { ln: 3, ok: [3], bubble: 'Car copy = myCar → a SECOND key for the SAME car', body: down(lots + keyTag(90, 90, 'myCar') + keyTag(90, 170, 'copy') + C.arrow(215, 108, 455, 128, '', true) + C.arrow(215, 188, 455, 150, 'same car!', true, '#dc2626') + carObj(540, 120, 'car #1', col, 'MH12-AB-1111'), 50), h: 350, text: 'Copying a variable copies the <b>key</b>. There is still only <b>one</b> car.' },
            { ln: 4, ok: [4, 5], con: ['<span class="e">Black</span>'], bubble: 'Repaint with "copy" → myCar is ALSO black!', body: down(lots + keyTag(90, 90, 'myCar') + keyTag(90, 170, 'copy') + C.arrow(215, 108, 455, 128, '', false) + C.arrow(215, 188, 455, 150, 'repaint', true, '#dc2626') + carObj(540, 120, 'car #1', 'Black', 'MH12-AB-1111', true) + speech(600, 40, '🎨 now Black', 130), 50), h: 350, text: 'Both keys open the same car, so <code>myCar.colour</code> is now <b>Black</b> too. A classic interview trap!' },
            { ln: 7, err: [7], con: ['<span class="e">Exception: NullPointerException</span>'], bubble: 'A key for NO car → drive() crashes (NullPointerException)', body: down(lots + keyTag(90, 130, 'ghost', true) + C.arrow(215, 148, 440, 148, 'points to…', true, '#dc2626') + label(540, 145, '🅿️ empty spot', 22, '#dc2626') + label(540, 180, 'null = no car', 14, '#dc2626'), 50), h: 350, text: '<code>null</code> means the key opens nothing. Calling a method on it crashes with <code>NullPointerException</code>.' }
          ]
        };
      }
    }),

    // ---------------- 15.5 constructors ----------------
    B.scenes({
      slug: '15-5-constructors-this', month: M, title: '15.5 Constructors and the `this` keyword',
      short: '15.5 Constructor = car factory',
      subtitle: 'A constructor is the factory step that paints the car and fits the plate WHILE the car is being made, so you never get a half-ready car.',
      inputs: [colourInput, plateInput],
      make: (v, C) => {
        const col = colOf(v), pl = plateOf(v);
        const factory = a => `<g class="${a ? 'c-pop' : ''}"><rect x="250" y="95" width="200" height="120" rx="14" fill="#ede9fe" stroke="#7c3aed" stroke-width="3"/>
          <rect x="250" y="95" width="200" height="26" rx="12" fill="#7c3aed"/>${label(350, 113, '🏭 Car(colour, number)', 12.5, '#fff')}
          ${label(350, 152, 'this.colour = colour;', 12, '#4c1d95')}${label(350, 176, 'this.number = number;', 12, '#4c1d95')}</g>`;
        return {
          lines: ['class Car {', '    String colour, number;', '    Car(String colour, String number) {   // constructor: same name, no return type', '        this.colour = colour;   // this.colour = the car\'s own field', '        this.number = number;', '    }', '}', `Car myCar = new Car("${col}", "${pl}");   // ready in ONE line`],
          steps: [
            { ln: 8, bubble: 'Without a constructor you may forget to paint the car', body: carObj(160, 120, 'myCar', null, '— null —') + label(160, 260, 'forgot colour & number 😟', 13, '#dc2626') + C.arrow(290, 150, 420, 150, 'better', true) + label(570, 150, 'Let the factory do it', 15, '#7c3aed'), text: 'With only <code>new Car()</code>, someone can forget <code>myCar.colour = …</code>. Then the car has <code>null</code> colour.' },
            { ln: 3, ok: [3, 4, 5, 6], bubble: 'Constructor = the factory step that runs on new', body: label(110, 140, `"${col}"`, 14, '#0f172a') + label(110, 165, `"${pl}"`, 13, '#0f172a') + C.arrow(170, 155, 245, 155, 'inputs', true) + factory(true), text: 'A <b>constructor</b> has the same name as the class and no return type. It runs automatically when you write <code>new</code>.' },
            { ln: 8, ok: [8], bubble: 'new Car("Red", "MH12…") → a car comes out READY', body: factory(false) + C.arrow(455, 155, 525, 155, 'out', true) + carObj(625, 140, 'myCar', col, pl, true), text: `One line gives a finished car: colour <b>${esc(col)}</b>, plate <b>${esc(pl)}</b>.` },
            { ln: 4, ok: [4], bubble: 'this.colour = colour → put the paint INTO this car', body: C.box(60, 110, 230, 85, 'colour (parameter)', `"${col}" paint tin`, '#fef3c7', '#d97706') + C.arrow(300, 152, 430, 152, 'this.colour =', true) + C.box(440, 110, 260, 85, 'this.colour (field)', 'the car\'s own colour', '#dcfce7', '#16a34a', true), text: '<code>this</code> means "the car being built right now". Without <code>this.</code>, <code>colour = colour</code> just copies the tin onto itself and the car stays <code>null</code>.' }
          ]
        };
      }
    }),

    // ---------------- 16.1 static vs instance ----------------
    B.scenes({
      slug: '16-1-static-vs-instance', month: M, title: '16.1 Instance members vs `static` members',
      short: '16.1 static = one rule for ALL cars',
      subtitle: 'Each car has its OWN colour (instance). "wheels = 4" and "cars made" are ONE shared value on the class (static).',
      make: (v, C) => {
        const board = n => `<g class="c-pop"><rect x="250" y="12" width="260" height="58" rx="10" fill="#1e293b"/>
          ${label(380, 34, 'class Car  (static, shared)', 12.5, '#fef08a')}${label(380, 58, `wheels = 4   ·   carsMade = ${n}`, 14, '#fff')}</g>`;
        return {
          lines: ['class Car {', '    static int wheels = 4;     // ONE copy for all cars', '    static int carsMade = 0;   // ONE shared counter', '    String colour;             // each car has its own', '    Car(String c) { colour = c; carsMade++; }', '}', 'new Car("Red"); new Car("Blue"); new Car("Green");', 'System.out.println(Car.carsMade);  // 3'],
          steps: [
            { ln: 2, ok: [2, 3], bubble: 'static lives on the CLASS — no car needed yet', body: down(board(0) + label(380, 170, 'No cars built yet, but Car.wheels is already 4', 14, '#64748b'), 60), h: 345, text: '<code>static</code> belongs to the class itself. You can read <code>Car.wheels</code> even with zero cars.' },
            { ln: 7, bubble: 'Build car 1 → its own colour, shared counter becomes 1', body: down(board(1) + carObj(140, 150, 'car1', 'Red', 'colour: Red', true), 60), h: 345, text: 'Each new car gets its own <code>colour</code>. The constructor adds 1 to the shared <code>carsMade</code>.' },
            { ln: 7, bubble: 'Car 2 and car 3 → still ONE shared counter', body: down(board(3) + carObj(140, 150, 'car1', 'Red', 'colour: Red') + carObj(380, 150, 'car2', 'Blue', 'colour: Blue') + carObj(620, 150, 'car3', 'Green', 'colour: Green', true), 60), h: 345, text: 'Three cars, three colours, but only <b>one</b> <code>carsMade</code> value: 3.' },
            { ln: 8, ok: [8], con: ['<span class="p">3</span>'], bubble: 'A static method cannot read colour: WHICH car\'s colour?', body: down(board(3) + C.box(150, 130, 460, 90, 'static void info()', 'colour → ❌ which car? · carsMade → ✅', '#fee2e2', '#dc2626', true), 60), h: 345, text: 'A <code>static</code> method has no car of its own, so it cannot use <code>colour</code>. In Selenium, never make <code>WebDriver driver</code> static for parallel tests — all tests would share one browser!' }
          ]
        };
      }
    }),

    // ---------------- 17.1 encapsulation ----------------
    B.scenes({
      slug: '17-1-encapsulation', month: M, title: '17.1 Why hiding fields matters (Encapsulation)',
      short: '17.1 Encapsulation = pedals, not wires',
      subtitle: 'You control a car with pedals. You cannot touch the engine wires. private fields + checked set methods protect the object.',
      inputs: [{ id: 'sp', label: 'Try speed', type: 'number', val: '80', w: '80px' }],
      make: (v, C) => {
        const sp = parseInt(v.sp, 10);
        const okSp = !isNaN(sp) && sp >= 0 && sp <= 180;
        const meter = (val, good) => C.box(470, 105, 240, 95, 'Speedometer', `${val} km/h`, good ? '#dcfce7' : '#fee2e2', good ? '#16a34a' : '#dc2626', true);
        return {
          lines: ['class Car {', '    private int speed;                 // hidden: no direct access', '    public void setSpeed(int s) {', '        if (s >= 0 && s <= 180) speed = s;', '        else System.out.println("Invalid speed: " + s);', '    }', '    public int getSpeed() { return speed; }', '}', 'myCar.speed = -50;      // ❌ compile error: speed is private', `myCar.setSpeed(${isNaN(sp) ? 0 : sp});`],
          steps: [
            { ln: 9, err: [9], bubble: 'myCar.speed = -50 → blocked! speed is private', body: C.car(170, 140, 'myCar', '#ef4444') + C.arrow(250, 160, 380, 160, 'speed = -50', true, '#dc2626') + C.shield(450, 155, 'private 🔒', false), text: '<code>private</code> means only the Car class itself can touch <code>speed</code>. Outside code cannot set nonsense like -50.' },
            { ln: 3, ok: [3, 4], bubble: 'Use the pedal: setSpeed() checks the value first', body: C.car(170, 140, 'myCar', '#ef4444') + C.arrow(250, 160, 380, 160, 'setSpeed(80)', true, '#16a34a') + meter(80, true), text: 'The public method is the <b>pedal</b>. It allows only 0 to 180.' },
            { ln: 10, ok: okSp ? [10] : [], err: okSp ? [] : [10], con: [okSp ? `<span class="p">speed = ${sp}</span>` : `<span class="e">Invalid speed: ${esc(String(v.sp))}</span>`], bubble: okSp ? `setSpeed(${sp}) accepted ✓` : `setSpeed(${esc(String(v.sp))}) rejected — speed stays safe`, body: C.car(170, 140, 'myCar', '#ef4444', okSp) + C.arrow(250, 160, 380, 160, `setSpeed(${isNaN(sp) ? '?' : sp})`, true, okSp ? '#16a34a' : '#dc2626') + meter(okSp ? sp : 80, okSp), text: 'Try your own speed in the box above (for example 300 or -10) and press Replay. Bad values are refused.' },
            { ln: 2, bubble: 'Testing: a Page class hides locators, tests use methods', body: C.box(70, 105, 280, 95, 'LoginPage', 'private By user, pass, btn 🔒', '#fef3c7', '#d97706') + C.arrow(360, 152, 440, 152, 'public', true) + C.box(450, 105, 250, 95, 'loginAs(u, p)', 'the "pedal" tests use', '#dcfce7', '#16a34a', true), text: 'In Selenium, locators are <code>private</code> in the page class. Tests only call <code>loginAs()</code>. If a locator changes, you fix one place.' }
          ]
        };
      }
    }),

    // ---------------- 18.1 inheritance ----------------
    B.scenes({
      slug: '18-1-inheritance', month: M, title: '18.1 What inheritance is (IS-A relationship)',
      short: '18.1 Inheritance: Car IS-A Vehicle',
      subtitle: 'Car and Bike are both Vehicles. Write start() once in Vehicle; Car and Bike get it for free with extends.',
      make: (v, C) => {
        const parent = a => C.box(260, 20, 240, 80, 'class Vehicle (parent)', 'start() · fuel', '#ede9fe', '#7c3aed', a);
        return {
          lines: ['class Vehicle { void start() { System.out.println("Engine on"); } }', 'class Car  extends Vehicle { void openBoot() { … } }', 'class Bike extends Vehicle { void kickStand() { … } }', 'Car myCar = new Car();', 'myCar.start();     // inherited from Vehicle!', 'myCar.openBoot();  // Car\'s own extra'],
          steps: [
            { ln: 1, ok: [1], bubble: 'Write common things ONCE in the parent', body: down(parent(true), 55), h: 340, text: 'Every vehicle can <code>start()</code> and has <code>fuel</code>. Put that in one parent class.' },
            { ln: 2, ok: [2, 3], bubble: 'Car extends Vehicle, Bike extends Vehicle', body: down(parent(false) + C.arrow(300, 180, 330, 105, 'extends', true) + C.arrow(460, 180, 430, 105, 'extends', true) + C.car(230, 200, 'Car + openBoot()', '#3b82f6', true) + bike(540, 200, 'Bike + kickStand()', true), 55), h: 340, text: 'Children get everything from the parent and add their own extras. A Car <b>IS-A</b> Vehicle.' },
            { ln: 5, ok: [4, 5, 6], con: ['<span class="p">Engine on</span>', '<span class="i">Boot opened</span>'], bubble: 'myCar.start() works — Car never wrote it!', body: down(parent(false) + C.arrow(250, 185, 330, 108, 'inherited', true, '#16a34a') + C.car(200, 200, 'myCar', '#3b82f6', true) + speech(275, 190, 'Engine on 🔑', 130) + C.box(470, 170, 230, 75, 'Car\'s own extra', 'openBoot() ✓', '#dbeafe', '#2563eb'), 55), h: 340, text: 'Inherited methods are reused, not copied. Change <code>start()</code> once and every vehicle gets the change.' },
            { ln: 1, bubble: 'Testing: LoginPage extends BasePage', body: down(C.box(260, 30, 240, 80, 'BasePage (parent)', 'click() · type() · waits', '#ede9fe', '#7c3aed') + C.arrow(380, 190, 380, 115, 'extends', true) + C.box(260, 195, 240, 80, 'LoginPage (child)', 'loginAs()', '#dcfce7', '#16a34a', true), 55), h: 340, text: 'In frameworks, common helpers live in <code>BasePage</code>, and every page <code>extends</code> it.' }
          ]
        };
      }
    }),

    // ---------------- 19.2 overriding ----------------
    B.scenes({
      slug: '19-2-overriding-dispatch', month: M, title: '19.2 Method overriding and dynamic dispatch',
      short: '19.2 One horn() button, different sounds',
      subtitle: 'Vehicle v can hold a Car, a Bike or a Truck. Press v.horn() and the REAL vehicle decides the sound.',
      make: (v, C) => {
        const rem = t => C.box(40, 115, 200, 80, 'Vehicle v', t, '#ede9fe', '#7c3aed', true);
        return {
          lines: ['class Vehicle { void horn() { System.out.println("..."); } }', 'class Car   extends Vehicle { @Override void horn() { System.out.println("Beep beep!"); } }', 'class Bike  extends Vehicle { @Override void horn() { System.out.println("Tring tring!"); } }', 'class Truck extends Vehicle { @Override void horn() { System.out.println("Paaam!"); } }', 'Vehicle v = new Car();   v.horn();', 'v = new Bike();          v.horn();', 'v = new Truck();         v.horn();'],
          steps: [
            { ln: 5, ok: [2, 5], con: ['<span class="p">Beep beep!</span>'], bubble: 'v holds a Car → horn() says "Beep beep!"', body: rem('= new Car()') + C.arrow(250, 155, 380, 155, 'horn()', true) + C.car(500, 140, 'Car', '#3b82f6', true) + speech(585, 72, 'Beep beep! 📢', 130), text: 'The variable type is <code>Vehicle</code>, but the real object is a <b>Car</b>, so Car\'s <code>horn()</code> runs.' },
            { ln: 6, ok: [3, 6], con: ['<span class="p">Beep beep!</span>', '<span class="p">Tring tring!</span>'], bubble: 'Same line v.horn(), now a Bike → "Tring tring!"', body: rem('= new Bike()') + C.arrow(250, 155, 380, 155, 'horn()', true) + bike(500, 130, 'Bike', true) + speech(585, 64, 'Tring tring! 🔔', 140), text: 'We changed only the object. The calling code <code>v.horn()</code> stayed the same.' },
            { ln: 7, ok: [4, 7], con: ['<span class="p">Beep beep!</span>', '<span class="p">Tring tring!</span>', '<span class="p">Paaam!</span>'], bubble: 'A Truck → "Paaam!" Decided at RUN time', body: rem('= new Truck()') + C.arrow(250, 155, 380, 155, 'horn()', true) + C.car(500, 140, 'Truck', '#a16207', true) + speech(585, 72, 'Paaam! 🚛', 120), text: 'Java looks at the real object while the program runs. That is <b>runtime polymorphism</b>.' },
            { ln: 5, bubble: 'Selenium: WebDriver driver = new ChromeDriver();', body: C.box(40, 115, 220, 80, 'WebDriver driver', '= new ChromeDriver()', '#ede9fe', '#7c3aed', true) + C.arrow(270, 155, 390, 155, 'get(url)', true) + C.box(400, 85, 300, 140, 'Same test code', 'Chrome · Firefox · Edge', '#dcfce7', '#16a34a', true), text: 'This is why we write <code>WebDriver driver = new ChromeDriver();</code>: swap the browser in one line, keep all test code.' }
          ]
        };
      }
    }),

    // ---------------- 20.1 abstraction ----------------
    B.scenes({
      slug: '20-1-what-abstraction', month: M, title: '20.1 What abstraction means',
      short: '20.1 Abstraction = press the pedal',
      subtitle: 'You drive by pressing the accelerator. You do not need to know how the engine works inside. Code hides details the same way.',
      make: (v, C) => ({
        lines: ['driver.get("https://www.saucedemo.com");   // you say WHAT', '// HOW (hidden): open socket, send HTTP, talk to Chrome …'],
        steps: [
          { ln: 1, bubble: 'Driver presses the accelerator → car moves', body: C.person(110, 130, 'You (driver)', '#16a34a', 'happy', true) + C.arrow(160, 160, 320, 160, 'press pedal', true) + C.car(450, 145, 'Car moves', '#ef4444', true) + speech(600, 72, 'Vroom! 💨', 110), text: 'You use a simple control: the pedal. That is all you need to know to drive.' },
          { ln: 2, bubble: 'Under the bonnet: hidden details you never touch', body: C.person(110, 130, 'You (driver)', '#16a34a') + C.box(300, 80, 400, 160, 'Hidden under the bonnet 🔧', 'fuel pump · pistons · spark plugs', '#f1f5f9', '#475569', true), text: 'The complex engine is hidden. That hiding is <b>abstraction</b>: show <b>what</b>, hide <b>how</b>.' },
          { ln: 1, ok: [1], bubble: 'Selenium: driver.get(url) is the pedal', body: C.person(110, 130, 'Your test', '#2563eb', 'happy', true) + C.arrow(160, 160, 300, 160, 'driver.get()', true) + C.box(310, 95, 390, 130, 'Hidden inside WebDriver', 'HTTP · JSON · ChromeDriver · browser', '#f1f5f9', '#475569', true), text: 'In Selenium you call <code>driver.get(url)</code>. WebDriver hides all the network work. Java gives you two tools for this: <code>abstract</code> classes and <code>interface</code>s.' }
        ]
      })
    })
  ]);
})();
