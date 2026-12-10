## Week 2 · Day 8: Methods

**Today's goal:** break programs into small reusable pieces, understand parameters, return values and the call stack.

### 8.1 Why methods

In manual testing you write "Login (see TC-01)" instead of repeating the login steps in 50 test cases. A **method** is the same: a named block of code you write once and **call** many times. In automation everything is a method: `login()`, `addToCart()`, `takeScreenshot()`, `waitForElement()`.

### 8.2 Anatomy of a method

```java
public static int add(int a, int b) {
    int sum = a + b;
    return sum;
}
```

| Part | Meaning |
|---|---|
| `public` | Access modifier: who can call it (Day 17) |
| `static` | Belongs to the class; call it without creating an object (Day 16). For now, methods called from `main` must be `static`. |
| `int` | **Return type**: the type of value it gives back. `void` means it gives nothing back. |
| `add` | Method name (camelCase, usually a verb) |
| `(int a, int b)` | **Parameters**: inputs the method needs |
| `{ ... }` | Method body |
| `return sum;` | Sends the value back to the caller and ends the method |

Calling it:

```java
public class Calc {
    public static int add(int a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        int r1 = add(2, 3);              // 2 and 3 are arguments
        int r2 = add(r1, 10);            // 15
        System.out.println(add(r2, 1));  // 16
    }
}
```

**Parameter vs argument:** parameters are the names in the definition (`a`, `b`); arguments are the actual values passed in the call (`2`, `3`).

### 8.3 Four shapes of methods

```java
// 1. no input, no output
static void printLine() {
    System.out.println("-----------------");
}

// 2. input, no output
static void printResult(String testName, boolean passed) {
    System.out.println(testName + " : " + (passed ? "PASS" : "FAIL"));
}

// 3. no input, output
static String currentEnv() {
    return "QA";
}

// 4. input and output
static double passPercent(int passed, int total) {
    if (total == 0) return 0;            // early return avoids divide by zero
    return passed * 100.0 / total;
}
```

A `void` method can use `return;` (without a value) to stop early.

### 8.4 What happens when a method is called: the call stack

```java
public class StackDemo {
    static int square(int n) {
        int result = n * n;
        return result;
    }
    static int sumOfSquares(int a, int b) {
        return square(a) + square(b);
    }
    public static void main(String[] args) {
        int total = sumOfSquares(3, 4);
        System.out.println(total);   // 25
    }
}
```

Each call gets its own "frame" with its own variables, stacked on top of the caller:

```text
step 1         step 2               step 3                     step 4
main           sumOfSquares(3,4)    square(3) -> returns 9      square(4) -> returns 16
               main                 sumOfSquares(3,4)           sumOfSquares(3,4) -> returns 25
                                    main                        main  (total = 25)
```

When a method returns, its frame and its local variables disappear. When you read an exception's **stack trace** later (Day 25), you're reading this stack from top to bottom.

### 8.5 Pass by value

Java always passes a **copy** of the value into the method.

```java
static void tryToChange(int x) {
    x = 100;                // changes only the copy
}

public static void main(String[] args) {
    int num = 5;
    tryToChange(num);
    System.out.println(num);   // still 5
}
```

For objects (arrays, lists), the copy is a copy of the **reference** (address), so the method can change the object's contents but not replace the caller's variable. Day 9 shows this with arrays.

### 8.6 Scope: where a variable lives

A variable exists only inside the `{ }` block where it's declared.

```java
static void demo() {
    int a = 1;                    // visible in the whole method
    if (a > 0) {
        int b = 2;                // visible only inside this if
        System.out.println(a + b);
    }
    // System.out.println(b);     // error: cannot find symbol b
    for (int i = 0; i < 3; i++) { }
    // System.out.println(i);     // error: i only lives inside the loop
}
```

Two different methods can each have a variable named `count`; they are unrelated.

### 8.7 Method overloading

Same method name, different parameter lists (number, type or order of parameters). Java picks the right one by the arguments.

```java
static int add(int a, int b) { return a + b; }
static int add(int a, int b, int c) { return a + b + c; }
static double add(double a, double b) { return a + b; }
static String add(String a, String b) { return a + b; }

add(1, 2);          // 3
add(1, 2, 3);       // 6
add(1.5, 2.5);      // 4.0
add("Test", "NG");  // "TestNG"
```

Changing **only** the return type is not overloading and won't compile. Selenium uses overloading everywhere: `sendKeys`, `Assert.assertEquals(int, int)`, `Assert.assertEquals(String, String)`, and so on.

### 8.8 Varargs

`...` lets a method accept any number of arguments (it receives them as an array):

```java
static int sumAll(int... nums) {
    int s = 0;
    for (int n : nums) s += n;
    return s;
}
sumAll();            // 0
sumAll(5);           // 5
sumAll(1, 2, 3, 4);  // 10
```

You'll see this in `sendKeys(CharSequence... keys)`.

### 8.9 Writing good methods

- One method, one job. `loginAndAddToCartAndCheckout()` should be three methods.
- Name it with a verb that says what it does: `isValidEmail`, `getCartCount`, `waitForLoader`.
- Keep it short (under ~20 lines as a guide).
- Return values instead of printing inside, so the caller decides what to do (tests assert on returned values).

