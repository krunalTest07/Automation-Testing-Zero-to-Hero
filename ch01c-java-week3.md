## Week 3 · Day 15: Classes, objects and constructors

**Today's goal:** move from writing everything inside `main` to modelling real things—like test cases, users and pages—using **classes** and **objects**.

### 15.1 Why we need classes and objects

Forget code for one minute and look at the road.

- **"Car" is a type.** It is an idea or a design: every car has a colour, a brand and a number plate, and every car can start, drive and brake.
- **Your car is one real car.** It is red, it is a Swift, its number plate is `MH12-AB-1111`. Your friend's car is another real car: blue, plate `KA01-XY-2222`.

That is exactly what Java means:

| Real life | In Java | Example |
|---|---|---|
| The type "Car" (a design on paper) | **Class** | `class Car` |
| One real car on the road | **Object** | `myCar`, `friendCar` |
| What every car HAS (colour, number) | **Fields** | `colour`, `number` |
| What every car CAN DO (drive, brake) | **Methods** | `drive()`, `brake()` |
| The factory that builds a car | `new` keyword | `new Car()` |

Remember it in one line: **a class is a type, an object is a real thing of that type.** You cannot drive the word "Car"; you can only drive a real car. In the same way, you cannot use a class directly; you create objects from it.

**Why testers care:** without classes, tracking 100 test cases would need 4 separate arrays (`ids[]`, `titles[]`, `priorities[]`, `statuses[]`) and one wrong index mixes them up. With a class, each test case is one neat object, like each car is one neat car.

| | Real life | Automation version |
|---|---|---|
| **Class** (the type) | `Car` | `TestCase`, `LoginPage` |
| **Objects** (real things) | `myCar`, `friendCar` | `tc1`, `tc2`, `new LoginPage(driver)` |

### 15.2 Your first class and objects

**Step 1: the easy example (a car).** Read it like English.

```java
public class Car {
    // Fields: what every car HAS
    String colour;
    String number;

    // Method: what every car CAN DO
    void drive() {
        System.out.println(number + " (" + colour + ") is driving");
    }

    public static void main(String[] args) {
        Car myCar = new Car();          // build car 1
        myCar.colour = "Red";           // paint it
        myCar.number = "MH12-AB-1111";  // fit the number plate

        Car friendCar = new Car();      // build car 2
        friendCar.colour = "Blue";
        friendCar.number = "KA01-XY-2222";

        myCar.drive();       // MH12-AB-1111 (Red) is driving
        friendCar.drive();   // KA01-XY-2222 (Blue) is driving
    }
}
```

Three things to notice:
1. `new Car()` builds a new car (object). Two `new` = two cars.
2. The **dot** means "inside this object": `myCar.colour` is the colour of **my** car only.
3. `myCar.drive()` uses **my** car's number. Painting `myCar` never changes `friendCar`.

**Step 2: the same idea for a tester.** Replace "car" with "test case":

```java
public class TestCase {
    String id;
    String title;
    String status = "NOT RUN";   // starting value

    void execute(boolean passed) {
        status = passed ? "PASS" : "FAIL";
        System.out.println(id + " | " + title + " -> " + status);
    }

    public static void main(String[] args) {
        TestCase tc1 = new TestCase();
        tc1.id = "TC-01";
        tc1.title = "Login with valid credentials";

        TestCase tc2 = new TestCase();
        tc2.id = "TC-02";
        tc2.title = "Login with wrong password";

        tc1.execute(true);    // TC-01 | Login with valid credentials -> PASS
        tc2.execute(false);   // TC-02 | Login with wrong password -> FAIL
    }
}
```

Same pattern: one class (`TestCase`), two objects (`tc1`, `tc2`), each with its own values.

### 15.3 What `new` actually does in memory (Stack vs Heap)

Think of a **car key** and a **car**:

