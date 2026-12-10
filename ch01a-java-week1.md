# Month 1: Java for Testers, from Zero

This part assumes you have **never written a line of code**. Every idea is explained in plain words first, then shown in code, then traced line by line, then practised. Selenium, TestNG, Rest Assured and Cucumber are all used with Java in most Indian automation jobs, so a strong Java base makes every later month easier.

Study one **Day** per day. Each Day has a lesson, "Try it" mini exercises, common mistakes with the exact error messages you will see, a short quiz with answers, and practice tasks with full solutions. Week 4 ends with a small console project that uses everything.

## Week 1 · Day 1: What a program is and how Java runs it

**Today's goal:** understand what happens when you click Run, write your first program, and fix your first errors.

### 1.1 A program is a test case for a computer

You already write manual test cases: precise steps, in order, with expected results. A **program** is the same idea: precise instructions, in order, that a computer follows exactly. The computer never guesses. If a test case says "click Login" but the button is called "Sign in", a human adapts; a computer stops with an error. That is why code must be exact, down to capital letters and semicolons.

| Manual testing | Programming |
|---|---|
| Test case document | Source code file (`.java`) |
| Steps 1, 2, 3 run top to bottom | Statements run top to bottom |
| "If error appears, then …" | `if` statement |
| "Repeat for each user in the sheet" | Loop |
| Test data | Variables |
| Reusable steps ("Login steps, see TC-01") | Methods |

### 1.2 Source code, compiler, bytecode, JVM

Computers only understand machine instructions (numbers). Humans write **source code** in a language like Java. Java turns it into something runnable in two steps:

1. **Compile.** The Java compiler (`javac`) checks your code for grammar mistakes and translates `Hello.java` into `Hello.class`, which contains **bytecode**. If there is a grammar mistake, you get a **compile-time error** and nothing runs.
2. **Run.** The **JVM** (Java Virtual Machine) reads the bytecode and runs it on your machine. Mistakes found while running are **runtime errors** (exceptions).

```text
 Hello.java  --javac (compiler)-->  Hello.class (bytecode)  --java (JVM)-->  output on screen
 you write this                     made automatically                       you see this
```

Because every operating system has its own JVM, the same `.class` file runs on Windows, Mac and Linux. That's what "write once, run anywhere" means, and why Java is called **platform independent**.

| Name | What it is | You need it to |
|---|---|---|
| **JVM** | The engine that runs bytecode | Run Java programs |
| **JRE** | JVM + standard library (ready-made code like `String`, `ArrayList`) | Run Java programs |
| **JDK** | JRE + compiler + tools (`javac`, `jar`, debugger) | **Write** Java programs (install this) |

> **Interview line:** "JDK is for developing, JRE is for running, JVM is what actually executes the bytecode. JDK contains JRE, JRE contains JVM."

### 1.3 A quick tour of IntelliJ IDEA

An **IDE** (Integrated Development Environment) is an editor that also compiles, runs and debugs code and points out mistakes as you type.

1. Open IntelliJ → **New Project**.
2. Name: `java-basics`. Language: Java. Build system: IntelliJ (for now; Maven from Month 2). JDK: 21. Untick "Add sample code". Click **Create**.
3. On the left is the **Project** panel. Right-click the `src` folder → **New → Java Class** → type `Hello` → Enter.

Useful parts of the screen:

| Area | Use |
|---|---|
| Project panel (left) | Your files and folders |
| Editor (middle) | Where you type code |
| Green ▶ arrow next to `main` | Runs the program |
| Run window (bottom) | Shows output and errors |
| Red squiggly line | Compile error; hover to read it |
| Yellow highlight | Warning or suggestion; not an error |

Shortcuts worth learning on day one (Windows/Linux; Mac uses Cmd instead of Ctrl):

| Shortcut | Action |
|---|---|
| `psvm` + Tab | Types the `main` method for you |
| `sout` + Tab | Types `System.out.println();` |
| Ctrl + Space | Suggestions (autocomplete) |
| Alt + Enter | Quick fix for the error under the cursor (e.g. add import) |
| Ctrl + Alt + L | Format (indent) the code nicely |
| Ctrl + / | Comment or uncomment a line |
| Shift + F10 | Run again |
| Ctrl + D | Duplicate line |

### 1.4 Your first program, line by line

```java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello, I am becoming an automation tester!");
    }
}
```

Click the green arrow. The Run window shows:

```text
Hello, I am becoming an automation tester!

Process finished with exit code 0
```

"exit code 0" means the program finished without a crash.

| Piece | Meaning in plain words |
|---|---|
| `public class Hello` | "Here starts a class named Hello." Every Java program lives inside a class. `public` means other code can see it. |
| `{ ... }` after `Hello` | The body of the class: everything that belongs to it. Every `{` needs a matching `}`. |
| `public static void main(String[] args)` | The **entry point**. When you run the program, Java looks for exactly this line and starts there. You'll understand every word by Week 3; for now type it exactly. |
| `System.out.println(...)` | Print the text inside the brackets on the screen, then move to a new line. |
| `"Hello, ..."` | Text in double quotes is called a **String**. |
| `;` | End of a statement, like a full stop at the end of a sentence. |

**Rules you must not break:**

- Java is **case-sensitive**: `System` is correct, `system` is an error. `Main` and `main` are different.
- A `public class` named `Hello` must be in a file named exactly `Hello.java`.
- Every statement ends with `;`. Lines that open a block (`class`, `main`, `if`, loops) end with `{` instead.
- Brackets come in pairs: `( )`, `{ }`, `[ ]`, and quotes `" "`.

### 1.5 print, println, and special characters