### Try it

:::task Day 8 · Try it
1. Write `boolean isEven(int n)` and use it to print evens from 1 to 20.
2. Write `int max(int a, int b, int c)`.
3. Write `double gstAmount(double price, double ratePercent)` and an overload `gstAmount(double price)` that uses 18%.
4. Write `String grade(int marks)` returning A/B/C/D/Fail.
5. Write `boolean isPrime(int n)` and `void printPrimesUpTo(int limit)` that uses it.
6. Write `long factorial(int n)` with a loop.
:::

:::solution Day 8 · Try it
```java
public class Day8 {
    static boolean isEven(int n) { return n % 2 == 0; }

    static int max(int a, int b, int c) { return Math.max(a, Math.max(b, c)); }

    static double gstAmount(double price, double ratePercent) { return price * ratePercent / 100; }
    static double gstAmount(double price) { return gstAmount(price, 18); }   // reuse the other one

    static String grade(int marks) {
        if (marks >= 90) return "A";
        if (marks >= 75) return "B";       // no else needed: return already left the method
        if (marks >= 60) return "C";
        if (marks >= 40) return "D";
        return "Fail";
    }

    static boolean isPrime(int n) {
        if (n < 2) return false;
        for (int i = 2; i * i <= n; i++) if (n % i == 0) return false;
        return true;
    }

    static void printPrimesUpTo(int limit) {
        for (int i = 2; i <= limit; i++) if (isPrime(i)) System.out.print(i + " ");
        System.out.println();
    }

    static long factorial(int n) {
        long f = 1;
        for (int i = 2; i <= n; i++) f *= i;
        return f;
    }

    public static void main(String[] args) {
        for (int i = 1; i <= 20; i++) if (isEven(i)) System.out.print(i + " ");
        System.out.println();
        System.out.println(max(4, 19, 7));
        System.out.println(gstAmount(1000) + " " + gstAmount(1000, 5));   // 180.0 50.0
        System.out.println(grade(81));
        printPrimesUpTo(30);
        System.out.println(factorial(10));                                  // 3628800
    }
}
```
:::

## Week 2 · Day 9: Arrays

**Today's goal:** store many values of the same type, loop over them, and avoid index errors.

### 9.1 What an array is

An **array** is a fixed-size row of boxes of the same type, numbered from **0**.

```text
String[] browsers = {"chrome", "firefox", "edge"};

 index:    0          1          2
        ┌─────────┬──────────┬────────┐
        │ chrome  │ firefox  │ edge   │
        └─────────┴──────────┴────────┘
 browsers.length = 3     last index = length - 1 = 2
```

### 9.2 Creating arrays

```java
int[] scores = new int[5];               // 5 boxes, all 0
String[] names = new String[3];          // 3 boxes, all null
double[] prices = {499.0, 1299.0, 250.5}; // values given directly
boolean[] flags = new boolean[2];        // false, false

scores[0] = 90;                          // write
scores[4] = 75;
int first = scores[0];                   // read
System.out.println(scores.length);       // 5 (length is a property, no brackets)
```

**Default values:** numbers 0, boolean false, char `'\u0000'`, objects (like String) `null`.

**Size is fixed.** You can't add a 6th box to `scores`. When you need a growing list, use `ArrayList` (Day 22).

### 9.3 Looping over arrays

```java
String[] browsers = {"chrome", "firefox", "edge"};

// classic for: when you need the index
for (int i = 0; i < browsers.length; i++) {
    System.out.println(i + ": " + browsers[i]);
}

// for-each: when you only need each value
for (String b : browsers) {
    System.out.println("Run tests on " + b);
}

// backwards
for (int i = browsers.length - 1; i >= 0; i--) {
    System.out.println(browsers[i]);
}
```

Read the for-each as "for each String `b` in `browsers`". You can't get the index or change the array's slots with for-each.

### 9.4 The most common array error

```java
int[] a = {10, 20, 30};
System.out.println(a[3]);
```

```text
Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3
	at Demo.main(Demo.java:4)
```

Valid indexes are 0 to `length - 1`. A loop with `i <= a.length` (instead of `<`) causes this. Off-by-one errors are the most common loop bug.

### 9.5 Common array algorithms

```java
int[] nums = {34, 7, 89, 12, 56};

// sum and average
int sum = 0;
for (int n : nums) sum += n;
double avg = (double) sum / nums.length;

// max and min
int max = nums[0], min = nums[0];
for (int n : nums) {
    if (n > max) max = n;
    if (n < min) min = n;
}

// search: is 12 present, at which index?
int foundAt = -1;
for (int i = 0; i < nums.length; i++) {
    if (nums[i] == 12) { foundAt = i; break; }
}

// count values above 30
int count = 0;
for (int n : nums) if (n > 30) count++;

// reverse in place (swap ends moving inwards)
for (int i = 0, j = nums.length - 1; i < j; i++, j--) {
    int t = nums[i]; nums[i] = nums[j]; nums[j] = t;
}
```

### 9.6 The Arrays helper class

