## Week 4 · Day 22: Generics and `ArrayList`

**Today's goal:** store dynamic lists of data (like products on a web page or rows from Excel) without worrying about fixed array sizes.

### 22.1 Why arrays are not enough

Arrays have one big limitation: once you write `new String[5]`, the size is locked at 5 forever. When you automate a website and call `driver.findElements(...)`, you do not know ahead of time whether the search returned 0 products, 6 products, or 42 products.

Java's **Collections Framework** gives us ready-made resizable containers. The one you will use every single day in Selenium is **`ArrayList`** (which implements the `List` interface).

### 22.2 Generics (`<T>`): keeping the list type-safe

```java
List<String> products = new ArrayList<>();
```

- `List<String>` means: "a list that **only** allows `String` objects". If you accidentally try `products.add(123);`, the compiler stops you immediately.
- Notice we write `List<String>` on the left and `new ArrayList<>()` on the right—the same polymorphism habit as `WebDriver driver = new ChromeDriver();`.
- Collections cannot hold primitives directly (`List<int>` is illegal); use wrapper classes (`List<Integer>`, `List<Double>`).

### 22.3 Essential `List` / `ArrayList` methods

```java
import java.util.*;

public class ListDemo {
    public static void main(String[] args) {
        List<String> items = new ArrayList<>();
        items.add("Backpack");               // index 0
        items.add("Bike Light");             // index 1
        items.add("T-Shirt");                // index 2
        items.add(1, "Fleece Jacket");       // insert at index 1, shifts others right
        items.add("Backpack");               // duplicates ARE allowed

        System.out.println("Count: " + items.size());               // 5
        System.out.println("First: " + items.get(0));               // Backpack
        System.out.println("Has T-Shirt? " + items.contains("T-Shirt")); // true

        items.set(1, "Onesie");              // replace element at index 1
        items.remove("Bike Light");          // removes first matching object
        items.remove(0);                     // removes by index

        Collections.sort(items);             // alphabetical sort (modifies items)
        System.out.println(items);

        // Read-only fixed list (Java 9+): CANNOT add/remove/sort!
        List<String> expectedTabs = List.of("Home", "Products", "Cart");
        System.out.println(expectedTabs);
    }
}
```

:::warn Two classic `ArrayList` traps
1. **Removing an `Integer` by value vs index**: on `List<Integer> nums`, `nums.remove(1)` removes **index 1**, NOT the number `1`! To remove the number `1`, write `nums.remove(Integer.valueOf(1))`.
2. **`ConcurrentModificationException`**: never call `list.remove(...)` inside a `for (String s : list)` loop! Use an `Iterator` or `list.removeIf(s -> s.startsWith("Old"));`.
:::

### 22.4 Real Selenium pattern: verifying page sort order

When you test a "Sort: Price (low to high)" dropdown on an e-commerce site, you scrape the prices into a `List<Double>`, make a copy, sort the copy, and compare!

```java
import java.util.*;

public class VerifySortDemo {
    public static void main(String[] args) {
        List<Double> actualPrices = List.of(7.99, 9.99, 15.99, 29.99);
        List<Double> expectedSorted = new ArrayList<>(actualPrices);   // make a mutable copy
        Collections.sort(expectedSorted);                              // ascending
        System.out.println("Sorted low-to-high? " + actualPrices.equals(expectedSorted));

        expectedSorted.sort(Collections.reverseOrder());               // descending
        System.out.println("High-to-low order: " + expectedSorted);
    }
}
```

### 22.5 `ArrayList` vs `LinkedList`

| Feature | `ArrayList` | `LinkedList` |
|---|---|---|
| Internal structure | Resizable array | Doubly linked nodes |
| `get(index)` speed | Instant (`O(1)`) | Slow (`O(n)`), walks node by node |
| Insert/remove in middle | Slower (shifts elements) | Fast once at the node |
| Default choice in QA? | **Yes, 99% of the time** | Only for heavy queue/middle edits |

### Try it

:::task Day 22 · Try it
1. Create an `ArrayList<String>` of 5 test case IDs: `"TC-03"`, `"TC-01"`, `"TC-05"`, `"TC-02"`, `"TC-01"`.
2. Remove all `"TC-01"` entries safely using `removeIf`.
3. Sort the remaining list alphabetically and print it with its size.
:::

:::solution Day 22 · Try it
```java
import java.util.*;

public class Day22 {
    public static void main(String[] args) {
        List<String> ids = new ArrayList<>(List.of("TC-03", "TC-01", "TC-05", "TC-02", "TC-01"));
        ids.removeIf(id -> id.equals("TC-01"));
        Collections.sort(ids);
        System.out.println("Sorted (" + ids.size() + "): " + ids);   // [TC-02, TC-03, TC-05]
    }
}
```
:::


## Week 4 · Day 23: `Set` and `Map` (`HashSet`, `HashMap`, `LinkedHashMap`)

**Today's goal:** eliminate duplicates with `Set`, store key → value pairs with `Map`, and solve the top frequency/duplicate interview problems effortlessly.

### 23.1 `Set`: unique values only