```java
public class PrintDemo {
    public static void main(String[] args) {
        System.out.print("Test ");          // no new line after
        System.out.print("started");
        System.out.println();               // just a new line
        System.out.println("Line 1\nLine 2");   // \n = new line inside text
        System.out.println("Name:\tRavi");      // \t = tab space
        System.out.println("He said \"PASS\""); // \" = a quote inside text
        System.out.println("C:\\reports\\run1"); // \\ = one backslash (Windows paths!)
        System.out.println("Passed " + 45 + " of " + 50 + " tests");  // + joins text and numbers
    }
}
```

Output:

```text
Test started
Line 1
Line 2
Name:	Ravi
He said "PASS"
C:\reports\run1
Passed 45 of 50 tests
```

Think of `\` as a "special key" inside text: `\n` is like pressing **Enter**, `\t` is like pressing **Tab**, `\"` lets you type a quote. You'll use `\\` a lot for Windows file paths in tests.

:::note Later, not today: printf
You will also see `System.out.printf("Passed %d of %d%n", 45, 50);`. It is a fill-in-the-blanks form: each `%d` is a blank for a whole number. `%.2f` is a blank for a decimal with 2 places, `%s` for text, `%n` a new line. For Day 1, `println` with `+` is all you need; you will start using `printf` in the practice solutions.
:::

### 1.6 Comments

Comments are notes for humans; Java ignores them.

```java
// single-line comment

/* multi-line comment:
   useful to explain a block */

/**
 * Javadoc comment: describes a class or method.
 * IntelliJ shows it when you hover over the method.
 */
```

Write comments to explain **why**, not what. `// wait because the loader covers the button` is useful; `// click button` above `button.click()` is not.

### 1.7 Your first errors (and how to read them)

Making errors is normal. What matters is reading them calmly. Here are the ones every beginner meets on Day 1:

| You wrote | Error message | Fix |
|---|---|---|
| `System.out.println("Hi")` (no `;`) | `';' expected` | Add `;` at the end |
| `system.out.println("Hi");` | `package system does not exist` | Capital `S` in `System` |
| `System.out.printn("Hi");` | `cannot find symbol: method printn(String)` | Spell it `println` |
| `System.out.println("Hi);` | `unclosed string literal` | Close the quote |
| Missing `}` at the end | `reached end of file while parsing` | Add the missing `}` (Ctrl+Alt+L helps see structure) |
| Class `Hello` in file `hello.java` | `class Hello is public, should be declared in a file named Hello.java` | Rename file or class to match |
| `public static void Main(...)` | Runs nothing / "main method not found" | `main` must be lowercase |

**How to read any error:** look at the **first** error only (others are often caused by it), note the **line number**, read the message word by word, fix, and run again.

### Try it

:::task Day 1 · Try it
1. Print your name, city and years of testing experience on three lines using one `println` and `\n`.
2. Print this exactly: `File saved at "D:\qa\notes.txt"`.
3. Print `Build 142 passed 45 tests` by joining text with the numbers 142 and 45 using `+`.
4. Delete a semicolon on purpose, read the error, fix it. Do the same with a `}`.
:::

:::solution Day 1 · Try it
```java
public class Day1 {
    public static void main(String[] args) {
        System.out.println("Ravi\nAhmedabad\n2 years of testing");
        System.out.println("File saved at \"D:\\qa\\notes.txt\"");
        System.out.println("Build " + 142 + " passed " + 45 + " tests");
    }
}
```
:::

### Day 1 quiz

1. What does the compiler produce from a `.java` file?
2. Which one do you install to write Java: JDK, JRE or JVM?
3. What is wrong: `System.out.Println("ok");`?
4. What prints: `System.out.print("A"); System.out.println("B"); System.out.print("C");`?

:::solution Quiz answers
1. A `.class` file containing bytecode. 2. JDK. 3. `Println` must be `println` (case-sensitive). 4. `AB` on the first line, `C` on the second.
:::

## Week 1 · Day 2: Variables and data types

**Today's goal:** store values in variables, choose the right type, and convert between types.

### 2.1 What a variable is

A **variable** is a labelled box in memory that holds one value. The label is the variable's **name**, the kind of box is its **type**, and what's inside is its **value**.

```text
  int passed = 45;

  ┌──────────────┐
  │      45      │   ← value
  └──────────────┘
   type: int, name: passed
```

Three steps, often written together:

```java
int passed;          // 1. declare: create a box named passed that holds whole numbers
passed = 45;         // 2. assign: put 45 in the box
int failed = 5;      // declare + assign together (initialize)
passed = 46;         // the old value 45 is replaced by 46
int total = passed + failed;   // read the boxes, add, store result in a new box
System.out.println(total);     // 51
```

`=` in Java means **"store the right side into the left side"**, not "is equal to". Read `passed = passed + 1;` as "take passed, add 1, store it back in passed".

### 2.2 Naming rules and conventions

**Rules** (the compiler enforces):

- Letters, digits, `_` and `$` only; cannot start with a digit: `user1` ok, `1user` error.
- No spaces: `test case` error.
- Not a Java keyword: `class`, `int`, `public`, `new`, `if`, `for` and so on.
- Case-sensitive: `total` and `Total` are different variables.

**Conventions** (professionals follow):

| What | Style | Example |
|---|---|---|
| Variables, methods | camelCase | `loginButton`, `totalAmount`, `isDisplayed` |
| Classes | PascalCase | `LoginPage`, `BaseTest` |
| Constants | UPPER_SNAKE_CASE | `MAX_RETRY`, `BASE_URL` |
| Packages | lowercase | `pages`, `utils` |
| Booleans | start with is/has/can | `isLoggedIn`, `hasError` |

Choose names that explain themselves: `timeoutInSeconds` beats `t`.

### 2.3 The 8 primitive types and String

Java has **8 primitive types** (simple values) plus many **reference types** (objects), of which `String` is the one you'll use most.