```java
import java.util.Arrays;

int[] a = {5, 2, 9, 1, 7};
System.out.println(a);                    // [I@1b6d3586  (memory address, not useful!)
System.out.println(Arrays.toString(a));   // [5, 2, 9, 1, 7]
Arrays.sort(a);                           // [1, 2, 5, 7, 9]
int pos = Arrays.binarySearch(a, 7);      // 3 (only on sorted arrays)
int[] copy = Arrays.copyOf(a, a.length);
boolean same = Arrays.equals(a, copy);    // true
Arrays.fill(a, 0);                        // [0, 0, 0, 0, 0]

String[] names = {"Ravi", "amit", "Priya"};
Arrays.sort(names);                       // [Priya, Ravi, amit]  (capital letters sort first)
Arrays.sort(names, String.CASE_INSENSITIVE_ORDER);   // [amit, Priya, Ravi]
```

### 9.7 Arrays and methods

```java
static int sum(int[] arr) {
    int s = 0;
    for (int n : arr) s += n;
    return s;
}

static void doubleAll(int[] arr) {
    for (int i = 0; i < arr.length; i++) arr[i] *= 2;   // changes the caller's array!
}

static int[] firstN(int n) {             // returning an array
    int[] out = new int[n];
    for (int i = 0; i < n; i++) out[i] = i + 1;
    return out;
}

public static void main(String[] args) {
    int[] data = {1, 2, 3};
    doubleAll(data);
    System.out.println(Arrays.toString(data));   // [2, 4, 6]
}
```

Why did `doubleAll` change `data` when Day 8 said Java passes copies? The variable `data` holds a **reference** (an address) to the array. The method gets a copy of that address, which points to the **same** array in memory.

```text
 main:       data ─────┐
                       ▼
                   ┌───┬───┬───┐
                   │ 2 │ 4 │ 6 │   one array in memory (the heap)
                   └───┴───┴───┘
                       ▲
 doubleAll:  arr ──────┘
```

### 9.8 Two-dimensional arrays

An array of arrays: rows and columns, like a table or an Excel sheet.

```java
String[][] users = {
    {"standard_user", "secret_sauce", "pass"},
    {"locked_out_user", "secret_sauce", "fail"},
    {"", "", "fail"}
};

System.out.println(users.length);        // 3 rows
System.out.println(users[0].length);     // 3 columns in row 0
System.out.println(users[1][0]);         // locked_out_user

for (int r = 0; r < users.length; r++) {
    for (int c = 0; c < users[r].length; c++) {
        System.out.print("[" + users[r][c] + "] ");
    }
    System.out.println();
}
```

This exact shape, `Object[][]`, is what TestNG's `@DataProvider` returns to run one test with many rows of data (Month 3). You are already learning data-driven testing.

### 9.9 main's String[] args

`main(String[] args)` receives an array of words typed after the program name. In IntelliJ: Run → Edit Configurations → Program arguments: `chrome QA`.

```java
public static void main(String[] args) {
    String browser = args.length > 0 ? args[0] : "chrome";
    System.out.println("Browser: " + browser);
}
```

### Try it

:::task Day 9 · Try it
1. Store 7 daily test-execution counts in an array; print the total, average, best and worst day.
2. Find the second largest **distinct** number in `{34, 7, 89, 12, 89, 56}` (answer 56).
3. Count how many times 5 appears in `{5, 1, 5, 2, 5, 3}`.
4. Merge `{1, 3, 5}` and `{2, 4, 6}` into one sorted array.
5. Find the missing number in `{1, 2, 4, 5, 6}` (numbers 1–6).
6. Move all zeros to the end: `{0, 1, 0, 3, 12}` → `{1, 3, 12, 0, 0}`.
7. Print the sum of each row and each column of a 3 × 3 matrix.
8. Bubble sort `{5, 2, 9, 1, 7}` by hand (no `Arrays.sort`).
:::

:::solution Day 9 · Try it
```java
import java.util.Arrays;

public class Day9 {
    public static void main(String[] args) {
        int[] runs = {120, 95, 143, 110, 80, 60, 150};
        int total = 0, best = runs[0], worst = runs[0];
        for (int r : runs) { total += r; best = Math.max(best, r); worst = Math.min(worst, r); }
        System.out.printf("Total %d, avg %.1f, best %d, worst %d%n", total, total / 7.0, best, worst);

        int[] a = {34, 7, 89, 12, 89, 56};
        int first = Integer.MIN_VALUE, second = Integer.MIN_VALUE;
        for (int n : a) {
            if (n > first) { second = first; first = n; }
            else if (n > second && n != first) second = n;
        }
        System.out.println("Second largest: " + second);

        int fives = 0;
        for (int n : new int[]{5, 1, 5, 2, 5, 3}) if (n == 5) fives++;
        System.out.println("Fives: " + fives);

        int[] x = {1, 3, 5}, y = {2, 4, 6};
        int[] merged = new int[x.length + y.length];
        for (int i = 0; i < x.length; i++) merged[i] = x[i];
        for (int i = 0; i < y.length; i++) merged[x.length + i] = y[i];
        Arrays.sort(merged);
        System.out.println(Arrays.toString(merged));

        int[] partial = {1, 2, 4, 5, 6};
        int n = 6, expected = n * (n + 1) / 2, actual = 0;
        for (int v : partial) actual += v;
        System.out.println("Missing: " + (expected - actual));        // 3

        int[] z = {0, 1, 0, 3, 12};
        int pos = 0;
        for (int v : z) if (v != 0) z[pos++] = v;     // copy non-zeros forward
        while (pos < z.length) z[pos++] = 0;           // fill the rest with zeros
        System.out.println(Arrays.toString(z));

        int[][] m = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
        for (int r = 0; r < 3; r++) {
            int rs = 0;
            for (int c = 0; c < 3; c++) rs += m[r][c];
            System.out.println("Row " + r + " sum " + rs);
        }
        for (int c = 0; c < 3; c++) {
            int cs = 0;
            for (int r = 0; r < 3; r++) cs += m[r][c];
            System.out.println("Col " + c + " sum " + cs);
        }

        int[] b = {5, 2, 9, 1, 7};
        for (int i = 0; i < b.length - 1; i++) {
            for (int j = 0; j < b.length - 1 - i; j++) {
                if (b[j] > b[j + 1]) { int t = b[j]; b[j] = b[j + 1]; b[j + 1] = t; }
            }
        }
        System.out.println(Arrays.toString(b));
    }
}
```
**How bubble sort works:** in each pass, neighbours are compared and swapped if out of order, so the biggest value "bubbles" to the end. After pass 1 the last slot is final, so each pass checks one fewer element (`- i`).
:::