A `Set` refuses duplicates. Calling `set.add(x)` returns `true` if `x` was new, and `false` if `x` was already inside.

| Class | Order | Allows `null`? | Best for |
|---|---|---|---|
| `HashSet` | No guaranteed order | Yes (1 null) | Fastest duplicate check |
| `LinkedHashSet` | Keeps **insertion order** | Yes (1 null) | Remove duplicates while preserving order |
| `TreeSet` | Automatically **sorted** | No | Unique sorted dropdown options |

```java
import java.util.*;

public class SetDemo {
    public static void main(String[] args) {
        String[] logs = {"TC1", "TC2", "TC1", "TC3", "TC2", "TC4"};
        Set<String> seen = new HashSet<>();
        Set<String> duplicates = new LinkedHashSet<>();

        for (String id : logs) {
            if (!seen.add(id)) {      // add() returns false if already present!
                duplicates.add(id);
            }
        }
        System.out.println("Unique IDs: " + seen);
        System.out.println("Duplicates found: " + duplicates);
    }
}
```

### 23.2 `Map`: key → value lookup (`HashMap`, `LinkedHashMap`, `TreeMap`)

A `Map<K, V>` works like a phonebook or JSON object: every **key** is unique and maps to one **value**. Putting the same key again overwrites its old value.

```java
import java.util.*;

public class MapDemo {
    public static void main(String[] args) {
        Map<String, String> creds = new HashMap<>();
        creds.put("url", "https://www.saucedemo.com");
        creds.put("user", "standard_user");
        creds.put("pass", "secret_sauce");

        System.out.println(creds.get("user"));                          // standard_user
        System.out.println(creds.getOrDefault("browser", "chrome"));    // chrome (safe fallback!)
        System.out.println(creds.containsKey("pass"));                  // true

        // Loop over every key-value pair
        for (Map.Entry<String, String> entry : creds.entrySet()) {
            System.out.println(entry.getKey() + " = " + entry.getValue());
        }
    }
}
```

### 23.3 The #1 Java collection interview pattern: character / word counting

```java
import java.util.*;

public class FrequencyDemo {
    public static void main(String[] args) {
        String word = "automation";
        Map<Character, Integer> counts = new LinkedHashMap<>();   // keeps letter order
        for (char ch : word.toCharArray()) {
            counts.put(ch, counts.getOrDefault(ch, 0) + 1);
        }
        System.out.println(counts);   // {a=2, u=1, t=2, o=2, m=1, i=1, n=1}
    }
}
```

### 23.4 Collections quick comparison

| Interface | Implementation | Order | Duplicates | Typical QA use |
|---|---|---|---|---|
| `List` | `ArrayList` | Insertion order | Allowed | `List<WebElement>`, product names, table rows |
| `Set` | `HashSet` | Unordered | Not allowed | Checking if browser handles / IDs contain duplicates |
| `Set` | `LinkedHashSet` | Insertion order | Not allowed | Deduplicating test data keeping order |
| `Set` | `TreeSet` | Sorted | Not allowed | Sorted unique tags/categories |
| `Map` | `HashMap` | Unordered | Unique keys | Test data row (`column -> value`), API headers |
| `Map` | `LinkedHashMap` | Insertion order | Unique keys | Frequency counts where first-seen order matters |
| `Map` | `TreeMap` | Sorted by key | Unique keys | Sorted config/report summary |

:::note `equals()` and `hashCode()` (interview favourite)
`HashSet` and `HashMap` use `hashCode()` to pick a bucket and `equals()` to check equality. Rule: **if two objects are equal by `equals()`, they MUST have the same `hashCode()`**. That is why `String` and `Integer` work as map keys out of the box—if you use your own class as a `HashMap` key, override both `equals()` and `hashCode()`.
:::

### Try it

:::task Day 23 · Try it
1. Given `List<String> browsers = List.of("Chrome", "Firefox", "Chrome", "Edge", "Firefox");`, print the unique browsers in original order.
2. Given `"selenium testng restassured selenium java testng selenium"`, count how many times each word appears using `LinkedHashMap` and print the most frequent word.
:::

:::solution Day 23 · Try it
```java
import java.util.*;

public class Day23 {
    public static void main(String[] args) {
        List<String> browsers = List.of("Chrome", "Firefox", "Chrome", "Edge", "Firefox");
        Set<String> unique = new LinkedHashSet<>(browsers);
        System.out.println("Unique browsers: " + unique);

        String text = "selenium testng restassured selenium java testng selenium";
        Map<String, Integer> freq = new LinkedHashMap<>();
        for (String w : text.split("\\s+")) {
            freq.put(w, freq.getOrDefault(w, 0) + 1);
        }
        System.out.println("Word counts: " + freq);

        String topWord = "";
        int maxCount = 0;
        for (Map.Entry<String, Integer> e : freq.entrySet()) {
            if (e.getValue() > maxCount) { maxCount = e.getValue(); topWord = e.getKey(); }
        }
        System.out.println("Most frequent: " + topWord + " (" + maxCount + ")");
    }
}
```
:::