| Type | Holds | Size | Range / example | Default (for fields) |
|---|---|---|---|---|
| `byte` | whole number | 1 byte | −128 to 127 | 0 |
| `short` | whole number | 2 bytes | −32,768 to 32,767 | 0 |
| `int` | whole number | 4 bytes | about ±2.1 billion | 0 |
| `long` | big whole number | 8 bytes | about ±9.2 × 10¹⁸, write `L`: `9876543210L` | 0L |
| `float` | decimal | 4 bytes | about 7 digits precision, write `f`: `3.14f` | 0.0f |
| `double` | decimal | 8 bytes | about 15 digits precision: `99.99` | 0.0 |
| `char` | one character | 2 bytes | `'A'`, `'7'`, `'@'` (single quotes) | `'\u0000'` |
| `boolean` | true/false | — | `true` or `false` | false |
| `String` (class) | text | varies | `"Swag Labs"` (double quotes) | null |

In practice you'll mostly use **int, long, double, boolean, char and String**.

```java
public class Types {
    public static void main(String[] args) {
        int testCount = 250;
        long durationMs = 7_200_000L;      // underscores make big numbers readable
        double price = 1299.50;
        boolean isProd = false;
        char grade = 'A';
        String browser = "chrome";

        System.out.println("Tests: " + testCount);
        System.out.println("Duration (min): " + durationMs / 60000);
        System.out.println("Price with GST: " + price * 1.18);
        System.out.println("Prod? " + isProd + ", grade " + grade + ", browser " + browser);
    }
}
```

:::warn Money and double
`System.out.println(0.1 + 0.2);` prints `0.30000000000000004`. Decimals are stored in binary and can't be exact. When comparing prices in tests, compare with a small tolerance (`Math.abs(a - b) < 0.001`) or use `BigDecimal`. TestNG's `Assert.assertEquals(actual, expected, 0.001)` does this for you.
:::

### 2.4 Constants with final, and var

```java
final int MAX_RETRY = 3;        // cannot be changed later
// MAX_RETRY = 5;               // error: cannot assign a value to final variable

var city = "Pune";              // Java 10+: type inferred as String
var count = 10;                 // inferred as int
```

Use `var` only when the type is obvious from the right side.

### 2.5 Type conversion (casting)

**Widening** (small to big) happens automatically, because nothing is lost:

```java
int i = 100;
long l = i;         // int -> long, automatic
double d = i;       // int -> double, becomes 100.0
```

**Narrowing** (big to small) needs an explicit **cast**, and can lose data:

```java
double avg = 92.87;
int rounded = (int) avg;          // 92: the decimal part is cut, not rounded
long big = 3_000_000_000L;
int broken = (int) big;           // -1294967296: overflow, wrong value!
int properlyRounded = (int) Math.round(avg);   // 93
```

Order of widening: `byte → short → int → long → float → double`, and `char → int`.

```java
char c = 'A';
int code = c;                     // 65 (character code)
char next = (char) (c + 1);       // 'B'
```