## Week 2 · Day 10: Strings, part 1: how Strings really work

**Today's goal:** understand String objects, the String pool, immutability and correct comparison. These four ideas are asked in almost every Java interview for testers.

### 10.1 Strings are objects

`String` is a class, not a primitive. A String variable holds a **reference** to a String object that stores the characters.

```java
String title = "Swag Labs";
```

```text
 title ──────►  "Swag Labs"   (String object)
```

### 10.2 Two ways to create a String and the String pool

```java
String a = "Login";               // literal
String b = "Login";               // literal with same text
String c = new String("Login");   // forces a new object
```

Java keeps literals in a special memory area called the **String pool**. When you write the same literal twice, Java reuses the same object to save memory. `new String(...)` always creates a separate object outside the pool.

```text
 String pool:                     Heap (outside pool):
 a ──►┐                          c ──► "Login"  (a different object)
 b ──►┴► "Login"
```

```java
System.out.println(a == b);        // true: same object in the pool
System.out.println(a == c);        // false: different objects
System.out.println(a.equals(c));   // true: same characters
```

### 10.3 Comparing Strings correctly

| Method | Checks | Example |
|---|---|---|
| `a == b` | same object (reference) | almost never what you want for text |
| `a.equals(b)` | same characters, case-sensitive | `"Login".equals("Login")` true |
| `a.equalsIgnoreCase(b)` | same characters, any case | `"LOGIN".equalsIgnoreCase("login")` true |
| `a.compareTo(b)` | dictionary order: negative, 0, positive | `"apple".compareTo("banana")` < 0 |
| `a.contains(b)` | b appears inside a | `"Welcome Ravi".contains("Ravi")` |

Text read from a web page is created at run time (not a literal), so `==` with it will usually be **false** even if the text matches. Always use `equals`.

**Null-safe comparison:** if `actual` might be null, put the known value first:

```java
String actual = null;
// actual.equals("PASS")      -> NullPointerException
"PASS".equals(actual);        // false, no crash
java.util.Objects.equals(actual, "PASS");   // also null-safe
```

### 10.4 Immutability: Strings never change

Once created, a String object can't be changed. Methods like `toUpperCase()` or `replace()` **return a new String**; the original stays the same.

```java
String s = "selenium";
s.toUpperCase();                 // creates "SELENIUM" and throws it away
System.out.println(s);           // selenium
s = s.toUpperCase();             // keep the new String by assigning it
System.out.println(s);           // SELENIUM
```

```text
 before:  s ──► "selenium"
 after:   s ──► "SELENIUM"     "selenium" still exists, now unused (garbage collected later)
```

**Why Java made Strings immutable** (interview answer): they can be safely shared from the pool; they're safe to use as HashMap keys (their hash code never changes); they're thread-safe; and security-sensitive values like file paths and URLs can't be changed by other code after being checked.

### 10.5 The cost of immutability: building Strings in loops

```java
String report = "";
for (int i = 1; i <= 1000; i++) {
    report += "Test " + i + " PASS\n";      // creates a new String every round: slow
}
```

Use `StringBuilder` (Day 11) when joining many pieces in a loop.

### 10.6 Empty, blank and null

```java
String a = "";        // empty: a String with 0 characters
String b = "   ";     // blank: only spaces
String c = null;      // no String at all

a.isEmpty();          // true
b.isEmpty();          // false
b.isBlank();          // true (Java 11+)
c.isEmpty();          // NullPointerException!
```

Safe check for "has real text": `s != null && !s.isBlank()`.

### Try it

:::task Day 10 · Try it
Predict each output first, then run:
```java
String s1 = "QA";
String s2 = "QA";
String s3 = new String("QA");
String s4 = s3.intern();          // returns the pool version
System.out.println(s1 == s2);
System.out.println(s1 == s3);
System.out.println(s1 == s4);
System.out.println(s1.equals(s3));
String t = "test";
t.concat("ng");
System.out.println(t);
t = t.concat("ng");
System.out.println(t);
```
:::