## Week 4 · Day 24: Exception handling in depth

**Today's goal:** stop crashes from killing your entire test suite, understand checked vs unchecked exceptions, and create custom framework exceptions.

### 24.1 The Java exception hierarchy

When something goes wrong at run time, Java creates an exception object and "throws" it up the call stack.

```text
                        Throwable
                       /         \
                  Error           Exception
        (OutOfMemoryError,      /           \
         StackOverflowError)  Checked       RuntimeException (Unchecked)
                              (IOException,  (NullPointerException,
                               SQLException)  ArithmeticException,
                                              NoSuchElementException)
```

- **`Error`**: serious JVM problems you normally cannot recover from (out of memory, infinite recursion stack overflow).
- **Checked exceptions**: the compiler **forces** you to handle them (`try/catch`) or declare `throws`—e.g. `IOException`, `FileNotFoundException`, `InterruptedException`.
- **Unchecked (`RuntimeException`)**: bugs or runtime surprises—compiler does not force `try/catch`. **All Selenium exceptions** (`NoSuchElementException`, `TimeoutException`, `StaleElementReferenceException`) are unchecked!

### 24.2 `try`, `catch`, `finally` and multi-catch

```java
public class ExceptionDemo {
    public static void main(String[] args) {
        try {
            String text = "12a";
            int qty = Integer.parseInt(text);     // throws NumberFormatException
            System.out.println("Qty = " + qty);   // skipped!
        } catch (NumberFormatException e) {
            System.out.println("Invalid number on page: " + e.getMessage());
        } catch (Exception e) {                   // general fallback goes LAST
            System.out.println("Unexpected problem: " + e.getMessage());
        } finally {
            System.out.println("finally ALWAYS runs (even if return/exception happens)");
        }
    }
}
```

:::warn Always put specific catch blocks BEFORE general ones
If `catch (Exception e)` comes first, `catch (NumberFormatException e)` below it becomes unreachable and fails to compile! Also, never write an empty `catch (Exception e) {}`—swallowing errors silently hides real bugs.
:::

### 24.3 `throw`, `throws`, and custom framework exceptions

- **`throw`** (singular): actually throws an exception object right now (`throw new IllegalArgumentException("Bad");`).
- **`throws`** (plural): goes in a method signature to warn callers (`void load() throws IOException`).

```java
class FrameworkException extends RuntimeException {
    public FrameworkException(String message, Throwable cause) {
        super(message, cause);
    }
    public FrameworkException(String message) {
        super(message);
    }
}

public class CustomExceptionDemo {
    static void clickIfVisible(String locator, boolean visible) {
        if (!visible) {
            throw new FrameworkException("Cannot click invisible element: " + locator);
        }
        System.out.println("Clicked " + locator);
    }

    public static void main(String[] args) {
        try {
            clickIfVisible("#pay-now", false);
        } catch (FrameworkException e) {
            System.out.println("Handled cleanly: " + e.getMessage());
        }
    }
}
```

### Try it

:::task Day 24 · Try it
Write a method `double parsePrice(String rawText)` that strips `"$"` or `"Rs "` and parses a `double`.
If `rawText` is `null`, blank, or unparseable (like `"Free"`), catch the exception, print a helpful message, and throw a custom `InvalidPriceException` (or return `-1` in a second helper `safeParsePrice`). Test with `"$19.99"`, `"Rs 499"`, and `"N/A"`.
:::

:::solution Day 24 · Try it
```java
class InvalidPriceException extends RuntimeException {
    InvalidPriceException(String msg, Throwable cause) { super(msg, cause); }
}

public class Day24 {
    static double parsePrice(String rawText) {
        if (rawText == null || rawText.isBlank()) {
            throw new InvalidPriceException("Price text is empty", null);
        }
        String cleaned = rawText.replace("$", "").replace("Rs", "").trim();
        try {
            return Double.parseDouble(cleaned);
        } catch (NumberFormatException e) {
            throw new InvalidPriceException("Could not parse price from: '" + rawText + "'", e);
        }
    }

    static double safeParsePrice(String rawText) {
        try { return parsePrice(rawText); }
        catch (InvalidPriceException e) {
            System.out.println("Warning: " + e.getMessage());
            return -1;
        }
    }

    public static void main(String[] args) {
        System.out.println(safeParsePrice("$19.99"));   // 19.99
        System.out.println(safeParsePrice("Rs 499"));   // 499.0
        System.out.println(safeParsePrice("N/A"));      // Warning... -1.0
    }
}
```
:::


## Week 4 · Day 25: Files, `config.properties` and Dates

**Today's goal:** read configuration from `config.properties`, read/write text files safely with `try-with-resources`, and format timestamps for test reports.

### 25.1 `try-with-resources` and `config.properties`

Hardcoding URLs, usernames, or timeouts inside Java files means editing and recompiling code whenever you switch from QA to Staging. Real frameworks store settings in `config.properties`.

Create `config.properties` in your project root:

```properties
url=https://www.saucedemo.com
browser=chrome
timeout=10
headless=false
```

Now write a reusable `ConfigReader`:

```java
import java.io.FileInputStream;
import java.io.IOException;
import java.util.Properties;

public class ConfigReader {
    private static Properties prop;

    private ConfigReader() {}   // utility class: no objects needed

    public static String get(String key) {
        if (prop == null) {
            prop = new Properties();
            // try-with-resources closes FileInputStream automatically even if an error occurs!
            try (FileInputStream fis = new FileInputStream("config.properties")) {
                prop.load(fis);
            } catch (IOException e) {
                throw new RuntimeException("Cannot load config.properties", e);
            }
        }
        String val = prop.getProperty(key);
        if (val == null) throw new RuntimeException("Missing key in config.properties: " + key);
        return val.trim();
    }

    public static int getInt(String key) {
        return Integer.parseInt(get(key));
    }

    public static void main(String[] args) {
        System.out.println("URL: " + ConfigReader.get("url"));
        System.out.println("Timeout: " + ConfigReader.getInt("timeout"));
    }
}
```

### 25.2 Reading and writing text/CSV files (`java.nio.file.Files`)

Modern Java (Java 11+) makes reading and writing files two lines with `Files` and `Path`:

```java
import java.io.IOException;
import java.nio.file.*;
import java.util.List;

public class FileDemo {
    public static void main(String[] args) throws IOException {
        Path path = Path.of("test-results.txt");

        // Write lines to a file (creates or overwrites)
        List<String> lines = List.of("TC01,PASS", "TC02,FAIL", "TC03,PASS");
        Files.write(path, lines);

        // Read all lines back
        List<String> readBack = Files.readAllLines(path);
        for (String line : readBack) {
            String[] parts = line.split(",");
            System.out.println(parts[0] + " -> " + parts[1]);
        }
    }
}
```

### 25.3 Dates and timestamps (`LocalDate`, `LocalDateTime`, `DateTimeFormatter`)

Testers generate unique emails (`user_20261209_143012@test.com`) and screenshot names (`LoginTest_20261209_143012.png`) every run using `java.time`:

```java
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public class DateDemo {
    public static void main(String[] args) {
        LocalDateTime now = LocalDateTime.now();
        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss");
        String stamp = now.format(fmt);

        String uniqueEmail = "qa_" + stamp + "@example.com";
        String reportName = "Report_" + stamp + ".html";
        System.out.println(uniqueEmail);
        System.out.println(reportName);
    }
}
```

### Try it

:::task Day 25 · Try it
Write a program that writes 3 dummy test results with the current timestamp into `run-log.txt`, then reads `run-log.txt` back and counts how many lines contain `"FAIL"`.
:::

:::solution Day 25 · Try it
```java
import java.io.IOException;
import java.nio.file.*;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

public class Day25 {
    public static void main(String[] args) throws IOException {
        String ts = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
        Path log = Path.of("run-log.txt");
        Files.write(log, List.of(
            ts + " | TC01 | PASS",
            ts + " | TC02 | FAIL",
            ts + " | TC03 | FAIL"
        ));

        int fails = 0;
        for (String line : Files.readAllLines(log)) {
            if (line.contains("FAIL")) fails++;
        }
        System.out.println("Total failures logged: " + fails);
    }
}
```
:::


## Week 4 · Day 26: Lambdas, Streams and `Optional` essentials

**Today's goal:** read and write modern Java 8+ one-liners that appear everywhere in Selenium 4 codebases and interviews.

### 26.1 Lambda expressions in 60 seconds

A **lambda** is simply a short, unnamed method you pass as data—for example, telling `forEach` or `removeIf` what to do with each item.

```java
// Old way: 5-line loop
for (String s : names) { System.out.println(s); }

// Lambda way:
names.forEach(s -> System.out.println(s));
```

Read `s -> System.out.println(s)` as: **"take `s`, and do `System.out.println(s)`"**.

### 26.2 Streams: `filter`, `map`, `toList`

In Selenium, `driver.findElements(...)` returns `List<WebElement>`. Often you want the **text** of every visible item, or only prices above 500. Streams turn 8 lines of loops into 3 clean steps:

```java
import java.util.*;

public class StreamDemo {
    public static void main(String[] args) {
        List<String> rawPrices = List.of("$29.99", "$9.99", "$49.99", "$7.99", "$15.99");

        // 1. Convert "$29.99" -> 29.99, keep > 10.0, sort ascending
        List<Double> filtered = rawPrices.stream()
                .map(s -> Double.parseDouble(s.replace("$", "")))   // transform each
                .filter(p -> p > 10.0)                              // keep matching
                .sorted()
                .toList();                                          // collect to List (Java 16+)

        System.out.println("Prices > $10: " + filtered);            // [15.99, 29.99, 49.99]

        // 2. Count items matching a condition
        long cheapCount = rawPrices.stream()
                .map(s -> Double.parseDouble(s.replace("$", "")))
                .filter(p -> p < 10.0)
                .count();
        System.out.println("Under $10: " + cheapCount);             // 2
    }
}
```

Notice: a stream **never changes** the original `rawPrices` list—it produces a fresh result.