**Converting text to numbers and back** (you'll do this all the time with web page text):

```java
String countText = "42";                 // getText() always gives a String
int count = Integer.parseInt(countText);  // "42" -> 42
double amount = Double.parseDouble("1299.50");
boolean flag = Boolean.parseBoolean("true");
long id = Long.parseLong("9876543210");

String back = String.valueOf(count);      // 42 -> "42"
String alsoBack = "" + count;             // quick trick, same result
```

`Integer.parseInt("42 items")` crashes with `NumberFormatException`. Clean the text first (Day 10 shows how).

### 2.6 Common mistakes

| Code | Problem | Message |
|---|---|---|
| `int x = 10.5;` | double into int | `incompatible types: possible lossy conversion from double to int` |
| `String s = 'Hello';` | single quotes are for one char | `unclosed character literal` |
| `char c = "A";` | double quotes make a String | `incompatible types: String cannot be converted to char` |
| `int count; System.out.println(count);` | local variable not given a value | `variable count might not have been initialized` |
| `long l = 9876543210;` | number too big for int, missing `L` | `integer number too large` |
| `int x = 5; int x = 6;` | same name declared twice | `variable x is already defined` |

### Try it

:::task Day 2 · Try it
1. Store your name, age, salary (decimal) and "is automation learner" (boolean) in variables and print one sentence using all of them.
2. Given `String priceText = "2599";`, add 18% GST and print the total.
3. Cast `double score = 78.9;` to int, then round it properly. Print both.
4. Print the character code of `'a'` and the character that comes 3 places after it.
:::

:::solution Day 2 · Try it
```java
public class Day2 {
    public static void main(String[] args) {
        String name = "Priya";
        int age = 26;
        double salary = 420000.50;
        boolean isLearner = true;
        System.out.println(name + " (" + age + ") earns " + salary + ", learning automation: " + isLearner);

        String priceText = "2599";
        double total = Integer.parseInt(priceText) * 1.18;
        System.out.printf("Total with GST: %.2f%n", total);     // 3066.82

        double score = 78.9;
        System.out.println((int) score + " " + Math.round(score));  // 78 79

        char a = 'a';
        System.out.println((int) a + " " + (char) (a + 3));     // 97 d
    }
}
```
:::

### Day 2 quiz

1. Which type would you use for: number of test cases, a product price, a phone number, whether a checkbox is ticked, a page title?
2. What is the value of `(int) 9.99`?
3. Why does `long x = 5000000000;` fail?
4. What does `Integer.parseInt("12a")` do?

:::solution Quiz answers
1. int, double, String (or long; String is safer because of leading `+91` or zeros), boolean, String. 2. 9. 3. Without `L` the number is treated as an int literal, which is too large; write `5000000000L`. 4. Throws `NumberFormatException` at run time.
:::

## Week 1 · Day 3: Operators and expressions

**Today's goal:** calculate, compare and combine conditions correctly, including the tricky cases interviewers love.

### 3.1 Arithmetic operators

| Operator | Meaning | Example | Result |
|---|---|---|---|
| `+` | add | `7 + 2` | 9 |
| `-` | subtract | `7 - 2` | 5 |
| `*` | multiply | `7 * 2` | 14 |
| `/` | divide | `7 / 2` | **3** (int ÷ int = int) |
| `/` | divide | `7 / 2.0` | 3.5 |
| `%` | remainder (modulus) | `7 % 2` | 1 |

**Integer division** drops the decimal part. This causes real bugs in pass-percentage calculations:

```java
int passed = 45, total = 50;
System.out.println(passed / total * 100);          // 0   (45/50 = 0 first!)
System.out.println(passed * 100 / total);          // 90
System.out.println((double) passed / total * 100); // 90.0
```

**What `%` is useful for:**

```java
n % 2 == 0        // even number check
n % 10            // last digit of n (4521 % 10 = 1)
n / 10            // remove last digit (4521 / 10 = 452)
i % 3 == 0        // every 3rd item (e.g. take a screenshot every 3rd step)
```

### 3.2 Order of operations (precedence)

Same as school maths: brackets first, then `* / %`, then `+ -`, left to right.

```java
int a = 2 + 3 * 4;      // 14, not 20
int b = (2 + 3) * 4;    // 20
int c = 10 - 4 - 3;     // 3 (left to right)
int d = 20 / 2 * 5;     // 50 (left to right: 10 * 5)
```

When unsure, add brackets. Readable code beats clever code.

### 3.3 String concatenation traps

`+` adds numbers but **joins** text. Java evaluates left to right, and once a String is involved, everything after becomes text:

```java
System.out.println(1 + 2 + "3");      // "33"  (1+2=3, then "3"+"3")
System.out.println("1" + 2 + 3);      // "123"
System.out.println("1" + (2 + 3));    // "15"
System.out.println('A' + 'B');        // 131 (char codes 65+66 added as numbers!)
System.out.println("" + 'A' + 'B');   // "AB"
```

These four lines are a classic written-test question.

### 3.4 Assignment shortcuts and increment

```java
int x = 10;
x += 5;     // x = x + 5  -> 15
x -= 3;     // x = x - 3  -> 12
x *= 2;     // x = x * 2  -> 24
x /= 4;     // x = x / 4  -> 6
x %= 4;     // x = x % 4  -> 2
x++;        // x = x + 1  -> 3
x--;        // x = x - 1  -> 2
```

**Pre vs post increment** matters only when the value is used in the same expression:

```java
int i = 5;
int a = i++;    // a gets 5 (old value), then i becomes 6
int b = ++i;    // i becomes 7 first, then b gets 7
```

Trace table (write these on paper until it's natural):

| Step | Code | i after | a | b |
|---|---|---|---|---|
| 1 | `int i = 5;` | 5 | – | – |
| 2 | `int a = i++;` | 6 | 5 | – |
| 3 | `int b = ++i;` | 7 | 5 | 7 |

### 3.5 Comparison operators

They always give a `boolean` (`true` or `false`).

| Operator | Meaning | Example (x = 10) | Result |
|---|---|---|---|
| `==` | equal to | `x == 10` | true |
| `!=` | not equal to | `x != 10` | false |
| `>` `<` | greater / less | `x > 5` | true |
| `>=` `<=` | greater or equal / less or equal | `x <= 9` | false |

:::warn Never use == for Strings
`==` checks if two variables point to the **same object** in memory, not whether the text is the same. Use `a.equals(b)` for text. Day 10 explains why in detail. For numbers and booleans, `==` is correct.
:::

### 3.6 Logical operators

Combine conditions:

| Operator | Name | True when |
|---|---|---|
| `&&` | AND | both sides are true |
| `\|\|` | OR | at least one side is true |
| `!` | NOT | flips true ↔ false |

Truth table:

| A | B | A && B | A \|\| B | !A |
|---|---|---|---|---|
| true | true | true | true | false |
| true | false | false | true | false |
| false | true | false | true | true |
| false | false | false | false | true |

```java
int status = 200;
boolean isLoggedIn = true;
boolean ok = status == 200 && isLoggedIn;              // true
boolean authProblem = status == 401 || status == 403;  // false
boolean notFound = !(status == 200);                   // false
```

**Short-circuit:** with `&&`, if the left side is false Java doesn't check the right side; with `||`, if the left is true it skips the right. This protects you from crashes:

```java
String text = null;
if (text != null && text.contains("Welcome")) { ... }   // safe: right side skipped when null
```

### 3.7 Ternary operator

A one-line if/else that **returns a value**:

```java
String result = (passed == total) ? "ALL PASS" : "SOME FAILED";
int max = (a > b) ? a : b;
```

### 3.8 Useful Math methods

```java
Math.max(4, 9)        // 9
Math.min(4, 9)        // 4
Math.abs(-7.5)        // 7.5
Math.pow(2, 10)       // 1024.0
Math.sqrt(144)        // 12.0
Math.round(2.5)       // 3
Math.ceil(2.1)        // 3.0 (always up)
Math.floor(2.9)       // 2.0 (always down)
(int) (Math.random() * 100)   // random 0..99 (for random test data)
```

### Try it

:::task Day 3 · Try it
1. A cart has items costing 499, 1299 and 250. Print the subtotal, 10% discount, and final amount after discount plus 18% GST, with 2 decimals.
2. Given seconds = 3725, print it as `1 h 2 min 5 s` using `/` and `%`.
3. Predict, then check: `System.out.println(10 + 20 + "30" + 40 + 50);`
4. Write one boolean expression that is true if a user is an "eligible tester": experience ≥ 2 years AND (knows Java OR knows Python).
:::

:::solution Day 3 · Try it
```java
public class Day3 {
    public static void main(String[] args) {
        double subtotal = 499 + 1299 + 250;
        double discount = subtotal * 0.10;
        double finalAmt = (subtotal - discount) * 1.18;
        System.out.printf("Subtotal %.2f, discount %.2f, final %.2f%n", subtotal, discount, finalAmt);
        // Subtotal 2048.00, discount 204.80, final 2174.98

        int seconds = 3725;
        int h = seconds / 3600;
        int m = (seconds % 3600) / 60;
        int s = seconds % 60;
        System.out.println(h + " h " + m + " min " + s + " s");

        System.out.println(10 + 20 + "30" + 40 + 50);   // 30304050

        int years = 3; boolean java = false, python = true;
        boolean eligible = years >= 2 && (java || python);
        System.out.println(eligible);                    // true
    }
}
```
:::

### Day 3 quiz

1. `int r = 17 % 5;` → r = ? 2. `int x = 3; int y = x++ + ++x;` → y = ? (trace it) 3. What prints: `System.out.println("Sum: " + 5 + 5);`? 4. Why is `if (s != null && s.isEmpty())` safe but `if (s.isEmpty() && s != null)` not?

:::solution Quiz answers
1. 2. 2. `x++` gives 3 (x becomes 4), `++x` makes x 5 and gives 5, so y = 8. 3. `Sum: 55`. 4. With `&&` the left side runs first; checking `s.isEmpty()` when s is null throws `NullPointerException` before the null check happens.
:::

## Week 1 · Day 4: Taking input and building small calculators

**Today's goal:** read values typed by the user, and avoid the famous Scanner trap.

### 4.1 Scanner

```java
import java.util.Scanner;           // 1. tell Java where Scanner lives

public class InputDemo {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);     // 2. create a Scanner reading the keyboard

        System.out.print("Enter tester name: ");
        String name = sc.nextLine();             // reads the whole line
        System.out.print("Enter test cases executed: ");
        int executed = sc.nextInt();             // reads a whole number
        System.out.print("Enter test cases passed: ");
        int passed = sc.nextInt();

        double rate = passed * 100.0 / executed;
        System.out.printf("%s: pass rate %.2f%%%n", name, rate);
        sc.close();                              // 3. release the keyboard
    }
}
```

| Method | Reads |
|---|---|
| `nextLine()` | whole line of text, including spaces |
| `next()` | one word (stops at a space) |
| `nextInt()` | int |
| `nextDouble()` | double |
| `nextBoolean()` | true/false |
| `nextLong()` | long |

`import` tells Java which ready-made class you want. IntelliJ adds imports for you with **Alt+Enter**.

### 4.2 The nextInt / nextLine trap

```java
System.out.print("Age: ");
int age = sc.nextInt();          // you type 26 and press Enter
System.out.print("City: ");
String city = sc.nextLine();     // returns "" immediately!
```

Why: `nextInt()` reads `26` but leaves the **Enter key** (a newline) in the input. `nextLine()` then reads that empty line. Fix: call an extra `sc.nextLine();` after `nextInt()` to consume the leftover Enter, or read everything with `nextLine()` and convert with `Integer.parseInt(...)`.

```java
int age = Integer.parseInt(sc.nextLine());   // the clean way
String city = sc.nextLine();
```

If the user types `abc` where a number is expected, you get `InputMismatchException`. Day 25 shows how to handle such errors.

### Try it

:::task Day 4 · Try it
1. Ask for a product price and quantity, print the total with 18% GST.
2. Ask for temperature in Celsius, print Fahrenheit (F = C × 9/5 + 32). Watch out for integer division!
3. Ask for full name and age (in that order, age second) and print them. Then swap the order (age first) and fix the trap.
:::

:::solution Day 4 · Try it
```java
import java.util.Scanner;

public class Day4 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Price: ");
        double price = Double.parseDouble(sc.nextLine());
        System.out.print("Quantity: ");
        int qty = Integer.parseInt(sc.nextLine());
        System.out.printf("Total with GST: %.2f%n", price * qty * 1.18);

        System.out.print("Celsius: ");
        double c = Double.parseDouble(sc.nextLine());
        System.out.println("Fahrenheit: " + (c * 9 / 5 + 32));   // c is double, so no integer division

        System.out.print("Age: ");
        int age = sc.nextInt();
        sc.nextLine();                      // eat the leftover Enter
        System.out.print("Full name: ");
        String name = sc.nextLine();
        System.out.println(name + " is " + age);
        sc.close();
    }
}
```
:::

## Week 1 · Day 5: Decisions with if, else and switch

**Today's goal:** make the program choose different paths, the way your test cases have "if this, then that".

### 5.1 if

```java
int statusCode = 200;
if (statusCode == 200) {
    System.out.println("Request OK");
}
System.out.println("Done");     // always runs
```

Flow:

```text
        statusCode == 200 ?
          /          \
        true         false
         |             |
 print "Request OK"    |
          \           /
         print "Done"
```

### 5.2 if / else and the else-if ladder

```java
int marks = 72;
if (marks >= 90) {
    System.out.println("A");
} else if (marks >= 75) {
    System.out.println("B");
} else if (marks >= 60) {
    System.out.println("C");        // 72 lands here and the rest are skipped
} else {
    System.out.println("Needs improvement");
}
```

Java checks from top to bottom and runs **only the first** block whose condition is true. Order matters: if you checked `marks >= 60` first, a 95 would get "C".

### 5.3 Nested if

```java
boolean isLoggedIn = true;
int cartItems = 0;

if (isLoggedIn) {
    if (cartItems > 0) {
        System.out.println("Show Checkout button");
    } else {
        System.out.println("Show 'Your cart is empty'");
    }
} else {
    System.out.println("Redirect to login");
}
```

Too much nesting is hard to read; combining with `&&` often helps: `if (isLoggedIn && cartItems > 0)`.

### 5.4 Mistakes that compile but are wrong

```java
if (x > 5);                     // the ; ends the if! The block below always runs
{
    System.out.println("big");
}

if (x > 5)
    System.out.println("big");
    System.out.println("very big");   // NOT inside the if; always runs. Always use { }

boolean flag = false;
if (flag = true) { ... }        // assigns true, then the condition is true: always runs. Use ==
```

Rule: **always use braces** `{ }`, even for one line.

### 5.5 switch

When you compare one value against many fixed options, `switch` is cleaner than a long else-if ladder.

**Modern switch (Java 14+), recommended:**

```java
String browser = "firefox";
switch (browser) {
    case "chrome" -> System.out.println("Starting Chrome");
    case "firefox", "ff" -> System.out.println("Starting Firefox");   // two labels
    case "edge" -> System.out.println("Starting Edge");
    default -> System.out.println("Unknown, starting Chrome");
}

// switch can also return a value
int day = 6;
String type = switch (day) {
    case 1, 2, 3, 4, 5 -> "Weekday: run smoke suite";
    case 6, 7 -> "Weekend: run full regression";
    default -> "Invalid day";
};
```

**Old switch (you'll see it in older projects and interviews):**

```java
switch (browser) {
    case "chrome":
        System.out.println("Chrome");
        break;                       // without break, execution "falls through" to the next case!
    case "firefox":
        System.out.println("Firefox");
        break;
    default:
        System.out.println("Default");
}
```

`switch` works with `int`, `char`, `String`, `enum` (and their wrappers), not with `double` or `boolean`.

### Try it

:::task Day 5 · Try it
1. Given an HTTP status code, print: 2xx "Success", 3xx "Redirect", 4xx "Client error", 5xx "Server error", otherwise "Unknown". (Hint: `code / 100`.)
2. Electricity bill: first 100 units ₹5/unit, next 100 units ₹7/unit, above 200 ₹10/unit. Print the bill for 250 units (answer ₹1700).
3. Use a switch expression to convert a day number 1–7 to its name.
4. A login test: if username is empty print "Username is required"; else if password is empty print "Password is required"; else if both match `admin`/`admin123` print "Welcome"; else "Invalid credentials". Test all four paths.
:::

:::solution Day 5 · Try it
```java
public class Day5 {
    public static void main(String[] args) {
        int code = 404;
        switch (code / 100) {
            case 2 -> System.out.println("Success");
            case 3 -> System.out.println("Redirect");
            case 4 -> System.out.println("Client error");
            case 5 -> System.out.println("Server error");
            default -> System.out.println("Unknown");
        }

        int units = 250;
        double bill;
        if (units <= 100) bill = units * 5;
        else if (units <= 200) bill = 100 * 5 + (units - 100) * 7;
        else bill = 100 * 5 + 100 * 7 + (units - 200) * 10;
        System.out.println("Bill: " + bill);            // 1700.0

        int d = 3;
        String name = switch (d) {
            case 1 -> "Monday"; case 2 -> "Tuesday"; case 3 -> "Wednesday";
            case 4 -> "Thursday"; case 5 -> "Friday"; case 6 -> "Saturday"; case 7 -> "Sunday";
            default -> "Invalid";
        };
        System.out.println(name);

        String user = "admin", pass = "";
        if (user.isEmpty()) System.out.println("Username is required");
        else if (pass.isEmpty()) System.out.println("Password is required");
        else if (user.equals("admin") && pass.equals("admin123")) System.out.println("Welcome");
        else System.out.println("Invalid credentials");
    }
}
```
Change `user` and `pass` to reach each of the four messages. That's exactly how you'd design positive and negative test cases for this logic.
:::

## Week 1 · Day 6: Loops

**Today's goal:** repeat work without copy-pasting, and trace loops on paper.

### 6.1 Why loops

Printing "Running test 1" to "Running test 100" with 100 `println` lines is silly. A **loop** repeats a block while a condition is true. In automation you'll loop over products on a page, rows in a table, users in an Excel sheet, and retry attempts.

### 6.2 The for loop

```java
for (int i = 1; i <= 5; i++) {
    System.out.println("Running test " + i);
}
```

Anatomy: `for (start; condition; update)`.

1. **start** `int i = 1` runs once.
2. **condition** `i <= 5` is checked; if false, the loop ends.
3. The **body** runs.
4. **update** `i++` runs, then back to step 2.

Trace table:

| Check `i <= 5` | i | Printed |
|---|---|---|
| true | 1 | Running test 1 |
| true | 2 | Running test 2 |
| true | 3 | Running test 3 |
| true | 4 | Running test 4 |
| true | 5 | Running test 5 |
| false | 6 | (loop ends) |

Variations:

```java
for (int i = 10; i >= 1; i--) { ... }      // countdown
for (int i = 0; i <= 100; i += 10) { ... } // steps of 10
for (int i = 0; i < 3; i++) { ... }        // runs 3 times: 0, 1, 2 (the common style for indexes)
```

### 6.3 while and do-while

`while` checks the condition **before** each run; use it when you don't know the count in advance.

```java
int attempts = 0;
boolean pageLoaded = false;
while (!pageLoaded && attempts < 5) {
    attempts++;
    System.out.println("Checking page, attempt " + attempts);
    if (attempts == 3) pageLoaded = true;     // pretend it loaded on attempt 3
}
System.out.println("Loaded after " + attempts + " attempts");
```

`do-while` runs the body **at least once**, then checks:

```java
int choice;
do {
    System.out.println("1. Run smoke  2. Run regression  0. Exit");
    choice = 0;                 // in a real menu you'd read input here
} while (choice != 0);
```

| Loop | Checks condition | Use when |
|---|---|---|
| `for` | before each run | you know how many times |
| `while` | before each run | repeat until something happens |
| `do-while` | after each run | must run at least once (menus) |
| for-each | — | go through every item of an array/list (Day 9) |

### 6.4 break and continue

```java
for (int i = 1; i <= 10; i++) {
    if (i == 4) continue;    // skip the rest of this round, go to next i
    if (i == 8) break;       // leave the loop completely
    System.out.print(i + " ");
}
// 1 2 3 5 6 7
```

### 6.5 Nested loops

A loop inside a loop. The inner loop runs completely for **each** round of the outer loop.

```java
for (int row = 1; row <= 3; row++) {
    for (int col = 1; col <= 4; col++) {
        System.out.print(row + "" + col + " ");
    }
    System.out.println();
}
```

```text
11 12 13 14
21 22 23 24
31 32 33 34
```

This is how you'd read a web table: outer loop over rows, inner loop over cells.

### 6.6 Infinite loops

```java
int i = 1;
while (i <= 5) {
    System.out.println(i);
    // forgot i++  -> prints 1 forever
}
```

If your program never stops, press the red **Stop** square in IntelliJ. Always check: does something in the body move the loop towards its end?

### 6.7 Classic loop programs (explained)

**Sum of digits of 4521.** Idea: `% 10` gives the last digit, `/ 10` removes it.

```java
int num = 4521, sum = 0;
while (num > 0) {
    int digit = num % 10;
    sum += digit;
    num /= 10;
}
System.out.println(sum);    // 12
```

| num | digit | sum |
|---|---|---|
| 4521 | 1 | 1 |
| 452 | 2 | 3 |
| 45 | 5 | 8 |
| 4 | 4 | 12 |
| 0 | loop ends | |

**Reverse a number:** `rev = rev * 10 + digit`.

```java
int n = 1234, rev = 0;
while (n > 0) {
    rev = rev * 10 + n % 10;
    n /= 10;
}
System.out.println(rev);    // 4321
```

**Prime check:** a number is prime if nothing from 2 up to its square root divides it.

```java
int p = 29;
boolean isPrime = p > 1;
for (int i = 2; i * i <= p; i++) {
    if (p % i == 0) { isPrime = false; break; }
}
System.out.println(p + " is prime? " + isPrime);
```

**Fibonacci:** each number is the sum of the previous two.

```java
int a = 0, b = 1;
for (int i = 0; i < 10; i++) {
    System.out.print(a + " ");
    int next = a + b;
    a = b;
    b = next;
}
// 0 1 1 2 3 5 8 13 21 34
```

**Factorial:** 5! = 5 × 4 × 3 × 2 × 1 = 120. Use `long` because factorials grow fast.

```java
int n5 = 5; long fact = 1;
for (int i = 2; i <= n5; i++) fact *= i;
System.out.println(fact);   // 120
```

### 6.8 Pattern programs (asked in written tests)

```java
// Right triangle
for (int r = 1; r <= 4; r++) {
    for (int c = 1; c <= r; c++) System.out.print("* ");
    System.out.println();
}

// Pyramid
int rows = 4;
for (int r = 1; r <= rows; r++) {
    for (int s = 1; s <= rows - r; s++) System.out.print(" ");
    for (int c = 1; c <= r; c++) System.out.print("* ");
    System.out.println();
}

// Number triangle
for (int r = 1; r <= 4; r++) {
    for (int c = 1; c <= r; c++) System.out.print(c + " ");
    System.out.println();
}
```

```text
*                 *            1
* *              * *           1 2
* * *           * * *          1 2 3
* * * *        * * * *         1 2 3 4
```

The trick for any pattern: for each row, ask "how many spaces, then how many symbols?" and write one inner loop for each.

### Try it

:::task Day 6 · Try it
1. Print the multiplication table of 9 (9 x 1 = 9 … 9 x 10 = 90).
2. Print all even numbers from 1 to 50 on one line.
3. Count how many digits are in 908172 using a loop.
4. Print all primes between 1 and 50.
5. Check if 121 is a palindrome number (same reversed).
6. Print the inverted triangle (4 stars, then 3, 2, 1).
7. Armstrong numbers between 100 and 999 (sum of cubes of digits equals the number: 153, 370, 371, 407).
:::

:::solution Day 6 · Try it
```java
public class Day6 {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) System.out.println("9 x " + i + " = " + 9 * i);

        for (int i = 2; i <= 50; i += 2) System.out.print(i + " ");
        System.out.println();

        int n = 908172, digits = 0;
        while (n > 0) { digits++; n /= 10; }
        System.out.println("Digits: " + digits);          // 6

        for (int x = 2; x <= 50; x++) {
            boolean prime = true;
            for (int i = 2; i * i <= x; i++) if (x % i == 0) { prime = false; break; }
            if (prime) System.out.print(x + " ");
        }
        System.out.println();

        int orig = 121, t = orig, rev = 0;
        while (t > 0) { rev = rev * 10 + t % 10; t /= 10; }
        System.out.println(orig + " palindrome? " + (orig == rev));

        for (int r = 4; r >= 1; r--) {
            for (int c = 1; c <= r; c++) System.out.print("* ");
            System.out.println();
        }

        for (int num = 100; num <= 999; num++) {
            int a = num / 100, b = (num / 10) % 10, c = num % 10;
            if (a * a * a + b * b * b + c * c * c == num) System.out.print(num + " ");
        }
    }
}
```
:::

## Week 1 · Day 7: Debugging and Week 1 review

**Today's goal:** use the IntelliJ debugger to watch your program run step by step, then consolidate the week.

### 7.1 Why debugging matters for testers

When an automation test fails, you must find out **why**: wrong locator, wrong data, wrong expected value, timing. The debugger lets you pause the program at any line and look at every variable. Learning it now saves you hundreds of hours later.

### 7.2 Using the debugger

1. Click in the grey gutter left of a line number. A **red dot** (breakpoint) appears.
2. Click the **bug icon** (Debug) instead of Run.
3. The program pauses at the breakpoint. The **Variables** panel shows current values.
4. Buttons:

| Button | Key (Windows/Linux) | Meaning |
|---|---|---|
| Step Over | F8 | Run this line, go to the next one |
| Step Into | F7 | Go inside the method called on this line |
| Step Out | Shift+F8 | Finish this method and return |
| Resume | F9 | Run until the next breakpoint |
| Evaluate Expression | Alt+F8 | Type any expression to see its value now |

**Practice:** put a breakpoint inside the "sum of digits" loop and press F8 repeatedly, watching `num`, `digit` and `sum` change. Compare with the trace table in Day 6.

**Conditional breakpoint:** right-click the red dot and add a condition like `i == 37` to pause only in that round. Very useful when the 37th row of test data fails.

### 7.3 Week 1 practice tasks

:::task Week 1 tasks (do all 12)
1. Even or odd for a number read from the user.
2. Largest of three numbers (two ways: nested if, and `Math.max`).
3. Grade calculator with an else-if ladder (90+ A, 75+ B, 60+ C, 40+ D, else Fail).
4. Leap year: divisible by 4 and not by 100, or divisible by 400.
5. Sum of numbers from 1 to N with a loop; check against the formula N × (N + 1) / 2.
6. Count of even and odd digits in a number.
7. GCD of two numbers (repeatedly replace the bigger by the remainder).
8. Print the first N prime numbers.
9. Swap two numbers without a third variable.
10. Simple menu calculator: read two numbers and an operator (+ − × ÷), use switch, handle divide by zero.
11. Print a diamond of stars with 4 rows on top.
12. Test-report generator: read total, passed and skipped; compute failed and pass %; print "GREEN" if pass % ≥ 95, "AMBER" if ≥ 80, else "RED".
:::

:::solution Week 1 tasks 1–6
```java
public class Week1Part1 {
    public static void main(String[] args) {
        int n = 17;
        System.out.println(n % 2 == 0 ? "Even" : "Odd");

        int a = 12, b = 45, c = 30;
        if (a >= b && a >= c) System.out.println("Largest " + a);
        else if (b >= c) System.out.println("Largest " + b);
        else System.out.println("Largest " + c);
        System.out.println("Largest " + Math.max(a, Math.max(b, c)));

        int marks = 78;
        if (marks >= 90) System.out.println("A");
        else if (marks >= 75) System.out.println("B");
        else if (marks >= 60) System.out.println("C");
        else if (marks >= 40) System.out.println("D");
        else System.out.println("Fail");

        int year = 1900;
        boolean leap = (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;
        System.out.println(year + " leap? " + leap);          // false

        int N = 100, sum = 0;
        for (int i = 1; i <= N; i++) sum += i;
        System.out.println(sum + " = " + N * (N + 1) / 2);    // 5050 = 5050

        int num = 2468135, even = 0, odd = 0;
        while (num > 0) {
            if ((num % 10) % 2 == 0) even++; else odd++;
            num /= 10;
        }
        System.out.println("Even digits " + even + ", odd digits " + odd);   // 4 and 3
    }
}
```
:::

:::solution Week 1 tasks 7–12
```java
public class Week1Part2 {
    public static void main(String[] args) {
        int x = 48, y = 18;
        while (y != 0) { int r = x % y; x = y; y = r; }
        System.out.println("GCD " + x);                       // 6

        int count = 0, candidate = 2, wanted = 10;
        while (count < wanted) {
            boolean prime = true;
            for (int i = 2; i * i <= candidate; i++) if (candidate % i == 0) { prime = false; break; }
            if (prime) { System.out.print(candidate + " "); count++; }
            candidate++;
        }
        System.out.println();

        int p = 10, q = 20;
        p = p + q; q = p - q; p = p - q;
        System.out.println(p + " " + q);                      // 20 10

        double n1 = 20, n2 = 0; char op = '/';
        switch (op) {
            case '+' -> System.out.println(n1 + n2);
            case '-' -> System.out.println(n1 - n2);
            case '*' -> System.out.println(n1 * n2);
            case '/' -> System.out.println(n2 == 0 ? "Cannot divide by zero" : String.valueOf(n1 / n2));
            default -> System.out.println("Unknown operator");
        }

        int rows = 4;
        for (int r = 1; r <= rows; r++) {
            System.out.print(" ".repeat(rows - r));
            System.out.println("* ".repeat(r));
        }
        for (int r = rows - 1; r >= 1; r--) {
            System.out.print(" ".repeat(rows - r));
            System.out.println("* ".repeat(r));
        }

        int total = 120, passed = 110, skipped = 4;
        int failed = total - passed - skipped;
        double pct = passed * 100.0 / (total - skipped);
        String status = pct >= 95 ? "GREEN" : pct >= 80 ? "AMBER" : "RED";
        System.out.printf("Failed %d, pass %.1f%% -> %s%n", failed, pct, status);   // Failed 6, 94.8% AMBER
    }
}
```
:::

### Week 1 interview check

| Question | Answer |
|---|---|
| JDK vs JRE vs JVM? | Develop / run / execute bytecode; JDK ⊃ JRE ⊃ JVM |
| Why is Java platform independent? | Compiles to bytecode that any OS's JVM runs |
| Primitive types in Java? | byte, short, int, long, float, double, char, boolean |
| Is String primitive? | No, it's a class (reference type) |
| `int` vs `Integer`? | Primitive vs wrapper object (needed in collections, can be null) |
| `i++` vs `++i`? | Post: use then increase; pre: increase then use |
| `=` vs `==`? | Assign vs compare |
| `&&` vs `&`? | `&&` short-circuits; `&` always evaluates both (also bitwise) |
| `break` vs `continue`? | Leave loop / skip to next round |
| `while` vs `do-while`? | do-while runs at least once |
| What happens without `break` in an old switch? | Falls through to the next case |