:::solution Day 10 · Try it
`true`, `false`, `true`, `true`, `test`, `testng`. `intern()` returns the pooled object with the same text; `concat` returns a new String that is lost unless assigned.
:::

## Week 2 · Day 11: Strings, part 2: every method you need, and StringBuilder

**Today's goal:** clean, search, cut and build text: the daily work of verifying web pages.

### 11.1 String methods reference

Assume `String s = "  Welcome, Priya! Order #4521 confirmed  ";`

| Method | Returns | Example result |
|---|---|---|
| `length()` | number of characters | 41 |
| `charAt(i)` | character at index i | `s.trim().charAt(0)` → `'W'` |
| `trim()` / `strip()` | removes spaces at both ends | `"Welcome, Priya! Order #4521 confirmed"` |
| `toUpperCase()` / `toLowerCase()` | changed case | `"  WELCOME, ..."` |
| `contains(x)` | true/false | `s.contains("confirmed")` → true |
| `startsWith(x)` / `endsWith(x)` | true/false | `s.trim().endsWith("confirmed")` → true |
| `indexOf(x)` | first position of x, or −1 | `s.indexOf("#")` → 23 |
| `lastIndexOf(x)` | last position, or −1 | |
| `substring(a)` | from a to end | `"automation".substring(4)` → `"mation"` |
| `substring(a, b)` | from a up to **but not including** b | `"automation".substring(0, 4)` → `"auto"` |
| `replace(a, b)` | all a replaced by b | `"a-b-c".replace("-", "/")` → `"a/b/c"` |
| `replaceAll(regex, b)` | regex replace | `"Rs. 1,299".replaceAll("[^0-9]", "")` → `"1299"` |
| `split(regex)` | String[] | `"a,b,c".split(",")` → `[a, b, c]` |
| `equals` / `equalsIgnoreCase` | true/false | |
| `isEmpty()` / `isBlank()` | true/false | |
| `toCharArray()` | char[] | `"abc"` → `['a','b','c']` |
| `String.valueOf(x)` | x as text | `String.valueOf(42)` → `"42"` |
| `String.join(sep, items)` | joined text | `String.join(", ", "a", "b")` → `"a, b"` |
| `repeat(n)` | repeated text | `"ab".repeat(3)` → `"ababab"` |
| `matches(regex)` | true if whole String matches | `"12345".matches("\\d+")` → true |
| `format(...)` | formatted text | `String.format("%.2f", 3.14159)` → `"3.14"` |

### 11.2 Extracting values from page text (real tester problems)

```java
public class Extract {
    public static void main(String[] args) {
        // 1. Number from "Showing 1-10 of 245 results"
        String msg = "Showing 1-10 of 245 results";
        int total = Integer.parseInt(msg.substring(msg.indexOf("of ") + 3, msg.indexOf(" results")));
        System.out.println(total);                          // 245

        // 2. Price from "$29.99"
        double price = Double.parseDouble("$29.99".replace("$", ""));

        // 3. Indian price "₹1,29,999.00" -> 129999.0
        double inr = Double.parseDouble("₹1,29,999.00".replaceAll("[^0-9.]", ""));

        // 4. Order id after '#'
        String conf = "Thank you! Your order #ORD-88213 is confirmed.";
        String orderId = conf.split("#")[1].split(" ")[0];  // ORD-88213

        // 5. Item total from "Item total: $39.98"
        String label = "Item total: $39.98";
        double itemTotal = Double.parseDouble(label.substring(label.indexOf('$') + 1));

        // 6. Last word
        String full = "Sauce Labs Bike Light";
        String last = full.substring(full.lastIndexOf(' ') + 1);  // Light

        // 7. Words with extra spaces
        String messy = "  QA   is    fun ";
        String[] words = messy.trim().split("\\s+");          // [QA, is, fun]

        System.out.println(price + " " + inr + " " + orderId + " " + itemTotal + " " + last + " " + words.length);
    }
}
```

**Regex basics you need:** `\\d` digit, `\\s` whitespace, `+` one or more, `*` zero or more, `[^0-9]` anything that is not a digit, `.` any character. In Java Strings you write `\\` to mean one backslash.

### 11.3 Characters and the Character class

```java
char ch = 'a';
Character.isLetter(ch);        // true
Character.isDigit('7');        // true
Character.isWhitespace(' ');   // true
Character.isUpperCase('Q');    // true
Character.toUpperCase('q');    // 'Q'
int code = 'A';                // 65; 'a' is 97; '0' is 48
int digitValue = '7' - '0';    // 7 (char to its number value)
```

### 11.4 StringBuilder

A **mutable** (changeable) sequence of characters. Use it when building text step by step.

```java
StringBuilder sb = new StringBuilder();
sb.append("Report").append('\n');
for (int i = 1; i <= 3; i++) {
    sb.append("Test ").append(i).append(": PASS\n");
}
sb.insert(0, "== ");               // insert at a position
sb.reverse();                      // reverses in place
sb.reverse();                      // back again
sb.deleteCharAt(sb.length() - 1);  // remove last '\n'
sb.replace(0, 3, "");              // remove "== "
System.out.println(sb.toString());
System.out.println(sb.length());
```