### 26.3 `Optional`: avoiding `NullPointerException`

`Optional<String>` is a box that may contain a `String` or be empty, forcing you to handle the missing case explicitly:

```java
import java.util.Optional;

public class OptionalDemo {
    static Optional<String> findUserById(int id) {
        return id == 1 ? Optional.of("standard_user") : Optional.empty();
    }

    public static void main(String[] args) {
        String name = findUserById(99).orElse("guest_user");
        System.out.println("Running as: " + name);   // guest_user
    }
}
```

### Try it

:::task Day 26 · Try it
Given `List<String> results = List.of("TC01:PASS", "TC02:FAIL", "TC03:PASS", "TC04:FAIL", "TC05:SKIP");`:
Use a stream to get a `List<String>` containing **only the IDs** (`"TC02"`, `"TC04"`) of failed tests.
:::

:::solution Day 26 · Try it
```java
import java.util.List;

public class Day26 {
    public static void main(String[] args) {
        List<String> results = List.of("TC01:PASS", "TC02:FAIL", "TC03:PASS", "TC04:FAIL", "TC05:SKIP");
        List<String> failedIds = results.stream()
                .filter(r -> r.endsWith(":FAIL"))
                .map(r -> r.split(":")[0])
                .toList();
        System.out.println("Failed IDs: " + failedIds);   // [TC02, TC04]
    }
}
```
:::


## Week 4 · Day 27: Git basics and Month 1 Capstone Project

**Today's goal:** save and push your work safely with Git, and build a complete console Test Execution Tracker combining everything from Month 1.

### 27.1 Git basics (daily workflow)

Git tracks every change you make so you never lose working code. Think of it in three steps: **Working folder** → `git add` (**Staging area**) → `git commit` (**Saved snapshot**) → `git push` (**GitHub backup**).

```bash
git status                      # see modified and untracked files
git add .                       # stage all changes
git commit -m "Week 4: collections, exceptions and capstone"
git push                        # upload commits to GitHub
git log --oneline               # compact commit history
git pull                        # download latest changes from GitHub
```

Create a `.gitignore` file in your project root so build folders and IDE settings are never pushed:

```text
target/
out/
.idea/
*.iml
test-output/
reports/
screenshots/
```

### 27.2 Month 1 Capstone: Mini Test Execution Tracker

Before moving to Selenium, build this small console project that ties together **OOP (`enum`, encapsulation, class), `ArrayList`, `HashMap`, Exceptions, `Files`, `LocalDateTime`, and Streams**:

```java
import java.io.IOException;
import java.nio.file.*;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;

enum RunStatus { NOT_RUN, PASS, FAIL, SKIP }

class CaseRecord {
    private final String id;
    private final String title;
    private RunStatus status = RunStatus.NOT_RUN;
    private String note = "";

    public CaseRecord(String id, String title) {
        if (id == null || id.isBlank()) throw new IllegalArgumentException("ID required");
        this.id = id;
        this.title = title;
    }

    public void setResult(RunStatus status, String note) {
        this.status = status;
        this.note = note == null ? "" : note;
    }

    public String getId() { return id; }
    public RunStatus getStatus() { return status; }

    public String toCsvLine() {
        return id + "," + title + "," + status + "," + note;
    }

    @Override
    public String toString() {
        return String.format("%-6s | %-28s | %-7s | %s", id, title, status, note);
    }
}

public class TestTrackerApp {
    private final List<CaseRecord> cases = new ArrayList<>();

    public void addCase(String id, String title) {
        cases.add(new CaseRecord(id, title));
    }

    public void recordResult(String id, RunStatus status, String note) {
        for (CaseRecord c : cases) {
            if (c.getId().equalsIgnoreCase(id)) {
                c.setResult(status, note);
                return;
            }
        }
        throw new NoSuchElementException("Test case not found: " + id);
    }

    public void printSummaryAndSave() throws IOException {
        Map<RunStatus, Integer> counts = new EnumMap<>(RunStatus.class);
        for (RunStatus s : RunStatus.values()) counts.put(s, 0);
        for (CaseRecord c : cases) counts.put(c.getStatus(), counts.get(c.getStatus()) + 1);

        System.out.println("=== TEST RUN REPORT ===");
        cases.forEach(System.out::println);
        System.out.println("Summary: " + counts);

        String stamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss"));
        List<String> csv = new ArrayList<>();
        csv.add("id,title,status,note");
        cases.stream().map(CaseRecord::toCsvLine).forEach(csv::add);
        Path out = Path.of("report_" + stamp + ".csv");
        Files.write(out, csv);
        System.out.println("Saved CSV: " + out);
    }

    public static void main(String[] args) throws IOException {
        TestTrackerApp app = new TestTrackerApp();
        app.addCase("TC-01", "Valid Login");
        app.addCase("TC-02", "Locked Out User");
        app.addCase("TC-03", "Add Backpack to Cart");
        app.addCase("TC-04", "Checkout Flow");

        app.recordResult("TC-01", RunStatus.PASS, "Verified home page");
        app.recordResult("TC-02", RunStatus.FAIL, "Error banner text mismatch");
        app.recordResult("TC-03", RunStatus.PASS, "Cart badge shows 1");
        app.recordResult("TC-04", RunStatus.SKIP, "Blocked by TC-02");

        app.printSummaryAndSave();
    }
}
```


