// Month 1 · Week 3 OOP — part 2. Each lesson uses the real-life example that suits it best
// (car only where the idea really exists in a car; otherwise home, office, TV remote,
// admission form, family, UPI counter or smartphone). Matches ANALOGY-AUDIT.md and the book text.
(function () {
  const B = CartoonBuilder;
  const M = 'Month 1 · Week 3';
  const esc = LabKit.esc;
  const C = LabKit.C;

  // ---- shared sprites ----
  // A picture card: big emoji, bold title, small subtitle.
  function card(x, y, w, h, emoji, title, sub, fill, stroke, active) {
    fill = fill || '#fff'; stroke = stroke || '#1e293b';
    return `<g class="${active ? 'c-pop' : ''}">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${fill}" stroke="${stroke}" stroke-width="2.8"/>
      <text x="${x + w / 2}" y="${y + Math.min(52, h * 0.42)}" text-anchor="middle" font-size="${Math.min(40, h * 0.33)}">${emoji}</text>
      <text x="${x + w / 2}" y="${y + h - (sub ? 30 : 14)}" text-anchor="middle" font-size="13" font-weight="900" fill="#0f172a">${esc(title)}</text>
      ${sub ? `<text x="${x + w / 2}" y="${y + h - 12}" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">${esc(sub)}</text>` : ''}
    </g>`;
  }
  function speech(x, y, text, w = 130, bg = '#fff') {
    return `<g class="c-pop">
      <rect x="${x}" y="${y}" width="${w}" height="32" rx="12" fill="${bg}" stroke="#1e293b" stroke-width="2.2"/>
      <path d="M ${x + 18} ${y + 32} L ${x + 12} ${y + 44} L ${x + 30} ${y + 32}" fill="${bg}" stroke="#1e293b" stroke-width="2.2"/>
      <text x="${x + w / 2}" y="${y + 21}" text-anchor="middle" font-size="12.5" font-weight="900" fill="#0f172a">${esc(text)}</text>
    </g>`;
  }
  const label = (x, y, t, size = 13, color = '#1e293b') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="900" fill="${color}">${esc(t)}</text>`;
  const cross = (x, y) => `<g class="c-pop"><circle cx="${x}" cy="${y}" r="18" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/><path d="M ${x - 8} ${y - 8} L ${x + 8} ${y + 8} M ${x + 8} ${y - 8} L ${x - 8} ${y + 8}" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/></g>`;
  const tick = (x, y) => `<g class="c-pop"><circle cx="${x}" cy="${y}" r="18" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/><path d="M ${x - 9} ${y} L ${x - 2} ${y + 7} L ${x + 10} ${y - 7}" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/></g>`;
  const scene = (o) => Object.assign({ h: 320 }, o);

  B.register([
    // ---------- 15.4 default values (car) ----------
    B.scenes({
      slug: '15-4-default-values', month: M, title: '15.4 Default values of fields', short: '15.4 New car = empty values',
      subtitle: 'A car straight from the factory has no colour, an empty tank and the engine off. New objects start with default values the same way.',
      make: () => ({
        lines: ['Car newCar = new Car();', 'newCar.colour  // null   (not painted)', 'newCar.fuel    // 0      (empty tank)', 'newCar.price   // 0.0', 'newCar.isOn    // false  (engine off)'],
        steps: [
          scene({ ln: 1, bubble: 'new Car() → a factory-fresh car with EMPTY values', body: C.car(170, 160, 'null', '#94a3b8', true) + C.arrow(250, 180, 330, 180, 'look inside', true) + C.box(340, 95, 380, 170, 'Fields of newCar', '', '#f8fafc', '#475569'), text: 'We built a car but set nothing. What is inside its fields?' }),
          scene({ ln: 2, ok: [2, 3, 4, 5], bubble: 'Objects → null · numbers → 0 · boolean → false', body: C.car(170, 160, 'null', '#94a3b8') + card(345, 95, 175, 80, '🎨', 'colour = null', 'String', '#fef3c7', '#d97706', true) + card(535, 95, 175, 80, '⛽', 'fuel = 0', 'int', '#dbeafe', '#2563eb', true) + card(345, 185, 175, 80, '💰', 'price = 0.0', 'double', '#dbeafe', '#2563eb', true) + card(535, 185, 175, 80, '🔑', 'isOn = false', 'boolean', '#fee2e2', '#dc2626', true), text: 'Java fills fields automatically: <code>null</code> for objects, <code>0</code> / <code>0.0</code> for numbers, <code>false</code> for boolean.' }),
          scene({ ln: 1, err: [1], con: ['<span class="e">NullPointerException</span>'], bubble: 'Testing: a WebDriver field you never created is null → crash', body: card(60, 100, 230, 150, '🧭', 'WebDriver driver;', 'never created → null', '#fee2e2', '#dc2626', true) + C.arrow(300, 175, 420, 175, 'driver.get()', true, '#dc2626') + label(560, 170, '💥 NullPointerException', 16, '#dc2626') + label(560, 196, 'Fix: driver = new ChromeDriver();', 12, '#16a34a'), text: 'When you see <code>NullPointerException</code>, ask: "Did I ever put a real object in this field?"' })
        ]
      })
    }),

    // ---------- 16.2 static block (car factory power) ----------
    B.scenes({
      slug: '16-2-static-blocks', month: M, title: '16.2 static blocks and static imports', short: '16.2 Factory power ON once',
      subtitle: 'A static block is the factory power switch: it runs ONCE when the class loads, before any car is built.',
      make: () => ({
        lines: ['static {                                  // runs ONCE', '    System.out.println("Factory power ON");', '}', 'CarFactory() { System.out.println("Building a car"); }', 'new CarFactory();', 'new CarFactory();'],
        steps: [
          scene({ ln: 1, ok: [1, 2, 3], con: ['<span class="p">Factory power ON</span>'], bubble: 'Class loads → static block runs ONCE: power ON', body: card(60, 95, 220, 170, '🏭', 'CarFactory', 'class is loading…', '#ede9fe', '#7c3aed') + C.arrow(290, 180, 400, 180, 'static { }', true) + card(410, 110, 260, 140, '💡', 'Factory power ON', 'printed one time', '#fef9c3', '#d97706', true), text: 'Before any object is made, Java loads the class and runs the <code>static</code> block one time.' }),
          scene({ ln: 5, ok: [4, 5], con: ['<span class="p">Factory power ON</span>', 'Building a car'], bubble: 'Car 1 built — power is NOT switched on again', body: card(60, 95, 220, 170, '🏭', 'CarFactory', 'power already ON 💡', '#ede9fe', '#7c3aed') + C.arrow(290, 180, 400, 180, 'new', true) + C.car(520, 170, 'car 1', '#ef4444', true), text: 'The constructor runs for each car. The static block does not run again.' }),
          scene({ ln: 6, ok: [6], con: ['<span class="p">Factory power ON</span>', 'Building a car', 'Building a car'], bubble: 'Car 2 built — still only ONE "power ON" line', body: card(60, 95, 220, 170, '🏭', 'CarFactory', 'power already ON 💡', '#ede9fe', '#7c3aed') + C.car(430, 170, 'car 1', '#ef4444') + C.car(600, 170, 'car 2', '#3b82f6', true), text: 'Output: "Factory power ON" once, "Building a car" twice. Bonus: <code>import static</code> lets you write <code>max(3, 7)</code> instead of <code>Math.max(3, 7)</code>.' })
        ]
      })
    }),

    // ---------- 16.3 packages (office building) ----------
    B.scenes({
      slug: '16-3-packages-import', month: M, title: '16.3 Packages and import', short: '16.3 Packages = office floors',
      subtitle: 'An office keeps HR, IT and Accounts on different floors. Packages keep classes in different folders; import borrows a class from another floor.',
      make: () => {
        const building = (hl) => ['accounts', 'it', 'hr'].map((f, i) => {
          const names = { hr: ['👥', 'Floor 1 · hr', 'Employee · Payslip'], it: ['💻', 'Floor 2 · it', 'Laptop · HelpDesk'], accounts: ['💰', 'Floor 3 · accounts', 'Salary'] }[f];
          return card(60, 82 + i * 76, 300, 70, names[0], names[1], names[2], hl === f ? '#fef3c7' : '#f8fafc', hl === f ? '#d97706' : '#475569', hl === f);
        }).join('');
        return {
          lines: ['package com.myoffice.it;          // this file is on the IT floor', 'import com.myoffice.hr.Payslip;   // borrow Payslip from HR', 'public class HelpDesk {', '    Payslip slip = new Payslip();', '}'],
          steps: [
            scene({ ln: 1, ok: [1], bubble: 'Each floor = one package (a folder of classes)', body: building('it') + label(560, 160, 'HelpDesk.java lives', 14) + label(560, 182, 'on the IT floor', 14), text: 'The first line <code>package com.myoffice.it;</code> says which folder (floor) this class lives on.' }),
            scene({ ln: 2, ok: [1, 2], bubble: 'import = IT asks HR for "Payslip" BY NAME', body: building('hr') + C.arrow(370, 160, 430, 160, 'import', true, '#2563eb') + card(440, 110, 270, 120, '📄', 'Payslip', 'now usable in HelpDesk', '#dcfce7', '#16a34a', true), text: '<code>import com.myoffice.hr.Payslip;</code> brings one class from another floor. <code>String</code> and <code>Math</code> come free (package <code>java.lang</code>).' }),
            scene({ ln: 1, bubble: 'Test projects: pages · tests · utils floors', body: card(60, 95, 200, 160, '📄', 'pages', 'LoginPage, CartPage', '#dbeafe', '#2563eb', true) + card(280, 95, 200, 160, '🧪', 'tests', 'LoginTest, CartTest', '#dcfce7', '#16a34a', true) + card(500, 95, 200, 160, '🧰', 'utils', 'ConfigReader, WaitHelper', '#fef3c7', '#d97706', true), text: 'Your Selenium framework is organised the same way. Package names are always lowercase.' })
          ]
        };
      }
    }),

    // ---------- 16.4 access modifiers (home rooms) ----------
    B.scenes({
      slug: '16-4-access-modifiers', month: M, title: '16.4 Access modifiers: who can see what', short: '16.4 Access = rooms in a home',
      subtitle: 'Bedroom cupboard (only you), kitchen (family in the house), family album (children too), doorbell (anyone). Four doors, four Java modifiers.',
      make: () => {
        const rooms = (k) => [
          ['🔒', 'private', 'cupboard: only you', '#fee2e2', '#dc2626'],
          ['🍳', 'default', 'kitchen: same house', '#fef3c7', '#d97706'],
          ['📸', 'protected', 'album: + children', '#ede9fe', '#7c3aed'],
          ['🔔', 'public', 'doorbell: anyone', '#dcfce7', '#16a34a']
        ].map((r, i) => card(28 + i * 180, 100, 166, 150, r[0], r[1], r[2], i <= k ? r[3] : '#f8fafc', i <= k ? r[4] : '#cbd5e1', i === k)).join('');
        return {
          lines: ['private   String cupboardCode;   // only this class', '          String kitchenItems;   // default: same package', 'protected String familyAlbum;    // + subclasses', 'public    void ringBell()        // everyone'],
          steps: [0, 1, 2, 3].map(k => scene({
            ln: k + 1, ok: [k + 1],
            bubble: ['private = only the class itself (your locked cupboard)', 'default (no word) = same package (people in this house)', 'protected = same package + child classes (your children)', 'public = everyone, everywhere (the doorbell)'][k],
            body: rooms(k),
            text: ['Locators and secrets go here: <code>private By loginBtn</code>.', 'Write no modifier at all and only classes in the same package can use it.', 'Used for <code>driver</code> in <code>BasePage</code>, so child pages can use it.', 'Page action methods like <code>login()</code> and <code>@Test</code> methods are <code>public</code>.'][k]
          }))
        };
      }
    }),

    // ---------- 17.2 POM (TV remote) ----------
    B.scenes({
      slug: '17-2-encapsulation-pom', month: M, title: '17.2 How encapsulation powers the Page Object Model (POM)', short: '17.2 Page class = TV remote',
      subtitle: 'You press "Volume +" on a remote and never open the TV. A page class gives tests buttons (methods) and hides the locators inside.',
      make: () => ({
        lines: ['class LoginPage {', '    private String userBox = "#user-name";   // hidden "chip"', '    public void login(String u, String p) { … }   // the button', '}', 'loginPage.login("standard_user", "secret_sauce");'],
        steps: [
          scene({ ln: 3, bubble: 'Press the button, the TV does the inside work', body: card(60, 95, 180, 170, '🎛️', 'Remote', '"Volume +"', '#dbeafe', '#2563eb', true) + C.arrow(250, 180, 400, 180, 'press', true) + card(410, 95, 300, 170, '📺', 'TV', 'inside: hidden chip A7', '#f8fafc', '#475569'), text: 'You never touch the chip inside the TV. You only press buttons.' }),
          scene({ ln: 2, bubble: 'TV company swaps the chip → your button still works', body: card(60, 95, 180, 170, '🎛️', 'Remote', 'same "Volume +"', '#dbeafe', '#2563eb') + C.arrow(250, 180, 400, 180, 'press', true) + card(410, 95, 300, 170, '📺', 'TV', 'inside: NEW chip B9 🔧', '#fef3c7', '#d97706', true) + tick(560, 82), text: 'Inside changed, button unchanged. Nobody has to learn anything new.' }),
          scene({ ln: 5, ok: [1, 2, 3, 5], bubble: 'Tests press login(); locators stay hidden inside LoginPage', body: card(40, 95, 200, 170, '🧪', '50 test files', 'call login(…)', '#dcfce7', '#16a34a', true) + C.arrow(250, 180, 380, 180, 'login()', true) + card(390, 95, 330, 170, '📄', 'LoginPage', 'private "#user-name" → "#email"', '#fef3c7', '#d97706', true), text: 'If the developer renames <code>#user-name</code> to <code>#email</code>, you fix ONE line in <code>LoginPage</code>, and all 50 tests keep working.' })
        ]
      })
    }),

    // ---------- 17.3 final (chassis number) ----------
    B.scenes({
      slug: '17-3-final-keyword', month: M, title: '17.3 The final keyword', short: '17.3 final = chassis number',
      subtitle: 'You can repaint a car, but its chassis number, stamped at the factory, can never change. That is final.',
      make: () => ({
        lines: ['final String chassisNo;   // set once in the constructor', 'String colour;            // can change', 'c.colour = "Blue";        // OK', 'c.chassisNo = "CH-000";   // COMPILE ERROR'],
        steps: [
          scene({ ln: 1, ok: [1, 2], bubble: 'Built with chassis CH-778899, colour Red', body: C.car(200, 165, 'Red', '#ef4444', true) + card(400, 110, 300, 120, '🔩', 'chassisNo = CH-778899', 'final: stamped forever', '#f1f5f9', '#475569', true), text: 'A <code>final</code> field gets its value once (here, in the constructor).' }),
          scene({ ln: 3, ok: [3], bubble: 'Repaint to Blue → allowed', body: C.car(200, 165, 'Blue', '#3b82f6', true) + speech(250, 85, '🎨 repainted!', 130) + card(400, 110, 300, 120, '🔩', 'chassisNo = CH-778899', 'unchanged', '#f1f5f9', '#475569'), text: 'Normal fields can change any time.' }),
          scene({ ln: 4, err: [4], bubble: 'Change the chassis number → COMPILE ERROR', body: C.car(200, 165, 'Blue', '#3b82f6') + card(400, 110, 300, 120, '🔩', 'chassisNo = "CH-000"?', 'final: cannot change', '#fee2e2', '#dc2626', true) + cross(690, 110), text: '<code>final</code> also works on methods (cannot be overridden) and classes (cannot be extended), and for constants like <code>static final int TIMEOUT = 10;</code>.' })
        ]
      })
    }),

    // ---------- 17.4 POJO (admission form) ----------
    B.scenes({
      slug: '17-4-pojos', month: M, title: '17.4 POJOs (Plain Old Java Objects) for API & test data', short: '17.4 POJO = a filled form',
      subtitle: 'An admission form only holds information. A POJO is a class that only holds data, and it turns into JSON for API tests.',
      make: () => ({
        lines: ['public class AdmissionForm {', '    private String name;  private int age;', '    // constructor + getters + setters', '}', 'new AdmissionForm("Asha", 21)  →  {"name":"Asha","age":21}'],
        steps: [
          scene({ ln: 2, bubble: 'A form: blanks for name and age', body: card(80, 90, 260, 190, '📝', 'AdmissionForm', 'name: ____   age: __', '#fff', '#475569', true), text: 'A POJO has <code>private</code> fields (the blanks), a constructor, and getters/setters. No other work.' }),
          scene({ ln: 3, ok: [1, 2, 3, 4], bubble: 'Fill it in: name = Asha, age = 21', body: card(80, 90, 260, 190, '📝', 'AdmissionForm', 'name: Asha   age: 21', '#dcfce7', '#16a34a', true) + C.arrow(350, 185, 420, 185, 'getName()', true) + label(560, 190, '"Asha"', 18, '#16a34a'), text: 'Getters read the blanks, setters correct them.' }),
          scene({ ln: 5, ok: [5], bubble: 'API tests: the same form becomes JSON automatically', body: card(60, 90, 240, 190, '📝', 'Booking POJO', 'firstname · totalprice', '#dcfce7', '#16a34a') + C.arrow(310, 185, 410, 185, 'Jackson', true, '#2563eb') + C.box(420, 130, 300, 100, 'JSON body', '{"firstname":"Jim","totalprice":111}', '#dbeafe', '#2563eb', true), text: 'In Month 4, Rest Assured turns POJOs into JSON and back. Libraries need a no-argument constructor too.' })
        ]
      })
    }),

    // ---------- 18.2 super (sports car) ----------
    B.scenes({
      slug: '18-2-super', month: M, title: '18.2 Using super', short: '18.2 super = parent first',
      subtitle: 'A sports car starts like any car ("Engine on"), then adds its own extra ("Turbo ready!"). super calls the parent part first.',
      make: () => ({
        lines: ['class SportsCar extends Car {', '    SportsCar(String c) { super(c); }      // Car sets the colour', '    @Override void start() {', '        super.start();                     // "Engine on"', '        System.out.println("Turbo ready!");', '    }', '}'],
        steps: [
          scene({ ln: 2, ok: [2], bubble: 'super(colour) → let the parent Car set the colour', body: card(60, 95, 220, 160, '🚗', 'Car (parent)', 'sets colour', '#ede9fe', '#7c3aed', true) + C.arrow(400, 175, 290, 175, 'super("Yellow")', true) + C.car(560, 165, 'SportsCar', '#eab308'), text: '<code>super(...)</code> calls the parent constructor. It must be the first line.' }),
          scene({ ln: 4, ok: [4], con: ['<span class="p">Engine on</span>'], bubble: 'super.start() → parent\'s start runs first', body: card(60, 95, 220, 160, '🚗', 'Car.start()', '"Engine on"', '#ede9fe', '#7c3aed', true) + C.arrow(400, 175, 290, 175, 'super.start()', true) + C.car(560, 165, 'SportsCar', '#eab308', true) + speech(600, 85, 'Engine on 🔑', 120), text: 'Inside the overridden method, <code>super.start()</code> runs the parent version.' }),
          scene({ ln: 5, ok: [3, 4, 5, 6], con: ['<span class="p">Engine on</span>', '<span class="p">Turbo ready!</span>'], bubble: 'Then the child adds its own extra: Turbo ready!', body: card(60, 95, 220, 160, '🚗', 'Car.start()', 'done ✓', '#f1f5f9', '#475569') + C.car(560, 165, 'SportsCar', '#eab308', true) + speech(600, 85, 'Turbo ready! 🏎️', 130), text: 'Parent part first, then the child\'s extra. In frameworks: <code>super(driver)</code> in page constructors.' })
        ]
      })
    }),

    // ---------- 18.3 inheritance rules (family) ----------
    B.scenes({
      slug: '18-3-inheritance-rules', month: M, title: '18.3 Rules and limits of inheritance', short: '18.3 One father, many generations',
      subtitle: 'A child has one biological father, but grandfather → father → son is normal. Java: extend only ONE class; multilevel is allowed.',
      make: () => {
        const tree = (a) => card(270, 80, 220, 70, '👴', 'GrandFather', 'ownLand()', '#ede9fe', '#7c3aed', a === 0) + C.arrow(380, 180, 380, 155, '', true) + card(270, 160, 220, 70, '👨', 'Father', 'drive() · private diary', '#dbeafe', '#2563eb', a === 1) + C.arrow(380, 260, 380, 235, '', true) + card(270, 240, 220, 70, '👦', 'Son', 'gets both', '#dcfce7', '#16a34a', a === 2);
        return {
          lines: ['class Father extends GrandFather { }', 'class Son extends Father { }            // multilevel: OK', 'new Son().ownLand();   // from GrandFather', 'new Son().drive();     // from Father', 'class Son2 extends Father, Mother { }  // COMPILE ERROR'],
          steps: [
            scene({ ln: 2, ok: [1, 2], h: 330, bubble: 'Multilevel is fine: GrandFather → Father → Son', body: tree(2), text: 'Each class has one parent, and the line can go many levels deep.' }),
            scene({ ln: 3, ok: [3, 4], h: 330, con: ['<span class="p">Owns farm land</span>', '<span class="p">Can drive</span>'], bubble: 'Son gets ownLand() AND drive()', body: tree(2) + speech(520, 250, 'I can do both!', 130), text: 'The son inherits from every level above. But the father\'s <code>private</code> diary stays unreadable.' }),
            scene({ ln: 5, err: [5], h: 330, bubble: 'Two parent classes → NOT allowed in Java', body: card(120, 90, 200, 90, '👨', 'Father', '', '#dbeafe', '#2563eb') + card(440, 90, 200, 90, '👩', 'Mother', '', '#fce7f3', '#db2777') + C.arrow(220, 240, 220, 185, '', true, '#dc2626') + C.arrow(540, 240, 540, 185, '', true, '#dc2626') + card(280, 220, 200, 90, '👦', 'Son2', 'extends both?', '#fee2e2', '#dc2626', true) + cross(380, 200), text: 'Only ONE parent class. For many "parents", Java uses interfaces (Day 20). Constructors are not inherited: call them with <code>super(...)</code>.' })
          ]
        };
      }
    }),

    // ---------- 18.4 IS-A vs HAS-A (car / engine) ----------
    B.scenes({
      slug: '18-4-is-a-vs-has-a', month: M, title: '18.4 IS-A (Inheritance) vs HAS-A (Composition)', short: '18.4 Car IS-A vehicle, HAS-A engine',
      subtitle: 'Say it out loud: "A car is a vehicle" (extends). "A car has an engine" (a field inside).',
      make: () => ({
        lines: ['class Car extends Vehicle {                 // IS-A  → extends', '    private Engine engine = new Engine();   // HAS-A → field', '    void start() { engine.run(); }', '}'],
        steps: [
          scene({ ln: 1, ok: [1], bubble: '"A car IS-A vehicle" → sounds right → extends', body: card(270, 80, 220, 80, '🚦', 'Vehicle', 'parent', '#ede9fe', '#7c3aed') + C.arrow(380, 205, 380, 165, 'IS-A', true) + C.car(380, 225, 'Car', '#3b82f6', true), text: 'IS-A sentences that sound right mean inheritance.' }),
          scene({ ln: 2, ok: [1, 2], bubble: '"A car IS an engine"? Wrong! A car HAS an engine', body: C.car(200, 175, 'Car', '#3b82f6') + C.arrow(280, 190, 420, 190, 'HAS-A', true, '#16a34a') + card(430, 120, 250, 140, '⚙️', 'Engine', 'a field inside the car', '#dcfce7', '#16a34a', true), text: 'HAS-A means composition: keep the other object as a field.' }),
          scene({ ln: 1, bubble: 'Testing: LoginPage IS-A BasePage, HAS-A WebDriver', body: card(40, 90, 210, 170, '📄', 'LoginPage', 'extends BasePage', '#ede9fe', '#7c3aed', true) + C.arrow(260, 175, 400, 175, 'HAS-A', true, '#16a34a') + card(410, 90, 300, 170, '🧭', 'private WebDriver driver;', 'a field, NOT a parent', '#dcfce7', '#16a34a', true), text: 'Never write <code>LoginPage extends ChromeDriver</code> just to reuse the driver. Store it as a field.' })
        ]
      })
    }),

    // ---------- 18.5 Object class (family tree) ----------
    B.scenes({
      slug: '18-5-object-class', month: M, title: '18.5 java.lang.Object: the secret parent of every class', short: '18.5 Object = great-ancestor',
      subtitle: 'Every family tree goes back to one great-ancestor. Every Java class secretly extends Object and gets toString(), equals(), hashCode().',
      make: () => ({
        lines: ['class Person { }                 // secretly: extends Object', 'System.out.println(new Person());   // Person@1b6d3586', '@Override public String toString() { return "Person: " + name; }', 'System.out.println(p);             // Person: Asha'],
        steps: [
          scene({ ln: 1, ok: [1], bubble: 'Every class has a secret great-ancestor: Object', body: card(260, 80, 240, 80, '🌳', 'Object', 'toString · equals · hashCode', '#ede9fe', '#7c3aed', true) + C.arrow(170, 230, 300, 165, '', true) + C.arrow(380, 230, 380, 165, '', true) + C.arrow(590, 230, 460, 165, '', true) + card(80, 235, 170, 70, '🧑', 'Person', '', '#dbeafe', '#2563eb') + card(295, 235, 170, 70, '🚗', 'Car', '', '#dbeafe', '#2563eb') + card(510, 235, 170, 70, '📄', 'LoginPage', '', '#dbeafe', '#2563eb'), h: 320, text: 'You never wrote <code>extends Object</code>, but Java adds it for every class.' }),
          scene({ ln: 2, ok: [2], con: ['Person@1b6d3586'], bubble: 'Inherited toString() prints something ugly', body: card(80, 100, 240, 160, '🧑', 'new Person()', 'printed', '#dbeafe', '#2563eb') + C.arrow(330, 180, 430, 180, 'println', true) + label(570, 185, 'Person@1b6d3586 🤔', 17, '#dc2626'), text: 'The default comes from <code>Object</code>: class name + a hash code.' }),
          scene({ ln: 4, ok: [3, 4], con: ['Person@1b6d3586', '<span class="p">Person: Asha</span>'], bubble: 'Override toString() → a nice readable print', body: card(80, 100, 240, 160, '🧑', 'Person (Asha)', 'with toString()', '#dcfce7', '#16a34a', true) + C.arrow(330, 180, 430, 180, 'println', true) + label(570, 185, 'Person: Asha ✅', 18, '#16a34a'), text: 'You will override <code>toString()</code> and <code>equals()</code> in data classes and for clear test logs.' })
        ]
      })
    }),

    // ---------- 19.1 polymorphism (pay + horn) ----------
    B.scenes({
      slug: '19-1-what-polymorphism', month: M, title: '19.1 What polymorphism means', short: '19.1 One name, many forms',
      subtitle: '"Pay" by cash, card or UPI = overloading (same name, different inputs). A horn that sounds different per vehicle = overriding.',
      make: () => ({
        lines: ['void pay(int cash)', 'void pay(String upiId)', 'void pay(String cardNo, int pin)', 'counter.pay(500);  counter.pay("asha@upi");', 'Vehicle v = new Bike();  v.horn();   // Tring tring'],
        steps: [
          scene({ ln: 4, ok: [1, 4], con: ['<span class="p">Paid Rs 500 in cash</span>'], bubble: 'pay(500) → Java picks the cash version', body: card(30, 100, 220, 160, '💵', 'pay(int cash)', 'chosen ✓', '#dcfce7', '#16a34a', true) + card(270, 100, 220, 160, '📱', 'pay(String upi)', '', '#f8fafc', '#cbd5e1') + card(510, 100, 220, 160, '💳', 'pay(card, pin)', '', '#f8fafc', '#cbd5e1'), text: 'Same name <code>pay</code>, different inputs. Java looks at what you pass and picks the matching one while compiling.' }),
          scene({ ln: 4, ok: [2, 4], con: ['<span class="p">Paid Rs 500 in cash</span>', '<span class="p">Paid by UPI: asha@upi</span>'], bubble: 'pay("asha@upi") → the UPI version', body: card(30, 100, 220, 160, '💵', 'pay(int cash)', '', '#f8fafc', '#cbd5e1') + card(270, 100, 220, 160, '📱', 'pay(String upi)', 'chosen ✓', '#dcfce7', '#16a34a', true) + card(510, 100, 220, 160, '💳', 'pay(card, pin)', '', '#f8fafc', '#cbd5e1'), text: 'That is <b>overloading</b> = compile-time polymorphism.' }),
          scene({ ln: 5, ok: [5], con: ['<span class="p">Tring tring!</span>'], bubble: 'Overriding: the REAL object decides at run time', body: card(40, 100, 220, 160, '📢', 'Vehicle v', 'v.horn()', '#ede9fe', '#7c3aed', true) + C.arrow(270, 180, 400, 180, 'horn()', true) + card(410, 100, 300, 160, '🚲', 'actually a Bike', '"Tring tring!"', '#fef3c7', '#d97706', true), text: 'The second kind is <b>overriding</b> = runtime polymorphism. You saw it in detail in 19.2.' })
        ]
      })
    }),

    // ---------- 19.3 override rules (horn socket) ----------
    B.scenes({
      slug: '19-3-overriding-rules', month: M, title: '19.3 Rules for valid overriding (@Override)', short: '19.3 New horn must fit the socket',
      subtitle: 'A replacement horn must fit the same socket. @Override is the mechanic who checks that your new method really replaces the old one.',
      make: () => ({
        lines: ['class Vehicle { void horn() { … } }', 'class Car extends Vehicle {', '    @Override void horn() { System.out.println("Beep!"); }   // fits ✓', '    @Override void horne() { }                              // ❌ no such method', '}'],
        steps: [
          scene({ ln: 3, ok: [3], bubble: 'Same name + same inputs → fits the socket ✓', body: card(60, 100, 230, 160, '🔌', 'Vehicle socket', 'horn()', '#ede9fe', '#7c3aed') + C.arrow(300, 180, 420, 180, 'replaces', true, '#16a34a') + card(430, 100, 260, 160, '📢', 'Car horn()', '"Beep!"', '#dcfce7', '#16a34a', true) + tick(690, 100), text: 'Name and parameter list must be identical. Access can be same or wider, never narrower.' }),
          scene({ ln: 4, err: [4], bubble: 'Typo horne() → wrong plug! @Override shouts at compile time', body: card(60, 100, 230, 160, '🔌', 'Vehicle socket', 'horn()', '#ede9fe', '#7c3aed') + C.arrow(300, 180, 420, 180, "doesn't fit", true, '#dc2626') + card(430, 100, 260, 160, '📢', 'horne()', 'a NEW, unused method', '#fee2e2', '#dc2626', true) + cross(690, 100), text: 'Without <code>@Override</code>, Java would silently create a new method and your horn would never change.' }),
          scene({ ln: 1, bubble: 'Cannot be replaced: private, static, final methods', body: card(40, 110, 210, 140, '🔒', 'private', 'not visible to child', '#fee2e2', '#dc2626') + card(275, 110, 210, 140, '🏷️', 'static', 'belongs to class', '#fee2e2', '#dc2626') + card(510, 110, 210, 140, '🔩', 'final', 'locked forever', '#fee2e2', '#dc2626'), text: 'Remember: always put <code>@Override</code> on purpose-written overrides.' })
        ]
      })
    }),

    // ---------- 19.4 casting / instanceof (parking & boot) ----------
    B.scenes({
      slug: '19-4-casting-instanceof', month: M, title: '19.4 Upcasting, downcasting, and instanceof', short: '19.4 Check before opening the boot',
      subtitle: 'Any vehicle can park in a "Vehicles only" lot (upcasting). Before opening the boot, check it really is a car (instanceof).',
      make: () => ({
        lines: ['Vehicle v = new Car();          // upcasting: safe', '// v.openBoot();                // compile error', 'if (v instanceof Car c) c.openBoot();   // check, then use', 'Vehicle v2 = new Bike();', 'if (v2 instanceof Car c2) …     // false → skipped'],
        steps: [
          scene({ ln: 1, ok: [1], bubble: 'A car parks in the "Vehicles only" lot: upcasting', body: card(60, 95, 640, 200, '🅿️', '', '', '#f1f5f9', '#475569') + label(380, 120, 'VEHICLES ONLY', 14) + C.car(380, 200, 'Car', '#3b82f6', true), text: 'A car IS-A vehicle, so treating it as a <code>Vehicle</code> is always safe.' }),
          scene({ ln: 3, ok: [3], con: ['<span class="p">Boot opened</span>'], bubble: 'Is it really a car? Yes → open the boot', body: C.car(220, 190, 'Car', '#3b82f6', true) + card(420, 110, 280, 150, '🔍', 'v instanceof Car', 'true → c.openBoot()', '#dcfce7', '#16a34a', true), text: '<code>instanceof</code> checks first; the pattern variable <code>c</code> is the same object seen as a Car.' }),
          scene({ ln: 5, ok: [5], bubble: 'A bike has no boot → check is false → safely skipped', body: card(110, 120, 200, 140, '🚲', 'Bike', 'no boot!', '#fef3c7', '#d97706', true) + card(420, 110, 280, 150, '🔍', 'v2 instanceof Car', 'false → skip, no crash', '#f1f5f9', '#475569', true), text: 'Without the check, a forced cast throws <code>ClassCastException</code>. In Selenium: <code>(TakesScreenshot) driver</code>.' })
        ]
      })
    }),

    // ---------- 19.5 overloading vs overriding ----------
    B.scenes({
      slug: '19-5-overloading-vs-overriding', month: M, title: '19.5 Overloading vs Overriding (memorise this table)', short: '19.5 Pay counter vs horn',
      subtitle: 'Overloading = one counter, many ways to pay (decided while compiling). Overriding = each vehicle\'s own horn (decided while running).',
      make: () => ({
        lines: ['// Overloading: same class, different parameters', 'pay(int)  pay(String)  pay(String, int)', '// Overriding: parent & child, SAME signature', 'Vehicle.horn()  →  Car.horn() / Bike.horn()'],
        steps: [
          scene({ ln: 2, ok: [1, 2], bubble: 'OVERLOADING: same name, DIFFERENT inputs, one class', body: card(40, 95, 680, 190, '🏪', 'One shop counter', 'pay(cash) · pay(upi) · pay(card, pin) — chosen at compile time', '#dbeafe', '#2563eb', true), text: 'Parameters must differ. Decided by the compiler. Automation: <code>click(By)</code> and <code>click(WebElement)</code>.' }),
          scene({ ln: 4, ok: [3, 4], bubble: 'OVERRIDING: SAME signature, parent vs child', body: card(40, 95, 680, 190, '📢', 'Vehicle → Car / Bike', 'horn() "Beep" / horn() "Tring" — chosen at run time', '#dcfce7', '#16a34a', true), text: 'Signature must match. Decided by the real object while running. Automation: <code>ChromeDriver.get()</code> vs <code>FirefoxDriver.get()</code>.' }),
          scene({ ln: 1, bubble: 'Interview trap: static methods are hidden, not overridden', body: card(40, 110, 320, 160, '🏷️', 'static greet()', 'bound to the variable type', '#fee2e2', '#dc2626', true) + C.arrow(370, 190, 430, 190, '', true) + card(440, 110, 280, 160, '❗', 'Parent p = new Child()', 'p.greet() → Parent\'s!', '#fef3c7', '#d97706', true), text: 'Static methods follow the reference type, so the parent version runs.' })
        ]
      })
    }),

    // ---------- 20.2 abstract class (vehicle design) ----------
    B.scenes({
      slug: '20-2-abstract-classes', month: M, title: '20.2 abstract classes (half-finished blueprints)', short: '20.2 Half-finished vehicle design',
      subtitle: 'Every vehicle refuels the same way, but each model starts differently. The design leaves start() blank for each model to fill in.',
      make: () => ({
        lines: ['abstract class Vehicle {', '    void refuel() { System.out.println("Fuel tank filled"); }  // done', '    abstract void start();                                     // blank', '}', 'class Car  extends Vehicle { void start() { "Press button" } }', 'class Bike extends Vehicle { void start() { "Kick start" } }', '// new Vehicle();   // COMPILE ERROR'],
        steps: [
          scene({ ln: 1, ok: [1, 2, 3, 4], bubble: 'A design with one part done and one part BLANK', body: card(170, 90, 420, 200, '📐', 'abstract class Vehicle', 'refuel() ✓ done   ·   start() ___ blank', '#dbeafe', '#2563eb', true), text: 'An <code>abstract</code> method has no body. The class cannot be built as it is.' }),
          scene({ ln: 7, err: [7], bubble: 'new Vehicle() → not allowed: the design is unfinished', body: card(170, 90, 300, 200, '📐', 'Vehicle', 'start() blank', '#fee2e2', '#dc2626', true) + cross(470, 95) + label(610, 190, 'Build a real', 14) + label(610, 212, 'model instead', 14), text: 'You can only create objects of child classes that fill in every blank.' }),
          scene({ ln: 5, ok: [5, 6], con: ['Press the start button', 'Kick start'], bubble: 'Each model fills the blank its own way', body: C.car(200, 170, 'Car', '#3b82f6', true) + speech(240, 85, 'Press button', 120) + card(450, 120, 220, 150, '🏍️', 'Bike', 'Kick start', '#fef3c7', '#d97706', true), text: 'Shared code once (<code>refuel</code>), model-specific code in each child. In frameworks: <code>abstract class BaseTest</code>.' })
        ]
      })
    }),

    // ---------- 20.3 interface (smartphone) ----------
    B.scenes({
      slug: '20-3-interfaces', month: M, title: '20.3 interfaces (pure contracts)', short: '20.3 Smartphone keeps many promises',
      subtitle: 'A smartphone promises to be a camera AND a music player. An interface is a promise (a list of buttons); one class can keep many.',
      make: () => ({
        lines: ['interface Camera      { void click(); }', 'interface MusicPlayer { void play(String song); }', 'class Smartphone implements Camera, MusicPlayer { … }', 'class DigitalCamera implements Camera { … }'],
        steps: [
          scene({ ln: 1, ok: [1, 2], bubble: 'Two promises: "Camera" needs click(), "Music" needs play()', body: card(80, 100, 260, 160, '📷', 'interface Camera', 'must have: click()', '#fef3c7', '#d97706', true) + card(420, 100, 260, 160, '🎵', 'interface MusicPlayer', 'must have: play(song)', '#ede9fe', '#7c3aed', true), text: 'An interface only lists the buttons. It does not say how they work.' }),
          scene({ ln: 3, ok: [3], con: ['Photo taken', 'Playing Kesariya'], bubble: 'Smartphone implements BOTH → it must have both buttons', body: card(40, 90, 200, 100, '📷', 'Camera', '', '#fef3c7', '#d97706') + card(520, 90, 200, 100, '🎵', 'MusicPlayer', '', '#ede9fe', '#7c3aed') + C.arrow(300, 250, 200, 195, '', true) + C.arrow(460, 250, 560, 195, '', true) + card(280, 215, 200, 95, '📱', 'Smartphone', 'click() + play()', '#dcfce7', '#16a34a', true), h: 330, text: 'A class can <code>implements</code> many interfaces. That is how Java gets around "only one parent class".' }),
          scene({ ln: 4, ok: [4], bubble: 'Selenium: ChromeDriver keeps 3 promises', body: card(250, 210, 260, 90, '🌐', 'ChromeDriver', '', '#dcfce7', '#16a34a', true) + card(30, 85, 220, 90, '🧭', 'WebDriver', 'get · quit', '#dbeafe', '#2563eb') + card(270, 85, 220, 90, '📸', 'TakesScreenshot', 'getScreenshotAs', '#dbeafe', '#2563eb') + card(510, 85, 220, 90, '⚡', 'JavascriptExecutor', 'executeScript', '#dbeafe', '#2563eb'), h: 320, text: 'Interface fields are constants (<code>public static final</code>); methods are <code>public abstract</code> unless <code>default</code>.' })
        ]
      })
    }),

    // ---------- 20.4 mini WebDriver (universal remote) ----------
    B.scenes({
      slug: '20-4-mini-webdriver', month: M, title: '20.4 Build a mini Selenium WebDriver model right now', short: '20.4 Universal remote = WebDriver',
      subtitle: 'One universal TV remote works with a Sony or a Samsung TV. WebDriver is the remote; ChromeDriver and FirefoxDriver are the TVs.',
      make: () => ({
        lines: ['interface MiniDriver { void get(String url); String getTitle(); void quit(); }', 'class FakeChrome implements MiniDriver, ScreenshotTaker { … }', 'MiniDriver driver = new FakeChrome();', 'driver.get("https://www.saucedemo.com");', 'if (driver instanceof ScreenshotTaker snap) snap.saveScreenshot("login.png");'],
        steps: [
          scene({ ln: 1, ok: [1], bubble: 'Remote buttons = interface methods', body: card(60, 95, 220, 180, '🎛️', 'MiniDriver', 'get · getTitle · quit', '#dbeafe', '#2563eb', true) + C.arrow(290, 160, 420, 130, '', true) + C.arrow(290, 210, 420, 240, '', true) + card(430, 85, 260, 90, '📺', 'Sony TV', '= FakeChrome', '#f1f5f9', '#475569') + card(430, 195, 260, 90, '📺', 'Samsung TV', '= FakeFirefox', '#f1f5f9', '#475569'), text: 'Any "TV" that implements the button list works with the same remote.' }),
          scene({ ln: 4, ok: [3, 4], con: ['[Chrome] Navigating to https://www.saucedemo.com'], bubble: 'Press get() → the real object (FakeChrome) does the work', body: card(60, 95, 220, 180, '🎛️', 'MiniDriver driver', 'driver.get(url)', '#dbeafe', '#2563eb') + C.arrow(290, 185, 420, 185, 'get()', true) + card(430, 105, 270, 160, '🌐', 'FakeChrome', 'navigating… title = Swag Labs', '#dcfce7', '#16a34a', true), text: 'Test code talks only to the interface. Swap the object, keep the test.' }),
          scene({ ln: 5, ok: [5], con: ['[Chrome] Navigating to https://www.saucedemo.com', '[Chrome] Saved login.png'], bubble: 'Extra "Record" button? Check with instanceof, then use it', body: card(60, 95, 260, 180, '📸', 'ScreenshotTaker', 'extra interface', '#fef3c7', '#d97706', true) + C.arrow(330, 185, 430, 185, 'instanceof', true) + card(440, 105, 260, 160, '🖼️', 'login.png saved', 'just like TakesScreenshot', '#dcfce7', '#16a34a', true), text: 'You just built real Selenium\'s design: <code>WebDriver</code>, <code>TakesScreenshot</code>, <code>ChromeDriver</code>.' })
        ]
      })
    }),

    // ---------- 20.5 abstract vs interface ----------
    B.scenes({
      slug: '20-5-abstract-vs-interface', month: M, title: '20.5 Abstract class vs Interface', short: '20.5 Half-built design vs promise list',
      subtitle: 'Abstract class = a half-built vehicle design (some parts done, one parent). Interface = a promise list like a phone\'s features (many allowed).',
      make: () => ({
        lines: ['abstract class BasePage { protected WebDriver driver; void click(By b) { … } }', 'interface WebDriver { void get(String url); void quit(); }', 'class LoginPage extends BasePage { }          // ONE parent', 'class ChromeDriver implements WebDriver, TakesScreenshot { }  // MANY'],
        steps: [
          scene({ ln: 1, ok: [1, 3], bubble: 'Abstract class: shared code + fields, only ONE parent', body: card(60, 95, 300, 190, '📐', 'Half-built Vehicle design', 'refuel() done · start() blank', '#dbeafe', '#2563eb', true) + C.arrow(370, 190, 430, 190, '= ', true) + card(440, 95, 270, 190, '📄', 'BasePage', 'driver field + click() helper', '#dbeafe', '#2563eb', true), text: 'Use it for a base template with shared state: <code>BasePage</code>, <code>BaseTest</code>.' }),
          scene({ ln: 2, ok: [2, 4], bubble: 'Interface: only promises, implement MANY', body: card(60, 95, 300, 190, '📱', 'Phone feature list', 'camera · music · GPS', '#ede9fe', '#7c3aed', true) + C.arrow(370, 190, 430, 190, '= ', true) + card(440, 95, 270, 190, '🧭', 'WebDriver', 'get() · quit() promises', '#ede9fe', '#7c3aed', true), text: 'Use it for a capability or contract: <code>WebDriver</code>, <code>ITestListener</code>.' }),
          scene({ ln: 3, bubble: 'Memory trick: half-built design vs promise list', body: card(40, 100, 330, 170, '📐', 'abstract class', 'extends · 1 parent · fields · constructors', '#dbeafe', '#2563eb', true) + card(390, 100, 330, 170, '📜', 'interface', 'implements · many · constants only', '#ede9fe', '#7c3aed', true), text: 'If you need shared code and fields, choose an abstract class. If you only need "must be able to do X", choose an interface.' })
        ]
      })
    })
  ]);
})();