| | String | StringBuilder | StringBuffer |
|---|---|---|---|
| Changeable? | No (immutable) | Yes | Yes |
| Thread-safe? | Yes (immutable) | No | Yes (synchronized) |
| Speed for many changes | Slow | Fast | A little slower than StringBuilder |
| Use | Most text | Building text in one thread | Building text shared between threads (rare) |

### Try it

:::task Day 11 · Try it
1. From `"Welcome back, Ravi Kumar!"` extract `"Ravi Kumar"`.
2. Check whether an email has exactly one `@`, something before it, and a `.` after it.
3. Mask a mobile number: `"9876543210"` → `"******3210"`.
4. Convert `"selenium web driver"` to `"Selenium Web Driver"`.
5. Count uppercase letters, lowercase letters, digits and special characters in `"Test@123 Pass"`.
6. Check whether a password is strong: at least 8 chars, one uppercase, one lowercase, one digit, one special.
7. From `"2025-03-15"` print `"15/03/2025"`.
:::

:::solution Day 11 · Try it
```java
public class Day11 {
    static boolean isValidEmail(String e) {
        int at = e.indexOf('@');
        if (at <= 0 || at != e.lastIndexOf('@')) return false;
        int dot = e.indexOf('.', at);
        return dot > at + 1 && dot < e.length() - 1;
    }

    static String capitalizeWords(String s) {
        StringBuilder sb = new StringBuilder();
        for (String w : s.trim().split("\\s+")) {
            sb.append(Character.toUpperCase(w.charAt(0))).append(w.substring(1).toLowerCase()).append(' ');
        }
        return sb.toString().trim();
    }

    static boolean isStrong(String p) {
        if (p.length() < 8) return false;
        boolean up = false, low = false, dig = false, spec = false;
        for (char c : p.toCharArray()) {
            if (Character.isUpperCase(c)) up = true;
            else if (Character.isLowerCase(c)) low = true;
            else if (Character.isDigit(c)) dig = true;
            else spec = true;
        }
        return up && low && dig && spec;
    }

    public static void main(String[] args) {
        String greet = "Welcome back, Ravi Kumar!";
        System.out.println(greet.substring(greet.indexOf(", ") + 2, greet.indexOf('!')));

        System.out.println(isValidEmail("qa@shop.in") + " " + isValidEmail("qa@@shop.in"));

        String mob = "9876543210";
        System.out.println("*".repeat(mob.length() - 4) + mob.substring(mob.length() - 4));

        System.out.println(capitalizeWords("selenium web driver"));

        int up = 0, low = 0, dig = 0, spec = 0;
        for (char c : "Test@123 Pass".toCharArray()) {
            if (Character.isUpperCase(c)) up++;
            else if (Character.isLowerCase(c)) low++;
            else if (Character.isDigit(c)) dig++;
            else if (!Character.isWhitespace(c)) spec++;
        }
        System.out.println(up + " " + low + " " + dig + " " + spec);   // 2 6 3 1

        System.out.println(isStrong("Test@1234") + " " + isStrong("test1234"));

        String[] parts = "2025-03-15".split("-");
        System.out.println(parts[2] + "/" + parts[1] + "/" + parts[0]);
    }
}
```
:::

## Week 2 · Day 12: Wrapper classes, autoboxing and number parsing

**Today's goal:** understand `Integer` vs `int`, needed for collections and for reading numbers from web pages and files.

### 12.1 Wrapper classes

Each primitive has an object version, called a **wrapper class**:

| Primitive | Wrapper |
|---|---|
| int | Integer |
| long | Long |
| double | Double |
| boolean | Boolean |
| char | Character |
| byte, short, float | Byte, Short, Float |

Why they exist: collections like `ArrayList` can only hold **objects**, so `ArrayList<int>` is not allowed; you write `ArrayList<Integer>`. Wrappers also can be `null` (useful for "no value yet") and carry helper methods.

### 12.2 Autoboxing and unboxing

Java converts automatically between primitive and wrapper:

```java
Integer boxed = 42;          // autoboxing: int -> Integer
int plain = boxed;           // unboxing: Integer -> int

Integer missing = null;
int crash = missing;         // NullPointerException: can't unbox null
```

### 12.3 Useful wrapper methods

```java
Integer.parseInt("123");          // String -> int
Integer.valueOf("123");           // String -> Integer
Integer.toString(123);            // int -> String
Integer.MAX_VALUE;                // 2147483647
Integer.MIN_VALUE;                // -2147483648
Integer.compare(5, 9);            // negative
Double.parseDouble("3.5");
Boolean.parseBoolean("TRUE");     // true (case-insensitive)
Character.getNumericValue('8');   // 8
```

### 12.4 Comparing wrappers: another == trap

```java
Integer a = 127, b = 127;
System.out.println(a == b);       // true  (Java caches -128..127)
Integer c = 128, d = 128;
System.out.println(c == d);       // false (different objects!)
System.out.println(c.equals(d));  // true
```

Same lesson as Strings: compare objects with `equals`.

### 12.5 Integer overflow

```java
int big = Integer.MAX_VALUE;
System.out.println(big + 1);      // -2147483648 (wraps around silently!)
long safe = (long) big + 1;       // 2147483648
```