## Week 4 · Day 28: Top 25 Java Interview Programs & Week 4 Practice

**Today's goal:** solve the Week 4 practice tasks and master all 25 classic Java coding questions asked in Indian QA/SDET interviews.

### 28.1 Week 4 practice tasks

:::task Week 4 tasks (do all 8)
1. **Word frequency**: Count each word in `"test the test plan and test the code"` (ignore case). Expected: `test=3, the=2, plan=1, and=1, code=1`.
2. **Remove duplicates keeping order**: From `[5, 3, 5, 1, 3, 9]` produce `[5, 3, 1, 9]`.
3. **First non-repeated character**: In `"swiss"` the answer is `'w'`.
4. **Common elements**: Find elements present in both `[1, 2, 3, 4, 5]` and `[4, 5, 6, 7]`.
5. **Anagram**: Check whether `"listen"` and `"silent"` are anagrams.
6. **Safe divide**: Method `divide(int a, int b)` that catches division by zero, prints a message, and returns `0`.
7. **Config reader**: Reusable `ConfigReader` with `static String get(String key)` loading `config.properties` only once.
8. **Git**: Push all Month 1 programs and the Capstone Tracker to GitHub with a clean `.gitignore` and `README.md`.
:::

:::solution Week 4 tasks 1–6
```java
import java.util.*;

public class Week4Tasks {
    static int divide(int a, int b) {
        try {
            return a / b;
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
            return 0;
        }
    }

    public static void main(String[] args) {
        // 1. Word frequency
        Map<String, Integer> freq = new LinkedHashMap<>();
        for (String w : "test the test plan and test the code".toLowerCase().split("\\s+")) {
            freq.put(w, freq.getOrDefault(w, 0) + 1);
        }
        System.out.println("1. " + freq);

        // 2. Remove duplicates keeping order
        List<Integer> nums = List.of(5, 3, 5, 1, 3, 9);
        System.out.println("2. " + new ArrayList<>(new LinkedHashSet<>(nums)));

        // 3. First non-repeated character
        String s = "swiss";
        Map<Character, Integer> cnt = new LinkedHashMap<>();
        for (char c : s.toCharArray()) cnt.put(c, cnt.getOrDefault(c, 0) + 1);
        for (Map.Entry<Character, Integer> e : cnt.entrySet()) {
            if (e.getValue() == 1) { System.out.println("3. First unique: " + e.getKey()); break; }
        }

        // 4. Common elements
        Set<Integer> a = new HashSet<>(List.of(1, 2, 3, 4, 5));
        a.retainAll(List.of(4, 5, 6, 7));
        System.out.println("4. Common: " + a);

        // 5. Anagram check
        char[] x = "listen".toCharArray(), y = "silent".toCharArray();
        Arrays.sort(x); Arrays.sort(y);
        System.out.println("5. Anagram? " + Arrays.equals(x, y));

        // 6. Safe divide
        System.out.println("6. " + divide(10, 2) + ", " + divide(10, 0));
    }
}
```
:::

### 28.2 Month 1 extra practice: all 25 Java programs interviewers ask

Practise each one on paper and in IntelliJ until you can write it cleanly in under 5 minutes. Every single one below has a working solution—try writing it yourself before reading the answer!

1. **Reverse a string (3 ways)**: loop, `StringBuilder.reverse()`, two-pointer `char[]` swap.
2. **Palindrome string and palindrome number**: compare from both ends / reverse digits (`rev = rev * 10 + n % 10`).
3. **Count each character and each word**: `LinkedHashMap` + `getOrDefault(k, 0) + 1`.
4. **Find duplicate characters / elements**: `HashSet.add()` returns `false` on duplicates.
5. **First non-repeated character**: count with `LinkedHashMap`, pick first entry with value `1`.
6. **Anagram check**: sort `char[]` of both lowercase strings and compare with `Arrays.equals`.
7. **Swap two numbers without a third variable**: `a = a + b; b = a - b; a = a - b;`.
8. **Fibonacci series and Nth Fibonacci**: track `prev` and `curr`, shift forward in a loop.
9. **Prime number check & primes up to N**: check divisors from `2` up to `Math.sqrt(n)`.
10. **Factorial (loop and recursion)**: multiply `1..n`.
11. **Largest, smallest, and second largest in an array**: track `max1` and `max2` in one pass.
12. **Sort an array manually (Bubble Sort) and with `Arrays.sort`**: adjacent swaps when `arr[j] > arr[j+1]`.
13. **Remove duplicates from an array/list**: `LinkedHashSet` (or manual scan).
14. **Reverse word order vs reverse each word**: `"I love Java"` → `"Java love I"` vs `"I evol avaJ"`.
15. **Count vowels and consonants**: loop chars, check `"aeiou".indexOf(ch) >= 0`.
16. **Armstrong number**: `153 = 1^3 + 5^3 + 3^3`.
17. **Sum of digits of a number**: `while (n > 0) { sum += n % 10; n /= 10; }`.
18. **Missing number in `1..N` array**: `expected = n * (n + 1) / 2`, subtract actual sum.
19. **Find pairs whose sum equals target**: store seen numbers in a `HashSet`, check `target - x`.
20. **Merge two arrays and sort**: copy into array of size `a.length + b.length`, then `Arrays.sort`.
21. **Remove all whitespace**: `s.replaceAll("\\s+", "")`.
22. **Count occurrences of a substring**: advance `indexOf(sub, idx)` in a loop.
23. **Check if a string contains only digits**: `s.matches("\\d+")` (or loop `Character.isDigit`).
24. **Capitalise first letter of each word**: split by `\\s+`, uppercase `charAt(0)` + `substring(1)`.
25. **Print star patterns (triangle, pyramid, diamond)**: outer loop rows, inner loops spaces & stars.