- The **car** is parked in a big parking lot. In Java that parking lot is the **Heap**. `new Car()` parks a new car there.
- The variable `myCar` is only the **key** in your pocket. In Java your pocket is the **Stack**. The key does not contain the car; it only opens it (it stores the car's memory address).

```text
  STACK (your pocket: keys)      HEAP (parking lot: cars)
  +-----------+                  +-----------------------------+
  |  myCar 🔑 | ---------------> | colour="Red",  MH12-AB-1111 |
  +-----------+                  +-----------------------------+
  | friendCar | ---------------> | colour="Blue", KA01-XY-2222 |
  +-----------+                  +-----------------------------+
```

:::warn Two common key traps (interviewers love these)
1. **A key for no car (`null`)**: `Car ghost = null; ghost.drive();` compiles, then crashes with `NullPointerException`, because the key opens nothing.
2. **Copying the key, not the car**: `Car copy = myCar;` does **not** build a second car. You just made a second key for the same car. If you write `copy.colour = "Black";`, then `myCar.colour` is also `"Black"`.
:::

### 15.4 Default values of fields

A brand-new car from the factory has an empty fuel tank and no owner name yet. Objects are the same: **fields** automatically get "empty" default values when an object is created. (Local variables inside a method are different: they have **no** default, and Java forces you to assign them before reading.)

| Field type | Default value |
|---|---|
| `int`, `long`, `byte`, `short` | `0` |
| `double`, `float` | `0.0` |
| `boolean` | `false` |
| `char` | `'\u0000'` (empty character) |
| Any object (`String`, `WebDriver`, arrays) | `null` |

See it with a car:

```java
public class Car {
    String colour;   // object  -> null
    int fuel;        // int     -> 0
    double price;    // double  -> 0.0
    boolean isOn;    // boolean -> false

    public static void main(String[] args) {
        Car newCar = new Car();              // straight from the factory
        System.out.println(newCar.colour);   // null   (not painted yet)
        System.out.println(newCar.fuel);     // 0      (empty tank)
        System.out.println(newCar.price);    // 0.0
        System.out.println(newCar.isOn);     // false  (engine off)
    }
}
```

**Why testers care:** if you forget to create the browser, a field `WebDriver driver;` stays `null`, and the first `driver.get(...)` crashes with `NullPointerException`. When you see that error, first ask: "Did I ever put a real object in this field?"

### 15.5 Constructors and the `this` keyword

In 15.2 we built an empty car and then painted it line by line. What if someone forgets to paint it? They get a car with colour `null`.

A real factory does not hand you an unpainted car. It paints the car and fits the number plate **while the car is being made**. In Java that factory step is the **constructor**: a special block that runs automatically the moment `new` creates an object.

```java
public class Car {
    String colour;
    String number;

    // Constructor: same name as the class, NO return type
    Car(String colour, String number) {
        this.colour = colour;   // put the given colour INTO this car
        this.number = number;
    }

    void drive() {
        System.out.println(number + " (" + colour + ") is driving");
    }

    public static void main(String[] args) {
        Car myCar = new Car("Red", "MH12-AB-1111");      // ready in ONE line
        Car friendCar = new Car("Blue", "KA01-XY-2222");
        myCar.drive();
        friendCar.drive();
    }
}
```

Rules for constructors (easy to remember):
- Exact same name as the class (`Car`).
- **No return type**, not even `void`. (If you write `void Car(...)`, Java treats it as a normal method, not a constructor.)
- If you write **no** constructor, Java gives you a free empty one: `Car() {}`. The moment you write *any* constructor yourself, that free one disappears.

**What is `this`?** `this` means "the car being built right now". Inside the constructor, the parameter `colour` (the paint tin you handed in) has the same name as the field `colour` (the car's own colour). `this.colour = colour;` means "put the paint from the tin onto this car". If you write only `colour = colour;`, you pour the tin back into itself and the car stays `null`.

**Same idea for a tester:**

```java
public class TestCase {
    String id, title, status;

    TestCase(String id, String title) {
        this.id = id;
        this.title = title;
        this.status = "NOT RUN";
    }

    @Override
    public String toString() {             // how the object prints itself
        return id + " " + title + " -> " + status;
    }

    public static void main(String[] args) {
        TestCase tc1 = new TestCase("TC-01", "Checkout");
        System.out.println(tc1);           // TC-01 Checkout -> NOT RUN
    }
}
```

:::note Two extras you will meet later (no need to master today)
- **`toString()`**: without it, `System.out.println(tc1)` prints ugly text like `TestCase@372f7a8d`. Writing `toString()` tells Java how to print your object.
- **Constructor chaining `this(...)`**: one constructor can call another, for example `TestCase(String id) { this(id, "Untitled"); }`. It must be the first line.
:::

### Try it

:::task Day 15 · Try it
1. Create a `Mobile` class with two fields: `brand` (String) and `price` (int).
2. Add a constructor that sets both fields using `this`.
3. Add a method `void show()` that prints `brand + " costs Rs " + price`.
4. In `main`, create two mobiles (for example a Samsung for 15000 and a Redmi for 12000) and call `show()` on both.
:::

:::solution Day 15 · Try it
```java
public class Mobile {
    String brand;
    int price;

    Mobile(String brand, int price) {
        this.brand = brand;
        this.price = price;
    }

    void show() {
        System.out.println(brand + " costs Rs " + price);
    }

    public static void main(String[] args) {
        Mobile m1 = new Mobile("Samsung", 15000);
        Mobile m2 = new Mobile("Redmi", 12000);
        m1.show();   // Samsung costs Rs 15000
        m2.show();   // Redmi costs Rs 12000
    }
}
```

Class = `Mobile` (the type), objects = `m1` and `m2` (two real phones), exactly like `Car` and `myCar`.
:::

### Day 15 quiz

:::note Day 15 quiz (check your understanding)
1. If you write `TestCase(String id)` in class `TestCase`, can you still call `new TestCase()`?
2. What happens if you write `public void TestCase(String id)`?
3. What does `System.out.println(obj)` print if you do NOT override `toString()`?

**Answers:** 1. No—writing any constructor removes Java's free no-arg constructor unless you explicitly add `TestCase() {}`. 2. It becomes a normal method named `TestCase`, not a constructor, so `new TestCase("1")` will not compile. 3. `ClassName@hexHashCode` (from `Object.toString()`).
:::


## Week 3 · Day 16: `static` vs instance, packages and access modifiers

**Today's goal:** understand what `static` really means (and why `main` has it), organise classes into packages, and control who can see what.

### 16.1 Instance members vs `static` members

**Easy picture:** every car has its **own** colour, but the rule "a car has 4 wheels" is the **same for all cars**. And the factory keeps **one** counter of how many cars it has built.

```java
public class Car {
    static int wheels = 4;      // ONE value shared by all cars
    static int carsMade = 0;    // ONE shared counter
    String colour;              // each car has its own colour

    Car(String colour) {
        this.colour = colour;
        carsMade++;             // every new car adds 1 to the shared counter
    }

    public static void main(String[] args) {
        Car c1 = new Car("Red");
        Car c2 = new Car("Blue");
        Car c3 = new Car("Green");
        System.out.println(c2.colour);       // Blue  (instance: per car)
        System.out.println(Car.carsMade);    // 3     (static: shared)
        System.out.println(Car.wheels);      // 4     (no car needed to read it)
    }
}
```

Now the formal words:

- **Instance** fields and methods belong to **each object** (`tc1` has its own `status`, `tc2` has its own `status`).
- **`static`** fields and methods belong to the **class itself**—there is only **one** copy in memory, shared across every object, and you can use it even if zero objects exist.

```java
public class TestRun {
    static int totalExecuted = 0;   // ONE shared counter for the whole class
    String testName;                // separate per TestRun object

    TestRun(String testName) {
        this.testName = testName;
        totalExecuted++;
    }

    static void printSummary() {    // static method: called on the class
        System.out.println("Total tests run so far: " + totalExecuted);
        // System.out.println(testName);  // COMPILE ERROR! Which object's testName?
    }

    public static void main(String[] args) {
        new TestRun("LoginTest");
        new TestRun("CartTest");
        new TestRun("CheckoutTest");
        TestRun.printSummary();     // Total tests run so far: 3
    }
}
```

:::warn Two crucial `static` rules for interviews & Selenium
1. **A `static` method cannot directly access an instance field or call an instance method** (because no `this` object exists inside a `static` method!). That is why `main` (which is `static` so the JVM can launch it without creating an object first) must create an object `new MyClass()` before calling instance methods.
2. **Never make `WebDriver driver` `static` in a parallel framework!** If 4 tests run in parallel threads and `driver` is `static`, all 4 threads overwrite the same single `driver` variable—one test closes the browser while another is mid-click. You'll solve this cleanly with `ThreadLocal` in Week 10.
:::

### 16.2 `static` blocks and `static` imports

**Easy picture:** before a car factory builds its first car, someone switches on the factory power **once**. After that, any number of cars can be built. A **`static { ... }` block** is that power switch: it runs **once** when the class is first loaded, even before any object is made.

```java
public class CarFactory {
    static String factoryCity;

    static {                                   // runs ONCE, when the class loads
        System.out.println("Factory power ON");
        factoryCity = "Pune";
    }

    CarFactory() {
        System.out.println("Building a car in " + factoryCity);
    }

    public static void main(String[] args) {
        new CarFactory();
        new CarFactory();
    }
}
```

Output:

```text
Factory power ON
Building a car in Pune
Building a car in Pune
```

"Factory power ON" prints only once, even though two cars were built.

**Automation version:** frameworks sometimes load settings once this way (lazy methods are usually cleaner, as you will see in Month 3):

```java
class Config {
    static final String BASE_URL;
    static {
        System.out.println("Loading config once...");
        BASE_URL = "https://www.saucedemo.com";
    }
}
```

**`static` import** is a shortcut: `import static java.lang.Math.max;` lets you write `max(3, 7)` instead of `Math.max(3, 7)`. You will see it in TestNG as `import static org.testng.Assert.assertEquals;`.

### 16.3 Packages and `import`

**Easy picture:** an office building does not keep everyone in one room. **HR** sits on floor 1, **IT** on floor 2, **Accounts** on floor 3. Each floor is a **package** (a folder of classes). When IT needs a payslip, it asks HR for it **by name**: that is an **`import`**.

```text
com.myoffice
 ├── hr        → Employee.java, Payslip.java
 ├── it        → Laptop.java, HelpDesk.java   (uses Payslip from hr)
 └── accounts  → Salary.java
```

```java
package com.myoffice.it;          // "this file sits on the IT floor"

import com.myoffice.hr.Payslip;   // "bring me Payslip from the HR floor"

public class HelpDesk {
    Payslip slip = new Payslip();
}
```

Test projects are organised the same way, with packages such as `pages`, `tests`, `utils`:

```java
package pages;                    // MUST be the first non-comment line in LoginPage.java

import utils.WaitHelper;          // brings in one class from another package
import java.util.List;            // built-in package
```

- `java.lang` (which holds `String`, `System`, `Math`, `Integer`) is imported **automatically** in every Java file.
- Package names are always lowercase (`com.saucedemo.pages`).

### 16.4 Access modifiers: who can see what

**Easy picture:** think of the rooms in your home and who may enter them.

| In your home | Who can use it | Java modifier |
|---|---|---|
| Your locked bedroom cupboard | Only you | `private` — same class only |
| The kitchen | Everyone living in this house | *(default)* — same package |
| The family photo album | Your family, and your children even after they move to their own house | `protected` — subclasses too |
| The doorbell | Anyone on the street | `public` — everywhere |

```java
public class Home {
    private String cupboardCode = "4321";     // only Home's own code
    String kitchenItems = "rice, dal";        // default: same package
    protected String familyAlbum = "photos";  // subclasses (children) too
    public void ringBell() {                  // anyone
        System.out.println("Ding dong!");
    }
}
```

The full rules, with automation examples:

| Modifier | Same class | Same package | Subclass (other package) | Everywhere | Typical automation use |
|---|---|---|---|---|---|
| `private` | Yes | No | No | No | Fields, page locators (`By`), helper methods |
| *(default / package-private)* | Yes | Yes | No | No | Package-internal helpers |
| `protected` | Yes | Yes | Yes | No | `driver` in `BaseTest` / `BasePage` so child classes can use it |
| `public` | Yes | Yes | Yes | Yes | Page action methods (`login()`), `@Test` methods, utilities |

### Try it

:::task Day 16 · Try it
Write a `BrowserCounter` class with:
- A `private static int openCount = 0;`
- An instance field `private String browserName;`
- A constructor that increments `openCount` and prints `"Opened " + browserName`.
- A `public void close()` that decrements `openCount` and prints `"Closed " + browserName`.
- A `public static int getOpenCount()`.
Test opening 2 browsers, closing 1, and printing `BrowserCounter.getOpenCount()`.
:::

:::solution Day 16 · Try it
```java
public class BrowserCounter {
    private static int openCount = 0;
    private final String browserName;

    public BrowserCounter(String browserName) {
        this.browserName = browserName;
        openCount++;
        System.out.println("Opened " + browserName + " (active: " + openCount + ")");
    }

    public void close() {
        if (openCount > 0) openCount--;
        System.out.println("Closed " + browserName + " (active: " + openCount + ")");
    }

    public static int getOpenCount() {
        return openCount;
    }

    public static void main(String[] args) {
        BrowserCounter c1 = new BrowserCounter("Chrome");
        BrowserCounter c2 = new BrowserCounter("Firefox");
        c1.close();
        System.out.println("Remaining open: " + BrowserCounter.getOpenCount()); // 1
        c2.close();
    }
}
```
:::


## Week 3 · Day 17: Encapsulation, `final` and POJOs

**Today's goal:** protect data inside objects using `private` fields and controlled methods, understand `final`, and build Page Objects & POJOs.

### 17.1 Why hiding fields matters (Encapsulation)

When you drive, you control the speed with the **accelerator pedal**. You cannot reach into the engine and set the speed to -50 or 900. The car protects itself.

**Encapsulation** does the same for objects: make the field `private` (hidden), and give a `public` method (the pedal) that checks the value before changing it.

```java
public class Car {
    private int speed;                       // hidden: outside code cannot touch it

    public void setSpeed(int newSpeed) {     // the "pedal"
        if (newSpeed >= 0 && newSpeed <= 180) {
            speed = newSpeed;
        } else {
            System.out.println("Invalid speed: " + newSpeed);
        }
    }

    public int getSpeed() {                  // read-only window
        return speed;
    }

    public static void main(String[] args) {
        Car myCar = new Car();
        myCar.setSpeed(80);
        myCar.setSpeed(-50);                 // Invalid speed: -50
        myCar.setSpeed(300);                 // Invalid speed: 300
        System.out.println(myCar.getSpeed()); // 80
        // myCar.speed = -50;                // COMPILE ERROR: speed is private
    }
}
```

- `private` field = the engine wires (hidden).
- `setSpeed()` = the pedal (checks the value). Called a **setter**.
- `getSpeed()` = the speedometer (lets you read). Called a **getter**.

The same idea protects sensitive data like a password: keep it `private`, give a `checkPassword()` method, and do **not** write a `getPassword()` at all.

### 17.2 How encapsulation powers the Page Object Model (POM)

**Easy picture:** a **TV remote**. You press "Volume +". You never open the TV to turn a knob inside. If the TV company changes the circuit inside, the "Volume +" button still works the same for you.

```java
public class Tv {
    private String volumeChip = "chip model A7";      // hidden detail inside the TV

    public void volumeUp() {                          // the button on the remote
        System.out.println("Using " + volumeChip + "... volume up!");
    }
}
// You only ever press: tv.volumeUp();
// If the company replaces the chip, nobody has to learn a new button.
```

A **page class** in Selenium is the remote for one web page. The locators (like `#user-name`) are the hidden chips inside; the methods like `login()` are the buttons. In Selenium frameworks (Month 3), every web page becomes a Java class like this:In Selenium frameworks (Month 3), every web page becomes a Java class like this:

```java
class LoginPage {
    // 1. Locators are PRIVATE: tests never touch raw page addresses
    private final String userBox = "#user-name";
    private final String passBox = "#password";
    private final String loginBtn = "#login-button";

    // 2. Public methods expose actions, not internal details
    public void login(String user, String pass) {
        System.out.println("Type '" + user + "' into " + userBox);
        System.out.println("Type '****' into " + passBox);
        System.out.println("Click " + loginBtn);
    }
}
```

If the developer later renames `#user-name` to `#email`, you fix **one** line inside `LoginPage`—and 50 test files keep working untouched!

### 17.3 The `final` keyword

**Easy picture:** every car has a **chassis number** stamped on its frame at the factory. You can repaint the car, change the tyres, even change the number plate, but the chassis number can **never** change. That is `final`.

```java
public class Car {
    final String chassisNo;      // set once, never changed
    String colour;               // can change any time

    Car(String chassisNo, String colour) {
        this.chassisNo = chassisNo;
        this.colour = colour;
    }

    public static void main(String[] args) {
        Car c = new Car("CH-778899", "Red");
        c.colour = "Blue";            // OK: repainting is allowed
        // c.chassisNo = "CH-000";    // COMPILE ERROR: chassisNo is final
        System.out.println(c.chassisNo + " is now " + c.colour);
    }
}
```

`final` means **"cannot be changed after it is set"**. It works in three places:

| Where `final` is used | Meaning | Example |
|---|---|---|
| `final` variable | Value (or object reference) cannot be reassigned | `public static final int TIMEOUT = 10;` |
| `final` method | Child classes cannot `@Override` this method | `final void initDriver() { ... }` |
| `final` class | No class can `extends` it | `public final class String` |

:::note `final` on a reference variable
`final List<String> names = new ArrayList<>();` prevents `names = new ArrayList<>();` (repointing the variable), **not** `names.add("Asha");` (changing the contents inside the list).
:::

### 17.4 POJOs (Plain Old Java Objects) for API & test data

**Easy picture:** a **college admission form**. It has blanks for name, age and city. The form does not do any work; it only **holds information** so it can be passed around. A **POJO** is a class like that: private fields, a constructor, and getters/setters. Nothing else.

```java
public class AdmissionForm {
    private String name;
    private int age;

    public AdmissionForm(String name, int age) {
        this.name = name;
        this.age = age;
    }

    public String getName() { return name; }
    public int getAge()     { return age; }
    public void setAge(int age) { this.age = age; }   // correct a mistake on the form
}
```

**Automation version:** in Month 4 (Rest Assured), you will turn JSON like `{"firstname":"Jim","totalprice":111}` into a Java object and back. That Java class is a **POJO**: private fields + constructor + getters/setters.

```java
public class Booking {
    private String firstname;
    private int totalprice;

    public Booking() {}   // Jackson/Gson libraries need a no-arg constructor!

    public Booking(String firstname, int totalprice) {
        this.firstname = firstname;
        this.totalprice = totalprice;
    }

    public String getFirstname() { return firstname; }
    public void setFirstname(String firstname) { this.firstname = firstname; }
    public int getTotalprice() { return totalprice; }
    public void setTotalprice(int totalprice) { this.totalprice = totalprice; }
}
```

### Try it

:::task Day 17 · Try it
Create an encapsulated `BankAccount` class with:
- `private final String accountNumber` and `private double balance`
- Constructor taking `accountNumber` and `initialDeposit` (if `initialDeposit < 0`, set to `0` and print a warning)
- `deposit(double amount)` (reject `<= 0`)
- `withdraw(double amount)` returning `boolean` (reject `<= 0` or `amount > balance`)
- `getBalance()` and `getAccountNumber()` (no `setBalance()`!).
:::

:::solution Day 17 · Try it
```java
public class BankAccount {
    private final String accountNumber;
    private double balance;

    public BankAccount(String accountNumber, double initialDeposit) {
        this.accountNumber = accountNumber;
        if (initialDeposit < 0) {
            System.out.println("Warning: negative opening balance ignored.");
            this.balance = 0;
        } else {
            this.balance = initialDeposit;
        }
    }

    public void deposit(double amount) {
        if (amount <= 0) { System.out.println("Deposit must be positive"); return; }
        balance += amount;
    }

    public boolean withdraw(double amount) {
        if (amount <= 0 || amount > balance) {
            System.out.println("Withdrawal declined");
            return false;
        }
        balance -= amount;
        return true;
    }

    public double getBalance() { return balance; }
    public String getAccountNumber() { return accountNumber; }

    public static void main(String[] args) {
        BankAccount acc = new BankAccount("ACC-101", 5000);
        acc.deposit(1500);
        acc.withdraw(8000);   // declined
        acc.withdraw(2000);
        System.out.println(acc.getAccountNumber() + " balance = " + acc.getBalance()); // 4500.0
    }
}
```
:::


## Week 3 · Day 18: Inheritance, `super` and the `Object` class

**Today's goal:** reuse common code across pages and tests using `extends`, understand `super` and constructor order, and know when to choose composition instead.

### 18.1 What inheritance is (IS-A relationship)

**Easy picture:** a Car and a Bike are both **Vehicles**. Every vehicle can `start()`. Instead of writing `start()` twice, write it once in `Vehicle`, and let `Car` and `Bike` **inherit** it with `extends`.

```java
class Vehicle {
    void start() { System.out.println("Engine on"); }
}

class Car extends Vehicle {            // Car IS-A Vehicle
    void openBoot() { System.out.println("Boot opened"); }
}

class Bike extends Vehicle {           // Bike IS-A Vehicle
    void kickStand() { System.out.println("Stand down"); }
}

public class VehicleDemo {
    public static void main(String[] args) {
        Car myCar = new Car();
        myCar.start();      // Engine on   <- Car never wrote start(); it inherited it
        myCar.openBoot();   // Boot opened <- Car's own extra
    }
}
```

**Now the automation version.** Every page in your test suite needs common helpers: `openUrl()`, `takeScreenshot()`, `getTitle()`. Copying those methods into 20 page classes violates DRY (Don't Repeat Yourself). Instead, put them once in a parent class `BasePage` and let each page inherit them with `extends`:

```java
class BasePage {
    protected String pageName;

    public BasePage(String pageName) {
        this.pageName = pageName;
        System.out.println("1. BasePage constructor ran for " + pageName);
    }

    public void takeScreenshot() {
        System.out.println("Screenshot saved for " + pageName);
    }
}

class ProductsPage extends BasePage {
    public ProductsPage() {
        super("Products Page");   // calls BasePage(String) — MUST be line 1!
        System.out.println("2. ProductsPage constructor ran");
    }

    public void addFirstItemToCart() {
        System.out.println("Added item on " + pageName);
    }
}

public class InheritanceDemo {
    public static void main(String[] args) {
        ProductsPage page = new ProductsPage();
        page.addFirstItemToCart();
        page.takeScreenshot();    // inherited from BasePage!
    }
}
```

Output:

```text
1. BasePage constructor ran for Products Page
2. ProductsPage constructor ran
Added item on Products Page
Screenshot saved for Products Page
```

Notice the rule: **Parent constructor ALWAYS runs before child constructor.** Think of building a house: you lay the ground floor (`BasePage`) before building the first floor (`ProductsPage`).

### 18.2 Using `super`

**Easy picture:** a SportsCar is a Car with extras. When a sports car starts, it first does the normal car start ("Engine on"), and **then** adds its own part ("Turbo ready!"). `super` is how the child says: "Parent, do your part first."

```java
class Car {
    String colour;
    Car(String colour) { this.colour = colour; }
    void start() { System.out.println("Engine on"); }
}

class SportsCar extends Car {
    SportsCar(String colour) {
        super(colour);              // let Car's constructor set the colour (must be line 1)
    }

    @Override
    void start() {
        super.start();              // do the normal car start first
        System.out.println("Turbo ready!");
    }
}

public class SuperDemo {
    public static void main(String[] args) {
        SportsCar s = new SportsCar("Yellow");
        System.out.println(s.colour);   // Yellow
        s.start();                      // Engine on
                                        // Turbo ready!
    }
}
```

`super` refers to the **parent class** part of the object:
- `super(...)` calls a parent constructor (must be the first line of the child constructor).
- `super.methodName()` calls the parent's version of a method when the child has overridden it.
- `super.fieldName` accesses a parent field if the child declared one with the same name.

### 18.3 Rules and limits of inheritance

**Easy picture:** a child has only **one** biological father. But a family line is normal: grandfather → father → son, and the son gets things from both. The father's private diary is in the house, but the son cannot read it.

```java
class GrandFather {
    void ownLand() { System.out.println("Owns farm land"); }
}
class Father extends GrandFather {
    private String diary = "secret";               // even the son cannot read this
    void drive() { System.out.println("Can drive"); }
}
class Son extends Father { }                       // multilevel: allowed

// class Son2 extends Father, Mother { }           // COMPILE ERROR: only ONE parent class

// new Son().ownLand();  -> Owns farm land  (from GrandFather)
// new Son().drive();    -> Can drive       (from Father)
```

The rules in full:

- **Single inheritance of classes**: a class can `extends` only **one** parent class (`class A extends B, C` is a compile error, avoiding the "diamond problem" where B and C have conflicting methods).
- **Multilevel is allowed**: `GrandChild extends Child`, `Child extends Parent`.
- **`private` members** exist inside the child object in memory, but the child **cannot access them directly** by name—use `protected` or public getters/setters.
- **Constructors are NOT inherited**—you call them with `super(...)`.

### 18.4 IS-A (Inheritance) vs HAS-A (Composition)

**Easy picture:** a Car **IS-A** Vehicle, so `Car extends Vehicle`. But a Car is **not** an Engine; a Car **HAS-A** Engine. So the engine is a field inside the car, not a parent.

```java
class Engine {
    void run() { System.out.println("Engine running"); }
}

class Vehicle { }

class Car extends Vehicle {            // IS-A  -> extends
    private Engine engine = new Engine();   // HAS-A -> field (composition)

    void start() { engine.run(); }
}
```

Quick test: say the sentence out loud. "A car is a vehicle" sounds right → `extends`. "A car is an engine" sounds wrong → make it a field.

Beginners often overuse inheritance. Ask yourself:
- Is `LoginPage` a `BasePage`? **Yes (IS-A)** → use `extends BasePage`.
- Is `LoginPage` a `WebDriver`? **No!** `LoginPage` **HAS-A** `WebDriver` → store `private WebDriver driver;` as a field (Composition).

### 18.5 `java.lang.Object`: the secret parent of every class

**Easy picture:** every family tree goes back to one great-ancestor, and some family habits come down to everybody. In Java that ancestor is the class `Object`. Every class you write, even a tiny one, gets free methods from it, such as `toString()`. The default version prints something ugly; you can override it with a nicer one.

```java
class Person {
    String name = "Asha";
}

class PersonWithToString {
    String name = "Asha";
    @Override
    public String toString() { return "Person: " + name; }   // our own nicer version
}

public class ObjectDemo {
    public static void main(String[] args) {
        System.out.println(new Person());             // Person@1b6d3586  (Object's default)
        System.out.println(new PersonWithToString()); // Person: Asha
    }
}
```

Even if you write `class Dog {}` without `extends`, Java secretly makes it `class Dog extends Object`. Every Java class inherits `toString()`, `equals(Object)`, `hashCode()`, and `getClass()`. Overriding `equals` and `toString` is something you will use often in data models and assertions.

### Try it

:::task Day 18 · Try it
Create an `Employee` parent class (`protected String name; protected double baseSalary;`) with constructor and `double calculatePay()` returning `baseSalary`.
Create `Tester extends Employee` with an extra field `int bugsFound` and override `calculatePay()` to return `super.calculatePay() + bugsFound * 250`.
In `main`, test both `Employee` and `Tester` and print their pay.
:::

:::solution Day 18 · Try it
```java
class Employee {
    protected String name;
    protected double baseSalary;

    public Employee(String name, double baseSalary) {
        this.name = name;
        this.baseSalary = baseSalary;
    }

    public double calculatePay() {
        return baseSalary;
    }
}

class Tester extends Employee {
    private final int bugsFound;

    public Tester(String name, double baseSalary, int bugsFound) {
        super(name, baseSalary);
        this.bugsFound = bugsFound;
    }

    @Override
    public double calculatePay() {
        return super.calculatePay() + (bugsFound * 250);
    }

    public static void main(String[] args) {
        Employee dev = new Employee("Kiran", 50000);
        Tester qa = new Tester("Meera", 48000, 12);
        System.out.println(dev.name + " pay: " + dev.calculatePay());   // 50000.0
        System.out.println(qa.name + " pay: " + qa.calculatePay());     // 51000.0
    }
}
```
:::


## Week 3 · Day 19: Polymorphism (overloading and overriding)

**Today's goal:** understand why `WebDriver driver = new ChromeDriver();` is written that way, and master overloading vs overriding.

### 19.1 What polymorphism means

**Easy picture:** at a shop counter you can **pay** by cash, by card or by UPI. It is one word, "pay", but the details you hand over are different each time. That is **overloading**.

```java
class Counter {
    void pay(int cash)                   { System.out.println("Paid Rs " + cash + " in cash"); }
    void pay(String upiId)               { System.out.println("Paid by UPI: " + upiId); }
    void pay(String cardNo, int pin)     { System.out.println("Paid by card " + cardNo); }
}
// new Counter().pay(500);              -> Paid Rs 500 in cash
// new Counter().pay("asha@upi");       -> Paid by UPI: asha@upi
```

And a vehicle's horn sounds "Beep" on a car but "Tring" on a bike: the child changes the parent's behaviour. That is **overriding** (see 19.2).

"Poly" = many, "morph" = forms. One name or reference behaves differently depending on the inputs or the real object behind it. Java has two kinds:

1. **Compile-time polymorphism (Method Overloading)**: same method name, **different parameter list**, in the same class (or inherited). The compiler already knows which one to call while compiling.
2. **Runtime polymorphism (Method Overriding)**: child class rewrites a parent method with the **exact same signature**. Which version runs is decided at **run time** based on the **actual object** on the Heap, not the variable type on the Stack!

### 19.2 Method overriding and dynamic dispatch

**Easy picture:** every vehicle has a horn button. A car says "Beep beep", a bike says "Tring tring", a truck says "Paaam". You press the same button; the **real vehicle** decides the sound.

```java
class Vehicle { void horn() { System.out.println("..."); } }
class Car   extends Vehicle { @Override void horn() { System.out.println("Beep beep!"); } }
class Bike  extends Vehicle { @Override void horn() { System.out.println("Tring tring!"); } }

public class HornDemo {
    public static void main(String[] args) {
        Vehicle v = new Car();
        v.horn();          // Beep beep!
        v = new Bike();
        v.horn();          // Tring tring!   <- same line, different object
    }
}
```

The variable type is `Vehicle`, but Java runs the method of the **real object** at run time. Now the same idea with browsers:

```java
class Browser {
    void launch() { System.out.println("Launching generic browser"); }
}
class Chrome extends Browser {
    @Override
    void launch() { System.out.println("Launching ChromeDriver"); }
}
class Firefox extends Browser {
    @Override
    void launch() { System.out.println("Launching GeckoDriver (Firefox)"); }
}

public class PolyDemo {
    public static void main(String[] args) {
        Browser b = new Chrome();   // parent type on left, child object on right (Upcasting)
        b.launch();                 // Launching ChromeDriver

        b = new Firefox();          // swap the object, keep the rest of the code identical!
        b.launch();                 // Launching GeckoDriver (Firefox)
    }
}
```

:::tip The #1 Selenium interview question answered
**"Why do we write `WebDriver driver = new ChromeDriver();` instead of `ChromeDriver driver = new ChromeDriver();`?"**
Because if `driver` has type `WebDriver`, the same test code works with `new ChromeDriver()`, `new FirefoxDriver()`, `new EdgeDriver()`, or `new RemoteWebDriver(...)`. Switching browsers changes **one line** in your `DriverFactory` instead of rewriting hundreds of test files.
:::

### 19.3 Rules for valid overriding (`@Override`)

**Easy picture:** to replace the horn in a car, the new horn must fit the **same socket**. If you buy a horn with the wrong plug, it does not replace anything; it just sits there unused. `@Override` is the mechanic who checks "does this really fit the old socket?"

```java
class Vehicle { void horn() { System.out.println("..."); } }

class Car extends Vehicle {
    @Override
    void horn() { System.out.println("Beep!"); }      // fits: same name, same (no) inputs

    // @Override
    // void horne() { }   // COMPILE ERROR thanks to @Override: there is no horne() to replace
}
```

Always put `@Override` above an overridden method. If you accidentally misspell the method name or change a parameter type, the compiler catches your mistake immediately instead of silently creating a brand-new method!

- Method name and parameter list must be **identical**.
- Access modifier can be the **same or wider** (e.g. `protected` → `public`), never narrower (`public` → `private`).
- Return type must be the same (or a **covariant** subtype, e.g. `Browser` → `Chrome`).
- `private`, `static`, and `final` methods **cannot** be overridden.

### 19.4 Upcasting, downcasting, and `instanceof`

**Easy picture:** a parking lot sign says "**Vehicles** only". A car can park there because a car is a vehicle (that is **upcasting**, always safe). But if you want to open the **boot**, you must first check "is this vehicle really a car?" A bike has no boot. Checking first is `instanceof`; treating it as a car again is **downcasting**.

```java
class Vehicle { }
class Car extends Vehicle { void openBoot() { System.out.println("Boot opened"); } }
class Bike extends Vehicle { }

Vehicle v = new Car();            // upcasting: a car parked as a "vehicle"
// v.openBoot();                  // COMPILE ERROR: Vehicle has no openBoot()

if (v instanceof Car c) {         // "is it really a car?" -> yes, call it c
    c.openBoot();                 // Boot opened
}

Vehicle v2 = new Bike();
if (v2 instanceof Car c2) {       // false -> skipped safely, no crash
    c2.openBoot();
}
```

**Automation version:**

```java
Browser b = new Chrome();                  // Upcasting (automatic, always safe)
// b.openDevTools();                       // Compile error if Browser doesn't declare openDevTools()

if (b instanceof Chrome c) {               // Java 16+ pattern matching instanceof (safe!)
    System.out.println("Yes, it is Chrome: " + c.getClass().getSimpleName());
}
```

In Selenium, `WebDriver` does not declare `getScreenshotAs(...)`, so you cast to `(TakesScreenshot) driver`. Checking with `instanceof` before downcasting prevents `ClassCastException`.

### 19.5 Overloading vs Overriding (memorise this table)

| Feature | Method Overloading | Method Overriding |
|---|---|---|
| Where | Same class (or subclass adding new params) | Parent and child classes |
| Parameters | **Must differ** (count, type, or order) | **Must match** exactly |
| Return type | Can differ (only if parameters differ) | Same or subtype |
| Decided when | **Compile time** (static binding) | **Run time** (dynamic dispatch) |
| `static` / `private` / `final` | Can be overloaded | **Cannot** be overridden |
| Real-life example | `pay(cash)`, `pay(upiId)`, `pay(card, pin)` | `Car.horn()` "Beep" vs `Bike.horn()` "Tring" |
| Automation example | `click(By)` and `click(WebElement)` | `ChromeDriver.get()` vs `FirefoxDriver.get()` |

:::warn Interview trap: `static` methods are hidden, NOT overridden
If both `Parent` and `Child` define `static void greet()`, `Parent p = new Child(); p.greet();` calls **`Parent.greet()`** because `static` methods bind to the **reference type** at compile time, not the object!
:::

### Try it

:::task Day 19 · Try it
1. Create a `Notifier` parent class with `void send(String message)`.
2. Create `SlackNotifier` and `EmailNotifier` subclasses that `@Override` `send(String message)`.
3. In `main`, put both in a `Notifier[]` array and loop over it calling `send("Build failed on staging")`.
4. Also add an overloaded method `send(String message, boolean urgent)` in `Notifier`.
:::

:::solution Day 19 · Try it
```java
class Notifier {
    void send(String message) {
        System.out.println("Notification: " + message);
    }
    void send(String message, boolean urgent) {
        send((urgent ? "[URGENT] " : "") + message);
    }
}

class SlackNotifier extends Notifier {
    @Override void send(String message) {
        System.out.println("[Slack #qa-alerts] " + message);
    }
}

class EmailNotifier extends Notifier {
    @Override void send(String message) {
        System.out.println("[Email to qa-lead] " + message);
    }
}

public class NotifierDemo {
    public static void main(String[] args) {
        Notifier[] channels = { new SlackNotifier(), new EmailNotifier() };
        for (Notifier n : channels) {
            n.send("Regression suite finished");
            n.send("Payment test failed", true);
        }
    }
}
```
:::


## Week 3 · Day 20: Abstraction — abstract classes and interfaces

**Today's goal:** understand how Java separates *what* an object can do from *how* it does it, and build your own mini Selenium `WebDriver` model.

### 20.1 What abstraction means

When you drive a car, you press the accelerator and the car moves. You do not need to know how the fuel pump, pistons and spark plugs work. The car **shows** you simple controls and **hides** the complex engine. That is **abstraction**: show *what* it does, hide *how* it does it.

In Selenium it is the same. When you call `driver.get("https://www.saucedemo.com")` in Selenium, you only care **what** happens (the page opens). You do not write the TCP sockets, HTTP headers, or Chrome DevTools commands yourself. **Abstraction** hides messy implementation details behind a clean contract.

Java gives us two tools for abstraction: **`abstract` classes** and **`interface`s**.

### 20.2 `abstract` classes (half-finished blueprints)

**Easy picture:** a company has a general design called "Vehicle": every vehicle has wheels and can be refuelled the same way. But **how** a vehicle starts is different for each model (key, button, kick). So the design leaves `start()` blank and says: "each model must fill this in". You cannot build a plain "Vehicle"; you can only build a real model.

```java
abstract class Vehicle {
    // finished: same for every vehicle
    void refuel() { System.out.println("Fuel tank filled"); }

    // blank: each model must write its own
    abstract void start();
}

class Car extends Vehicle {
    @Override void start() { System.out.println("Press the start button"); }
}

class Bike extends Vehicle {
    @Override void start() { System.out.println("Kick start"); }
}

public class AbstractDemo {
    public static void main(String[] args) {
        // Vehicle v = new Vehicle();   // COMPILE ERROR: the design is not finished
        Vehicle v = new Car();
        v.refuel();   // Fuel tank filled
        v.start();    // Press the start button
    }
}
```

**Automation version:** an `abstract` class can contain normal completed methods **and** `abstract` methods (methods with no `{ ... }` body) that every child class **must** implement.

- You **cannot** write `new BaseTest()` directly (`BaseTest` is abstract/incomplete).
- It **can** have constructors, instance fields, and normal methods.

```java
abstract class BaseTest {
    protected String browser;

    BaseTest(String browser) { this.browser = browser; }

    void setUp() { System.out.println("Opening " + browser); }        // shared code
    abstract void runTest();                                           // child MUST write
    void tearDown() { System.out.println("Closing " + browser); }      // shared code
}

class LoginTest extends BaseTest {
    LoginTest() { super("Chrome"); }

    @Override
    void runTest() {
        System.out.println("Testing login on " + browser + " -> PASS");
    }
}
```

### 20.3 `interface`s (pure contracts)

**Easy picture:** a **smartphone** is a phone, but it also **promises** to work as a camera and as a music player. "Camera" is a promise: you must have a `click()` button. "Music player" is a promise: you must have `play()`. The promise does not say **how**; each phone does it its own way. In Java such a promise is an **interface**, and one class can keep **many** promises.

```java
interface Camera {
    void click();
}

interface MusicPlayer {
    void play(String song);
}

class Smartphone implements Camera, MusicPlayer {   // keeps BOTH promises
    public void click()            { System.out.println("Photo taken"); }
    public void play(String song)  { System.out.println("Playing " + song); }
}

class DigitalCamera implements Camera {             // keeps only one promise
    public void click() { System.out.println("Click! (big lens)"); }
}
```

An `interface` is a contract: "Any class that `implements` me promises to provide these methods."

- All methods are `public abstract` by default (since Java 8, an interface can also have `default` methods with a body and `static` helper methods).
- Any fields inside an interface are automatically `public static final` constants.
- A class can `implements` **many** interfaces (solving Java's single-inheritance limit!). For example, `ChromeDriver` implements `WebDriver`, `TakesScreenshot`, and `JavascriptExecutor`.

### 20.4 Build a mini Selenium WebDriver model right now

**Easy picture first:** a **universal TV remote** has the same buttons (Power, Volume, Channel) and works with a Sony TV or a Samsung TV. Each TV knows how to respond to those buttons in its own way. Selenium is built exactly like that.

| Universal TV remote | Selenium |
|---|---|
| The button list: Power, Volume, Channel | `WebDriver`: `get()`, `getTitle()`, `quit()` |
| A Sony TV that responds to the buttons | `ChromeDriver` |
| A Samsung TV that responds to the same buttons | `FirefoxDriver` |
| An extra "Record" button only some TVs have | Extra interface `TakesScreenshot` |

Now build your own tiny version of it:

```java
interface MiniDriver {
    void get(String url);
    String getTitle();
    void quit();

    default void refreshNote() {
        System.out.println("Refreshing current page...");
    }
}

interface ScreenshotTaker {
    void saveScreenshot(String fileName);
}

class FakeChrome implements MiniDriver, ScreenshotTaker {
    private String title = "";

    @Override
    public void get(String url) {
        System.out.println("[Chrome] Navigating to " + url);
        title = url.contains("saucedemo") ? "Swag Labs" : "Home";
    }

    @Override public String getTitle() { return title; }
    @Override public void quit() { System.out.println("[Chrome] Browser closed"); }
    @Override public void saveScreenshot(String fileName) {
        System.out.println("[Chrome] Saved " + fileName);
    }
}

public class MiniSeleniumDemo {
    public static void main(String[] args) {
        MiniDriver driver = new FakeChrome();
        driver.get("https://www.saucedemo.com");
        System.out.println("Title: " + driver.getTitle());
        if (driver instanceof ScreenshotTaker snap) {
            snap.saveScreenshot("login.png");
        }
        driver.quit();
    }
}
```

Look at that `if (driver instanceof ScreenshotTaker snap)`: **you just wrote the exact architecture of real Selenium!** `WebDriver` is `MiniDriver`, `TakesScreenshot` is `ScreenshotTaker`, and `ChromeDriver` is `FakeChrome`.

### 20.5 Abstract class vs Interface

| Feature | Abstract class (`extends`) | Interface (`implements`) |
|---|---|---|
| Multiple inheritance | Only **one** parent class | Implement **many** interfaces |
| Fields | Any (`private`, `protected`, mutable) | Only `public static final` constants |
| Constructors | Yes (called via `super()`) | No constructors |
| Methods | Mix of concrete and `abstract` | Abstract by default; `default` & `static` allowed |
| Real-life example | `abstract class Vehicle` (shared `refuel()`, blank `start()`) | `interface Camera`, `interface MusicPlayer` on a `Smartphone` |
| When to use | Shared state + base template (`BasePage`, `BaseTest`) | Capability/contract (`WebDriver`, `ITestListener`, `WebAction`) |

**One-line memory trick:** an abstract class is a **half-built vehicle design** (some parts done, some left for you). An interface is the **feature list on a phone box** (no parts at all, only promises: camera, music player).

### Try it

:::task Day 20 · Try it
Create an `abstract class Shape` with `abstract double area();` and concrete `void printArea()`.
Create `Circle(double radius)` and `Rectangle(double width, double height)`.
Put both in a `Shape[]` array and call `printArea()` on each.
:::

:::solution Day 20 · Try it
```java
abstract class Shape {
    abstract double area();
    void printArea() {
        System.out.printf("%s area = %.2f%n", getClass().getSimpleName(), area());
    }
}

class Circle extends Shape {
    private final double r;
    Circle(double r) { this.r = r; }
    @Override double area() { return Math.PI * r * r; }
}

class Rectangle extends Shape {
    private final double w, h;
    Rectangle(double w, double h) { this.w = w; this.h = h; }
    @Override double area() { return w * h; }
}

public class ShapeDemo {
    public static void main(String[] args) {
        Shape[] shapes = { new Circle(3), new Rectangle(4, 5) };
        for (Shape s : shapes) s.printArea();
    }
}
```
:::


## Week 3 · Day 21: `enum`, inner/anonymous classes and Week 3 review

**Today's goal:** replace fragile magic strings like `"chrome"` or `"PROD"` with safe `enum` types, and consolidate everything from OOP.

### 21.1 Why `enum` is everywhere in automation frameworks

If a method accepts `String browser`, someone will eventually pass `"Chorme"` (typo!) and crash at runtime. An **`enum`** restricts a variable to a fixed list of valid constants—checked at compile time!

```java
enum BrowserType {
    CHROME, FIREFOX, EDGE
}

enum Environment {
    QA("https://qa.saucedemo.com", 15),
    STAGING("https://staging.saucedemo.com", 10),
    PROD("https://www.saucedemo.com", 10);

    private final String url;
    private final int timeoutSec;

    // Enum constructors are ALWAYS private
    Environment(String url, int timeoutSec) {
        this.url = url;
        this.timeoutSec = timeoutSec;
    }

    public String getUrl() { return url; }
    public int getTimeoutSec() { return timeoutSec; }
}

public class EnumDemo {
    static void launch(BrowserType browser, Environment env) {
        switch (browser) {
            case CHROME -> System.out.println("Chrome -> " + env.getUrl());
            case FIREFOX -> System.out.println("Firefox -> " + env.getUrl());
            case EDGE -> System.out.println("Edge -> " + env.getUrl());
        }
    }

    public static void main(String[] args) {
        BrowserType b = BrowserType.valueOf("CHROME");   // String -> enum
        launch(b, Environment.QA);
        for (Environment e : Environment.values()) {
            System.out.println(e.name() + " timeout=" + e.getTimeoutSec());
        }
    }
}
```

### 21.2 Anonymous classes (preview for Selenium waits & listeners)

Sometimes you need a quick one-off implementation of an interface without creating a whole `.java` file. You can write an **anonymous class** inline (you will see lambdas replace single-method ones in Week 4):

```java
interface Check {
    boolean test(String text);
}

public class AnonDemo {
    public static void main(String[] args) {
        Check hasError = new Check() {
            @Override public boolean test(String text) {
                return text.toLowerCase().contains("error");
            }
        };
        System.out.println(hasError.test("500 Server Error"));   // true
    }
}
```

### 21.3 Week 3 practice tasks

:::task Week 3 tasks (do all 6)
1. **TestCase tracker**: Class `TestCase` with private `id`, `title`, `priority` (enum `P1, P2, P3`), `status` (enum `NOT_RUN, PASS, FAIL`). Constructor sets defaults; `markPass()` / `markFail()` update status; override `toString()`.
2. **Encapsulated CartItem**: `name`, `unitPrice` (> 0), `quantity` (>= 1) with validation in constructor/setters and `double lineTotal()`.
3. **Mini WebDriver model**: Interface `WebAction` (`click(String el)`, `type(String el, String text)`). Implement `LoggingAction` that prints every step, and `LoginPage` that accepts `WebAction` in its constructor and exposes `login(user, pass)`.
4. **Employee bonus hierarchy**: `Employee` (`name`, `salary`, `bonus()` = 10%). `Manager extends Employee` (`bonus()` = 20%). Put both in `Employee[]` and print bonuses.
5. **Payment gateway polymorphism**: Interface `PaymentMethod` with `boolean pay(double amount)`. Implement `UpiPayment` and `CardPayment` (reject if amount > limit). Process an array of payments.
6. **Singleton Config (interview classic)**: Create a class `AppSettings` with a **private constructor** and `public static AppSettings getInstance()` so only ONE object can ever be created.
:::

:::solution Week 3 tasks 1–3
```java
enum Priority { P1, P2, P3 }
enum Status { NOT_RUN, PASS, FAIL }

class TrackedCase {
    private final String id;
    private final String title;
    private final Priority priority;
    private Status status = Status.NOT_RUN;

    TrackedCase(String id, String title, Priority priority) {
        this.id = id; this.title = title; this.priority = priority;
    }
    void markPass() { status = Status.PASS; }
    void markFail() { status = Status.FAIL; }
    @Override public String toString() {
        return id + " (" + priority + ") " + title + " -> " + status;
    }
}

class CartItem {
    private final String name;
    private double unitPrice;
    private int quantity;

    CartItem(String name, double unitPrice, int quantity) {
        this.name = name;
        setUnitPrice(unitPrice);
        setQuantity(quantity);
    }
    void setUnitPrice(double p) {
        if (p <= 0) throw new IllegalArgumentException("Price must be > 0");
        unitPrice = p;
    }
    void setQuantity(int q) {
        if (q < 1) throw new IllegalArgumentException("Quantity must be >= 1");
        quantity = q;
    }
    double lineTotal() { return unitPrice * quantity; }
}

interface WebAction {
    void click(String element);
    void type(String element, String text);
}
class LoggingAction implements WebAction {
    public void click(String element) { System.out.println("click -> " + element); }
    public void type(String element, String text) { System.out.println("type '" + text + "' -> " + element); }
}
class LoginPageModel {
    private final WebAction act;
    LoginPageModel(WebAction act) { this.act = act; }
    void login(String u, String p) {
        act.type("#user-name", u);
        act.type("#password", p);
        act.click("#login-button");
    }
}

public class Week3TasksPart1 {
    public static void main(String[] args) {
        TrackedCase tc = new TrackedCase("TC-01", "Valid Checkout", Priority.P1);
        tc.markPass();
        System.out.println(tc);

        CartItem item = new CartItem("Backpack", 999, 2);
        System.out.println("Line total: " + item.lineTotal());

        new LoginPageModel(new LoggingAction()).login("standard_user", "secret_sauce");
    }
}
```
:::

:::solution Week 3 tasks 4–6
```java
class Staff {
    protected String name;
    protected double salary;
    Staff(String name, double salary) { this.name = name; this.salary = salary; }
    double bonus() { return salary * 0.10; }
}
class Manager extends Staff {
    Manager(String name, double salary) { super(name, salary); }
    @Override double bonus() { return salary * 0.20; }
}

interface PaymentMethod {
    boolean pay(double amount);
}
class UpiPayment implements PaymentMethod {
    public boolean pay(double amount) {
        if (amount > 100000) { System.out.println("UPI limit exceeded"); return false; }
        System.out.println("Paid Rs " + amount + " via UPI");
        return true;
    }
}
class CardPayment implements PaymentMethod {
    public boolean pay(double amount) {
        if (amount <= 0) return false;
        System.out.println("Paid Rs " + amount + " via Card");
        return true;
    }
}

class AppSettings {
    private static AppSettings instance;
    private final String env = "QA";

    private AppSettings() {}   // private constructor!

    public static AppSettings getInstance() {
        if (instance == null) instance = new AppSettings();
        return instance;
    }
    public String getEnv() { return env; }
}

public class Week3TasksPart2 {
    public static void main(String[] args) {
        Staff[] team = { new Staff("Asha", 50000), new Manager("Vikram", 90000) };
        for (Staff s : team) System.out.println(s.name + " bonus = " + s.bonus());

        PaymentMethod[] methods = { new UpiPayment(), new CardPayment() };
        for (PaymentMethod pm : methods) pm.pay(2500);

        AppSettings s1 = AppSettings.getInstance();
        AppSettings s2 = AppSettings.getInstance();
        System.out.println("Same singleton object? " + (s1 == s2) + ", env=" + s1.getEnv());
    }
}
```
:::

### Week 3 interview check

| Question | Model answer |
|---|---|
| Explain the 4 OOP pillars in your automation framework | **Encapsulation**: Page Object locators are `private`, actions are `public`. **Inheritance**: `LoginTest extends BaseTest`, `LoginPage extends BasePage`. **Polymorphism**: `WebDriver driver = new ChromeDriver()`, overloaded `click(By)` / `click(WebElement)`. **Abstraction**: `WebDriver` interface hides browser details; `BaseTest` is abstract. |
| Why `WebDriver driver = new ChromeDriver()`? | Runtime polymorphism: test code depends on the `WebDriver` interface, so switching to Firefox/Edge/Grid changes one line. |
| Constructor vs method? | Constructor has the class name, no return type, runs automatically on `new` to initialise the object. |
| `this` vs `super`? | `this` refers to the current object/class; `super` refers to the parent class part of the object. |
| Overloading vs overriding? | Same class + different params (compile time) vs parent/child + same signature (run time). |
| Abstract class vs interface? | One `extends`, can have constructors & state vs many `implements`, pure contract (plus `default`/`static` methods). |
| Can we create an object of an abstract class or interface? | No—only of a concrete class that extends or implements it. |
| Can a constructor be `private`? | Yes! Used in the Singleton pattern and utility classes like `Math` or `ConfigReader` to block `new`. |
| Can `static` methods be overridden? | No, they are hidden (resolved at compile time using the reference type). |
| Stack vs Heap? | Stack holds local variables and object references; Heap holds all objects and arrays created with `new`. |