Use `long` for milliseconds, file sizes, large IDs and factorials.

## Week 2 · Day 13: Recursion and the classic String programs

**Today's goal:** understand recursion (asked in interviews) and master the String programs every Indian QA interview asks.

### 13.1 Recursion

A method that calls itself, with a **base case** that stops it.

```java
static long factorial(int n) {
    if (n <= 1) return 1;            // base case
    return n * factorial(n - 1);     // recursive case
}
```

```text
factorial(4)
 = 4 * factorial(3)
       = 3 * factorial(2)
             = 2 * factorial(1)
                   = 1            (base case)
             = 2
       = 6
 = 24
```

Without a base case, the calls never stop and you get `StackOverflowError`. In test automation recursion is rare (it appears in walking nested folders or JSON), but it's a common written-test question.

```java
static int fib(int n) { return n < 2 ? n : fib(n - 1) + fib(n - 2); }
static String reverse(String s) { return s.isEmpty() ? s : reverse(s.substring(1)) + s.charAt(0); }
static int sumDigits(int n) { return n == 0 ? 0 : n % 10 + sumDigits(n / 10); }
```

### 13.2 The String program set (with explanations)

**1. Reverse a string, three ways**

```java
String s = "automation";

// a) loop from the end
String r1 = "";
for (int i = s.length() - 1; i >= 0; i--) r1 += s.charAt(i);

// b) StringBuilder
String r2 = new StringBuilder(s).reverse().toString();

// c) char array, swap ends
char[] c = s.toCharArray();
for (int i = 0, j = c.length - 1; i < j; i++, j--) { char t = c[i]; c[i] = c[j]; c[j] = t; }
String r3 = new String(c);
```

**2. Palindrome** (reads the same backwards). Compare characters from both ends moving inward; stop at the first mismatch.

```java
static boolean isPalindrome(String s) {
    String x = s.replaceAll("[^A-Za-z0-9]", "").toLowerCase();   // ignore spaces/punctuation/case
    for (int i = 0, j = x.length() - 1; i < j; i++, j--) {
        if (x.charAt(i) != x.charAt(j)) return false;
    }
    return true;
}
// isPalindrome("Madam")  true;  isPalindrome("A man, a plan, a canal: Panama") true
```

**3. Count vowels and consonants**

```java
int v = 0, cons = 0;
for (char ch : "Selenium WebDriver".toLowerCase().toCharArray()) {
    if (ch >= 'a' && ch <= 'z') {
        if ("aeiou".indexOf(ch) >= 0) v++; else cons++;
    }
}
```

**4. Character frequency without collections** (an array of 26 counters, one per letter):

```java
int[] freq = new int[26];
for (char ch : "automation".toCharArray()) freq[ch - 'a']++;
for (int i = 0; i < 26; i++) if (freq[i] > 0) System.out.print((char) ('a' + i) + "=" + freq[i] + " ");
// a=2 i=1 m=1 n=1 o=2 t=2 u=1
```

(With a `HashMap` this becomes easier: Day 23.)

**5. Duplicate characters**

```java
String w = "programming";
for (int i = 0; i < w.length(); i++) {
    char ch = w.charAt(i);
    if (w.indexOf(ch) != i) continue;                    // print each char once
    if (w.indexOf(ch) != w.lastIndexOf(ch)) System.out.print(ch + " ");
}
// r g m
```

**6. Reverse each word / reverse word order**

```java
String sentence = "I love testing";
StringBuilder each = new StringBuilder();
for (String word : sentence.split(" ")) each.append(new StringBuilder(word).reverse()).append(" ");
System.out.println(each.toString().trim());          // I evol gnitset

String[] words = sentence.split(" ");
StringBuilder order = new StringBuilder();
for (int i = words.length - 1; i >= 0; i--) order.append(words[i]).append(i > 0 ? " " : "");
System.out.println(order);                            // testing love I
```

**7. Anagram** (same letters, different order): sort both and compare.

```java
char[] a1 = "listen".toCharArray(), a2 = "silent".toCharArray();
java.util.Arrays.sort(a1); java.util.Arrays.sort(a2);
System.out.println(java.util.Arrays.equals(a1, a2));  // true
```

**8. Remove spaces / remove duplicates / keep only digits**

```java
"a b  c".replaceAll("\\s", "");                      // "abc"
"Ph: +91 98765-43210".replaceAll("[^0-9]", "");      // "919876543210"

StringBuilder unique = new StringBuilder();
for (char ch : "programming".toCharArray()) if (unique.indexOf(String.valueOf(ch)) == -1) unique.append(ch);
System.out.println(unique);                           // progamin
```

**9. First non-repeated character**

```java
String str = "swiss";
for (char ch : str.toCharArray()) {
    if (str.indexOf(ch) == str.lastIndexOf(ch)) { System.out.println(ch); break; }   // w
}
```

**10. Count occurrences of a word**

```java
String text = "test the test plan and test it";
int count = 0, from = 0;
while ((from = text.indexOf("test", from)) != -1) { count++; from += "test".length(); }
System.out.println(count);    // 3
```

## Week 2 · Day 14: Week 2 review and practice