:::solution Programs 1–13 (Strings, counts, numbers, arrays)
```java
import java.util.*;

public class Top25Part1 {
    static String reverseLoop(String s) {
        StringBuilder sb = new StringBuilder();
        for (int i = s.length() - 1; i >= 0; i--) sb.append(s.charAt(i));
        return sb.toString();
    }

    static String reverseTwoPointer(String s) {
        char[] c = s.toCharArray();
        for (int l = 0, r = c.length - 1; l < r; l++, r--) {
            char tmp = c[l]; c[l] = c[r]; c[r] = tmp;
        }
        return new String(c);
    }

    static boolean isPalindromeNum(int n) {
        int orig = n, rev = 0;
        while (n > 0) { rev = rev * 10 + n % 10; n /= 10; }
        return orig == rev;
    }

    static boolean isPrime(int n) {
        if (n < 2) return false;
        for (int i = 2; i * i <= n; i++) if (n % i == 0) return false;
        return true;
    }

    static long factorialRec(int n) { return n <= 1 ? 1 : n * factorialRec(n - 1); }

    static int secondLargest(int[] arr) {
        int max1 = Integer.MIN_VALUE, max2 = Integer.MIN_VALUE;
        for (int x : arr) {
            if (x > max1) { max2 = max1; max1 = x; }
            else if (x > max2 && x != max1) { max2 = x; }
        }
        return max2;
    }

    static void bubbleSort(int[] arr) {
        for (int i = 0; i < arr.length - 1; i++) {
            for (int j = 0; j < arr.length - 1 - i; j++) {
                if (arr[j] > arr[j + 1]) {
                    int t = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = t;
                }
            }
        }
    }

    public static void main(String[] args) {
        // 1 & 2
        System.out.println("1. " + reverseLoop("selenium") + " / " + reverseTwoPointer("java"));
        System.out.println("2. madam? " + "madam".equals(reverseLoop("madam")) + ", 121? " + isPalindromeNum(121));

        // 3, 4, 5
        String w = "programming";
        Map<Character, Integer> map = new LinkedHashMap<>();
        Set<Character> seen = new HashSet<>(), dups = new LinkedHashSet<>();
        for (char c : w.toCharArray()) {
            map.put(c, map.getOrDefault(c, 0) + 1);
            if (!seen.add(c)) dups.add(c);
        }
        System.out.println("3. Counts: " + map + " | 4. Dups: " + dups);
        map.entrySet().stream().filter(e -> e.getValue() == 1).findFirst()
           .ifPresent(e -> System.out.println("5. First unique: " + e.getKey()));

        // 6 & 7
        char[] a1 = "listen".toCharArray(), a2 = "silent".toCharArray();
        Arrays.sort(a1); Arrays.sort(a2);
        System.out.println("6. Anagram: " + Arrays.equals(a1, a2));
        int x = 10, y = 20; x = x + y; y = x - y; x = x - y;
        System.out.println("7. Swapped: x=" + x + ", y=" + y);

        // 8, 9, 10
        int f1 = 0, f2 = 1;
        System.out.print("8. Fib: ");
        for (int i = 0; i < 7; i++) { System.out.print(f1 + " "); int nxt = f1 + f2; f1 = f2; f2 = nxt; }
        System.out.println("\n9. Primes <= 20: ");
        for (int i = 2; i <= 20; i++) if (isPrime(i)) System.out.print(i + " ");
        System.out.println("\n10. 5! = " + factorialRec(5));

        // 11, 12, 13
        int[] nums = {12, 45, 7, 45, 29};
        System.out.println("11. Second largest: " + secondLargest(nums));
        bubbleSort(nums);
        System.out.println("12. Bubble sorted: " + Arrays.toString(nums));
        System.out.println("13. Deduped: " + new LinkedHashSet<>(List.of(12, 45, 7, 45, 29)));
    }
}
```
:::

:::solution Programs 14–25 (Sentences, math, arrays, patterns)
```java
import java.util.*;

public class Top25Part2 {
    public static void main(String[] args) {
        // 14. Reverse word order ("I love Java" -> "Java love I")
        String[] words = "I love Java".split(" ");
        StringBuilder revWords = new StringBuilder();
        for (int i = words.length - 1; i >= 0; i--) revWords.append(words[i]).append(i > 0 ? " " : "");
        System.out.println("14. " + revWords);

        // 15. Vowels & consonants
        int vowels = 0, consonants = 0;
        for (char c : "Automation".toLowerCase().toCharArray()) {
            if (c >= 'a' && c <= 'z') {
                if ("aeiou".indexOf(c) >= 0) vowels++; else consonants++;
            }
        }
        System.out.println("15. Vowels=" + vowels + ", Consonants=" + consonants);

        // 16 & 17. Armstrong & sum of digits
        int n = 153, t = n, arm = 0, sumD = 0, len = String.valueOf(n).length();
        while (t > 0) {
            int d = t % 10;
            sumD += d;
            arm += (int) Math.pow(d, len);
            t /= 10;
        }
        System.out.println("16. 153 Armstrong? " + (arm == n) + " | 17. Sum of digits: " + sumD);

        // 18. Missing number in 1..N
        int[] arr = {1, 2, 4, 5, 6};
        int total = arr.length + 1, expected = total * (total + 1) / 2, actual = 0;
        for (int v : arr) actual += v;
        System.out.println("18. Missing: " + (expected - actual));

        // 19. Pairs with target sum
        int[] pairNums = {2, 7, 11, 15, 3, 6};
        int target = 9;
        Set<Integer> seen = new HashSet<>();
        for (int v : pairNums) {
            if (seen.contains(target - v)) System.out.println("19. Pair: " + (target - v) + " + " + v);
            seen.add(v);
        }

        // 20. Merge two arrays and sort
        int[] a = {5, 1, 9}, b = {8, 2, 4};
        int[] merged = new int[a.length + b.length];
        System.arraycopy(a, 0, merged, 0, a.length);
        System.arraycopy(b, 0, merged, a.length, b.length);
        Arrays.sort(merged);
        System.out.println("20. Merged: " + Arrays.toString(merged));

        // 21, 22, 23, 24
        System.out.println("21. No spaces: " + "  qa   auto  ".replaceAll("\\s+", ""));

        String hay = "test in testng tests", sub = "test";
        int idx = 0, occ = 0;
        while ((idx = hay.indexOf(sub, idx)) != -1) { occ++; idx += sub.length(); }
        System.out.println("22. Substring count: " + occ);
        System.out.println("23. Only digits? " + "98765".matches("\\d+"));

        StringBuilder cap = new StringBuilder();
        for (String w : "java for automation testers".split("\\s+")) {
            cap.append(Character.toUpperCase(w.charAt(0))).append(w.substring(1)).append(' ');
        }
        System.out.println("24. Title case: " + cap.toString().trim());

        // 25. Pyramid pattern (4 rows)
        System.out.println("25. Pyramid:");
        int rows = 4;
        for (int r = 1; r <= rows; r++) {
            System.out.println(" ".repeat(rows - r) + "* ".repeat(r));
        }
    }
}
```
:::

### Week 4 interview check

| Question | Model answer |
|---|---|
| `ArrayList` vs `LinkedList`? | Resizable array (fast `get(i)`, slower mid-insert) vs doubly linked nodes (fast mid-insert, slower `get(i)`). |
| `List` vs `Set` vs `Map`? | Ordered with duplicates / unique items / unique key → value pairs. |
| `HashSet` vs `LinkedHashSet` vs `TreeSet`? | Unordered / insertion order / sorted order. |
| `HashMap` vs `LinkedHashMap` vs `TreeMap`? | Unordered / insertion order / sorted by keys. |
| Checked vs unchecked exceptions? | Checked must be handled or declared with `throws` (`IOException`); unchecked extend `RuntimeException` (`NullPointerException`, all Selenium exceptions). |
| `throw` vs `throws`? | `throw` raises an exception inside code; `throws` declares possible exceptions on a method signature. |
| `final` vs `finally` vs `finalize`? | `final` = constant/non-overridable/non-inheritable; `finally` = cleanup block that always runs; `finalize()` = deprecated GC hook removed in modern Java. |
| Why `try-with-resources`? | Automatically closes resources implementing `AutoCloseable` (`FileInputStream`, `Connection`) even on exceptions. |
| What is `ConcurrentModificationException`? | Modifying a collection's size directly inside a `for-each` loop; fix with `Iterator.remove()` or `removeIf()`. |
| `hashCode()` and `equals()` contract? | Equal objects (`a.equals(b)`) must return identical `hashCode()` values. |

### Month 1 checkpoint

You are ready for Month 2 (Selenium WebDriver) when you can, without looking at notes:

- write a class with constructors, `private` fields, getters/setters, and `toString()`;
- explain `WebDriver driver = new ChromeDriver();` using interfaces, inheritance, and runtime polymorphism;
- use `ArrayList`, `HashSet`, `HashMap`, `enum`, and streams in small programs;
- handle errors cleanly with `try / catch / finally` and read values from `config.properties`;
- write and explain the top 25 Java interview programs and push your repo to GitHub.