:::task Week 2 tasks
1. Method `int countWords(String s)` that handles extra spaces and empty input.
2. Method `String compress(String s)`: `"aaabbc"` → `"a3b2c1"`.
3. Method `boolean isRotation(String a, String b)`: `"abcd"` and `"cdab"` → true (hint: `(a + a).contains(b)`).
4. Method `int[] removeDuplicates(int[] arr)` keeping order.
5. Method `String longestWord(String sentence)`.
6. Method `boolean isSortedAscending(double[] prices)`: you'll use the same logic to verify "sort by price" on a website.
7. Method `String toTitleCase(String s)`.
8. Recursive `int power(int base, int exp)`.
9. Method that returns the count of each digit 0–9 in a number, as an `int[10]`.
10. Method `String maskEmail(String email)`: `"ravi.kumar@gmail.com"` → `"r********r@gmail.com"`.
:::

:::solution Week 2 tasks
```java
import java.util.Arrays;

public class Week2 {
    static int countWords(String s) {
        if (s == null || s.isBlank()) return 0;
        return s.trim().split("\\s+").length;
    }

    static String compress(String s) {
        if (s.isEmpty()) return s;
        StringBuilder sb = new StringBuilder();
        int run = 1;
        for (int i = 1; i <= s.length(); i++) {
            if (i < s.length() && s.charAt(i) == s.charAt(i - 1)) run++;
            else { sb.append(s.charAt(i - 1)).append(run); run = 1; }
        }
        return sb.toString();
    }

    static boolean isRotation(String a, String b) {
        return a.length() == b.length() && (a + a).contains(b);
    }

    static int[] removeDuplicates(int[] arr) {
        int[] tmp = new int[arr.length];
        int size = 0;
        for (int v : arr) {
            boolean seen = false;
            for (int i = 0; i < size; i++) if (tmp[i] == v) { seen = true; break; }
            if (!seen) tmp[size++] = v;
        }
        return Arrays.copyOf(tmp, size);
    }

    static String longestWord(String s) {
        String best = "";
        for (String w : s.split("\\s+")) if (w.length() > best.length()) best = w;
        return best;
    }

    static boolean isSortedAscending(double[] p) {
        for (int i = 1; i < p.length; i++) if (p[i] < p[i - 1]) return false;
        return true;
    }

    static String toTitleCase(String s) {
        StringBuilder sb = new StringBuilder();
        for (String w : s.toLowerCase().trim().split("\\s+"))
            sb.append(Character.toUpperCase(w.charAt(0))).append(w.substring(1)).append(' ');
        return sb.toString().trim();
    }

    static int power(int base, int exp) { return exp == 0 ? 1 : base * power(base, exp - 1); }

    static int[] digitCounts(long n) {
        int[] counts = new int[10];
        if (n == 0) counts[0] = 1;
        n = Math.abs(n);
        while (n > 0) { counts[(int) (n % 10)]++; n /= 10; }
        return counts;
    }

    static String maskEmail(String email) {
        int at = email.indexOf('@');
        String name = email.substring(0, at);
        if (name.length() <= 2) return email;
        return name.charAt(0) + "*".repeat(name.length() - 2) + name.charAt(name.length() - 1) + email.substring(at);
    }

    public static void main(String[] args) {
        System.out.println(countWords("  QA  is fun ") + " " + countWords("   "));     // 3 0
        System.out.println(compress("aaabbc"));                                         // a3b2c1
        System.out.println(isRotation("abcd", "cdab"));                                 // true
        System.out.println(Arrays.toString(removeDuplicates(new int[]{5, 3, 5, 1, 3}))); // [5, 3, 1]
        System.out.println(longestWord("Selenium is a browser automation library"));     // automation
        System.out.println(isSortedAscending(new double[]{7.99, 9.99, 15.99, 29.99}));   // true
        System.out.println(toTitleCase("sAUCE labs BIKE light"));                       // Sauce Labs Bike Light
        System.out.println(power(2, 10));                                               // 1024
        System.out.println(Arrays.toString(digitCounts(1123)));
        System.out.println(maskEmail("ravi.kumar@gmail.com"));                          // r********r@gmail.com
    }
}
```
:::

### Week 2 interview check

| Question | Answer |
|---|---|
| Method overloading? Can return type alone overload? | Same name, different parameter list; no |
| Is Java pass-by-value or pass-by-reference? | Always pass-by-value; for objects the value passed is the reference |
| Array vs ArrayList? | Fixed size, primitives allowed / growable, objects only, many helper methods |
| `length` vs `length()`? | Arrays have the field `length`; Strings have the method `length()` |
| String pool? | Memory area where literals are stored and reused |
| `==` vs `equals()` for Strings? | Reference vs content |
| Why is String immutable? | Pool sharing, security, thread safety, stable hash codes |
| String vs StringBuilder vs StringBuffer? | Immutable / mutable fast / mutable synchronized |
| `isEmpty()` vs `isBlank()`? | Zero length / only whitespace |
| What is autoboxing? | Automatic int ↔ Integer conversion |
| Why does `Integer a=128, b=128; a==b` give false? | Integer cache is only −128 to 127; use equals |
| What is recursion? What error without base case? | A method calling itself; StackOverflowError |
