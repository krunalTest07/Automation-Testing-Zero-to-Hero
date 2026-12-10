# Month 3: TestNG and the Automation Framework

So far your tests are `main` methods. Real projects use a **test runner** (TestNG) and a **framework**: a structure that keeps hundreds of tests readable, reusable, configurable and reportable. At the end of this month you will have **Project 1**, a complete framework you can show in every interview.

## Week 9: TestNG

**Goal:** write tests with annotations, assertions, groups, priorities, parameters and data providers, and control runs with testng.xml.

### Lesson 9.1: Why TestNG

TestNG gives you: annotations to organise setup and cleanup, assertions, pass/fail reports, grouping (smoke, regression), data-driven tests, parallel execution, listeners, and retries. JUnit 5 is the alternative; TestNG is more common in Indian Selenium jobs.

### Lesson 9.2: Annotations and their order

```java
package testngdemo;

import org.testng.annotations.*;

public class LifecycleTest {
    @BeforeSuite  public void beforeSuite()  { System.out.println("BeforeSuite: start reports, read config"); }
    @BeforeTest   public void beforeTest()   { System.out.println("BeforeTest"); }
    @BeforeClass  public void beforeClass()  { System.out.println("BeforeClass"); }
    @BeforeMethod public void beforeMethod() { System.out.println("  BeforeMethod: open browser"); }

    @Test public void testA() { System.out.println("    testA"); }
    @Test public void testB() { System.out.println("    testB"); }

    @AfterMethod  public void afterMethod()  { System.out.println("  AfterMethod: close browser"); }
    @AfterClass   public void afterClass()   { System.out.println("AfterClass"); }
    @AfterTest    public void afterTest()    { System.out.println("AfterTest"); }
    @AfterSuite   public void afterSuite()   { System.out.println("AfterSuite: flush report"); }
}
```

Order: **BeforeSuite → BeforeTest → BeforeClass → (BeforeMethod → Test → AfterMethod) for each test → AfterClass → AfterTest → AfterSuite.**

- `<suite>` in testng.xml = whole run. `<test>` in testng.xml = a group of classes (not the same as `@Test`).
- `@BeforeMethod`/`@AfterMethod` run around **every** `@Test` method: perfect for opening and closing the browser.

Run it: right-click the class → Run. Or from terminal with Maven (Lesson 9.7).

### Lesson 9.3: Assertions

```java
import org.testng.Assert;
import org.testng.asserts.SoftAssert;

Assert.assertEquals(actualTitle, "Swag Labs", "Title mismatch");
Assert.assertTrue(url.contains("inventory"), "Not on inventory page");
Assert.assertFalse(errorShown);
Assert.assertNotNull(element);
Assert.fail("Force fail with a message");

// Soft assert: collect all failures, report at the end
SoftAssert soft = new SoftAssert();
soft.assertEquals(name, "Sauce Labs Backpack");
soft.assertEquals(price, "$29.99");
soft.assertTrue(addButton.isEnabled());
soft.assertAll();   // REQUIRED, otherwise failures are ignored
```

| Hard assert | Soft assert |
|---|---|
| Stops the test at first failure | Continues, reports all failures at `assertAll()` |
| Use for critical checks (login must work before continuing) | Use for checking many fields on one page |

### Lesson 9.4: @Test attributes

```java
@Test(priority = 1)                          // lower runs first (default 0)
public void login() {}

@Test(priority = 2, dependsOnMethods = "login")   // skipped if login fails
public void addToCart() {}

@Test(groups = {"smoke", "regression"})
public void searchProduct() {}

@Test(enabled = false)                       // skip this test
public void notReady() {}

@Test(description = "Checkout with 2 items", timeOut = 30000)   // fail if > 30 s
public void checkout() {}

@Test(invocationCount = 3)                   // run 3 times
public void repeat() {}

@Test(expectedExceptions = ArithmeticException.class)
public void divideByZero() { int x = 1 / 0; }
```

:::warn Tests should be independent
Avoid long chains with `dependsOnMethods` and `priority`. Each test should set up its own state (log in, add items) so it can run alone and in parallel. Dependence is the second biggest source of flaky suites.
:::

### Lesson 9.5: DataProvider: data-driven testing

Run the same test with many sets of data:

```java
public class LoginDataTest {

    @DataProvider(name = "loginData")
    public Object[][] loginData() {
        return new Object[][]{
            {"standard_user", "secret_sauce", true},
            {"locked_out_user", "secret_sauce", false},
            {"standard_user", "wrong", false},
            {"", "", false}
        };
    }

    @Test(dataProvider = "loginData")
    public void login(String user, String pass, boolean shouldPass) {
        System.out.println(user + " / " + pass + " -> expect " + shouldPass);
        // login steps and asserts here
    }
}
```

The test runs 4 times and the report shows each data set separately. Add `parallel = true` to `@DataProvider` to run the rows in parallel.

### Lesson 9.6: testng.xml

```xml
<!DOCTYPE suite SYSTEM "https://testng.org/testng-1.0.dtd">
<suite name="Regression Suite" parallel="classes" thread-count="3">

    <parameter name="browser" value="chrome"/>

    <test name="Smoke">
        <groups>
            <run><include name="smoke"/></run>
        </groups>
        <classes>
            <class name="tests.LoginTest"/>
            <class name="tests.CartTest"/>
        </classes>
    </test>

    <test name="Checkout">
        <classes>
            <class name="tests.CheckoutTest">
                <methods>
                    <include name="checkoutSingleItem"/>
                    <exclude name="checkoutWithCoupon"/>
                </methods>
            </class>
        </classes>
    </test>
</suite>
```

Read the parameter in code:

```java
@Parameters("browser")
@BeforeMethod
public void setUp(@Optional("chrome") String browser) {
    System.out.println("Starting " + browser);
}
```

**Parallel options:** `parallel="methods"` (each test method in its own thread), `"classes"`, `"tests"`, `"instances"`. `thread-count` = how many at once. Parallel needs a thread-safe driver: see Week 10.

### Lesson 9.7: Running with Maven

Add the Surefire plugin to pom.xml so `mvn test` runs your testng.xml:

```xml
<build>
    <plugins>
        <plugin>
            <groupId>org.apache.maven.plugins</groupId>
            <artifactId>maven-surefire-plugin</artifactId>
            <version>3.5.2</version>
            <configuration>
                <suiteXmlFiles>
                    <suiteXmlFile>${suiteXml}</suiteXmlFile>
                </suiteXmlFiles>
            </configuration>
        </plugin>
    </plugins>
</build>
```

with `<suiteXml>testng.xml</suiteXml>` inside `<properties>`. Then:

```bash
mvn clean test                              # run default suite
mvn clean test -DsuiteXml=smoke.xml         # another suite file
mvn clean test -Dbrowser=firefox            # pass a system property
mvn clean test -Dgroups=smoke               # only a group
mvn clean test -Dtest=LoginTest             # only one class
```

`clean` deletes the old `target` folder. Results: `target/surefire-reports/index.html`.

**Maven lifecycle:** validate → compile → test → package → verify → install → deploy. Running a phase runs all phases before it.

### Week 9 tasks

:::task 9.1 Lifecycle
Run the LifecycleTest above and write the exact printed order in your notes.
:::

:::task 9.2 SauceDemo with TestNG
Convert your Week 6 SauceDemo code into a TestNG class with `@BeforeMethod` (open browser, go to URL), `@AfterMethod` (quit) and three `@Test` methods: valid login, locked user, wrong password.
:::

:::task 9.3 DataProvider
Turn the three login tests into one test using a DataProvider with the expected error message as a 3rd column.
:::

:::task 9.4 Groups and suites
Mark valid login as `smoke`, others as `regression`. Create `smoke.xml` running only smoke and run it with Maven.
:::

### Week 9 solutions

:::solution 9.2 and 9.3
```java
package tests;

import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.*;

public class SauceLoginTest {
    WebDriver driver;

    @BeforeMethod
    public void setUp() {
        driver = new ChromeDriver();
        driver.manage().window().maximize();
        driver.get("https://www.saucedemo.com");
    }

    @AfterMethod
    public void tearDown() {
        if (driver != null) driver.quit();
    }

    private void login(String u, String p) {
        driver.findElement(By.id("user-name")).sendKeys(u);
        driver.findElement(By.id("password")).sendKeys(p);
        driver.findElement(By.id("login-button")).click();
    }

    @Test(groups = "smoke")
    public void validLogin() {
        login("standard_user", "secret_sauce");
        Assert.assertTrue(driver.getCurrentUrl().contains("inventory"));
    }

    @DataProvider(name = "badLogins")
    public Object[][] badLogins() {
        return new Object[][]{
            {"locked_out_user", "secret_sauce", "Sorry, this user has been locked out."},
            {"standard_user", "wrong", "Username and password do not match"},
            {"", "", "Username is required"},
            {"standard_user", "", "Password is required"}
        };
    }

    @Test(dataProvider = "badLogins", groups = "regression")
    public void invalidLogin(String u, String p, String expectedMsg) {
        login(u, p);
        String err = driver.findElement(By.cssSelector("[data-test='error']")).getText();
        Assert.assertTrue(err.contains(expectedMsg), "Actual error: " + err);
    }
}
```
:::

:::solution 9.4 smoke.xml
```xml
<!DOCTYPE suite SYSTEM "https://testng.org/testng-1.0.dtd">
<suite name="Smoke">
    <test name="smoke-tests">
        <groups><run><include name="smoke"/></run></groups>
        <classes><class name="tests.SauceLoginTest"/></classes>
    </test>
</suite>
```
Run: `mvn clean test -DsuiteXml=smoke.xml`. Note: when using groups, `@BeforeMethod`/`@AfterMethod` must also run for that group; add `alwaysRun = true` to them: `@BeforeMethod(alwaysRun = true)`.
:::

## Week 10: Page Object Model and the driver factory

**Goal:** separate page logic from test logic and make the driver safe for parallel runs.

### Lesson 10.1: The problem POM solves

Without POM, the locator `By.id("login-button")` is copied into 80 tests. When a developer changes it, you edit 80 files. With POM, each page of the app has **one class** that holds its locators (private) and its actions (public methods). Tests read like test cases:

```java
loginPage.login("standard_user", "secret_sauce");
inventoryPage.addToCart("Sauce Labs Backpack");
Assert.assertEquals(inventoryPage.getCartCount(), 1);
```

**POM rules:**

1. One class per page (or per big component like a header).
2. Locators are `private final By` fields.
3. Methods do actions and **return** the next page object (fluent style) or data.
4. **No assertions in page classes.** Assertions belong in tests.
5. Page classes never create the driver; they receive it.

### Lesson 10.2: BasePage

Common waiting and clicking code lives in one parent class.

```java
package pages;

import org.openqa.selenium.*;
import org.openqa.selenium.support.ui.*;
import java.time.Duration;

public abstract class BasePage {
    protected final WebDriver driver;
    protected final WebDriverWait wait;

    protected BasePage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    protected WebElement visible(By by) {
        return wait.until(ExpectedConditions.visibilityOfElementLocated(by));
    }

    protected void click(By by) {
        wait.until(ExpectedConditions.elementToBeClickable(by)).click();
    }

    protected void type(By by, String text) {
        WebElement el = visible(by);
        el.clear();
        el.sendKeys(text);
    }

    protected String text(By by) {
        return visible(by).getText().trim();
    }

    protected boolean isDisplayed(By by) {
        try { return driver.findElement(by).isDisplayed(); }
        catch (NoSuchElementException e) { return false; }
    }

    public String getTitle() { return driver.getTitle(); }
}
```

### Lesson 10.3: PageFactory (you will see it in old projects)

```java
public class LoginPageOld {
    @FindBy(id = "user-name") private WebElement username;
    @FindBy(id = "password")  private WebElement password;
    @FindBy(id = "login-button") private WebElement loginBtn;

    public LoginPageOld(WebDriver driver) {
        PageFactory.initElements(driver, this);
    }

    public void login(String u, String p) {
        username.sendKeys(u); password.sendKeys(p); loginBtn.click();
    }
}
```

PageFactory is still asked in interviews. Modern projects prefer plain `By` fields (as in this book) because `@FindBy` elements can go stale and are harder to wait on.

### Lesson 10.4: DriverFactory with ThreadLocal

A `static WebDriver` shared by all tests breaks when tests run in parallel: thread 1 and thread 2 fight over one browser. `ThreadLocal` gives **each thread its own driver**.

```java
package driver;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.*;
import org.openqa.selenium.edge.EdgeDriver;
import org.openqa.selenium.firefox.*;
import java.time.Duration;

public final class DriverFactory {
    private static final ThreadLocal<WebDriver> DRIVER = new ThreadLocal<>();

    private DriverFactory() {}

    public static void initDriver(String browser, boolean headless) {
        WebDriver driver;
        switch (browser.toLowerCase()) {
            case "firefox" -> {
                FirefoxOptions o = new FirefoxOptions();
                if (headless) o.addArguments("-headless");
                driver = new FirefoxDriver(o);
            }
            case "edge" -> driver = new EdgeDriver();
            default -> {
                ChromeOptions o = new ChromeOptions();
                if (headless) o.addArguments("--headless=new");
                o.addArguments("--window-size=1920,1080", "--disable-notifications");
                driver = new ChromeDriver(o);
            }
        }
        driver.manage().timeouts().pageLoadTimeout(Duration.ofSeconds(30));
        DRIVER.set(driver);
    }

    public static WebDriver getDriver() {
        WebDriver d = DRIVER.get();
        if (d == null) throw new IllegalStateException("Driver not started. Call initDriver first.");
        return d;
    }

    public static void quitDriver() {
        WebDriver d = DRIVER.get();
        if (d != null) {
            d.quit();
            DRIVER.remove();     // avoid memory leaks
        }
    }
}
```

### Week 10 tasks

:::task 10.1
Create `BasePage`, `LoginPage`, `InventoryPage` for SauceDemo. LoginPage.login returns InventoryPage.
:::

:::task 10.2
Create `DriverFactory` and a `BaseTest` that uses it in `@BeforeMethod`/`@AfterMethod`.
:::

:::task 10.3
Rewrite the Week 9 login tests using the page objects. Run them with `parallel="methods" thread-count="3"`.
:::

The full solution for these tasks is the Week 12 project code, which builds on them. Try it yourself first, then compare.

## Week 11: Test data, listeners, reports, logs and retries

**Goal:** add the professional features every framework is expected to have.

### Lesson 11.1: Reading test data from Excel (Apache POI)

Add to pom.xml:

```xml
<dependency>
    <groupId>org.apache.poi</groupId>
    <artifactId>poi-ooxml</artifactId>
    <version>5.3.0</version>
</dependency>
```

```java
package utils;

import org.apache.poi.ss.usermodel.*;
import java.io.FileInputStream;
import java.io.IOException;

public final class ExcelReader {
    private ExcelReader() {}

    /** Reads a sheet into Object[][] for a DataProvider. Row 0 is the header and is skipped. */
    public static Object[][] read(String path, String sheetName) {
        try (FileInputStream fis = new FileInputStream(path);
             Workbook wb = WorkbookFactory.create(fis)) {
            Sheet sheet = wb.getSheet(sheetName);
            if (sheet == null) throw new IllegalArgumentException("No sheet " + sheetName);
            int rows = sheet.getLastRowNum();                 // excludes header
            int cols = sheet.getRow(0).getLastCellNum();
            DataFormatter fmt = new DataFormatter();          // reads every cell as text
            Object[][] data = new Object[rows][cols];
            for (int r = 1; r <= rows; r++) {
                Row row = sheet.getRow(r);
                for (int c = 0; c < cols; c++) {
                    data[r - 1][c] = row == null ? "" : fmt.formatCellValue(row.getCell(c));
                }
            }
            return data;
        } catch (IOException e) {
            throw new RuntimeException("Cannot read Excel " + path, e);
        }
    }
}
```

Excel file `src/test/resources/testdata.xlsx`, sheet `login`:

| username | password | expected |
|---|---|---|
| standard_user | secret_sauce | inventory |
| locked_out_user | secret_sauce | locked out |
| problem_user | secret_sauce | inventory |

```java
@DataProvider(name = "excelLogin")
public Object[][] excelLogin() {
    return ExcelReader.read("src/test/resources/testdata.xlsx", "login");
}
```

**JSON test data** is also common. With Jackson (`com.fasterxml.jackson.core:jackson-databind`), you can read `users.json` into a `List<Map<String,String>>` with `new ObjectMapper().readValue(file, new TypeReference<>(){})`.

### Lesson 11.2: TestNG listeners

A **listener** reacts to test events: start, pass, fail, skip. Use it for screenshots on failure and reports.

```java
public class SimpleListener implements ITestListener {
    @Override public void onTestStart(ITestResult r)   { System.out.println("START " + r.getName()); }
    @Override public void onTestSuccess(ITestResult r) { System.out.println("PASS  " + r.getName()); }
    @Override public void onTestFailure(ITestResult r) { System.out.println("FAIL  " + r.getName() + " " + r.getThrowable()); }
    @Override public void onTestSkipped(ITestResult r) { System.out.println("SKIP  " + r.getName()); }
}
```

Register in testng.xml:

```xml
<listeners>
    <listener class-name="listeners.TestListener"/>
</listeners>
```

or on a class: `@Listeners(listeners.TestListener.class)`.

### Lesson 11.3: Extent Reports

Add:

```xml
<dependency>
    <groupId>com.aventstack</groupId>
    <artifactId>extentreports</artifactId>
    <version>5.1.2</version>
</dependency>
```

Extent creates a nice HTML report with pass/fail charts, steps and screenshots. (**Allure** is the popular alternative; it needs the Allure command-line tool to view.) Full code is in Week 12.

### Lesson 11.4: Logging with Log4j2

```xml
<dependency>
    <groupId>org.apache.logging.log4j</groupId>
    <artifactId>log4j-core</artifactId>
    <version>2.24.1</version>
</dependency>
```

`src/test/resources/log4j2.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Configuration status="WARN">
    <Appenders>
        <Console name="Console" target="SYSTEM_OUT">
            <PatternLayout pattern="%d{HH:mm:ss} [%t] %-5level %c{1} - %msg%n"/>
        </Console>
        <File name="File" fileName="logs/automation.log" append="false">
            <PatternLayout pattern="%d{yyyy-MM-dd HH:mm:ss} [%t] %-5level %c{1} - %msg%n"/>
        </File>
    </Appenders>
    <Loggers>
        <Root level="info">
            <AppenderRef ref="Console"/>
            <AppenderRef ref="File"/>
        </Root>
    </Loggers>
</Configuration>
```

```java
private static final Logger log = LogManager.getLogger(LoginPage.class);
log.info("Logging in as {}", user);
log.error("Login failed", exception);
```

### Lesson 11.5: Retry failed tests

```java
package listeners;

import org.testng.IRetryAnalyzer;
import org.testng.ITestResult;

public class RetryAnalyzer implements IRetryAnalyzer {
    private int count = 0;
    private static final int MAX = 1;      // retry once

    @Override
    public boolean retry(ITestResult result) {
        if (count < MAX) { count++; return true; }
        return false;
    }
}
```

Apply to one test: `@Test(retryAnalyzer = RetryAnalyzer.class)`, or to all tests with an annotation transformer (Week 12 code).

:::warn Retry is not a cure
Retrying hides flaky tests. Use at most one retry, and track which tests needed it. Fix the cause: missing wait, test dependency, bad test data.
:::

## Week 12: Project 1: the complete SauceDemo framework

**Goal:** build and publish a framework you can explain in interviews. Type every file yourself.

### Project structure

```text
saucedemo-framework/
├── pom.xml
├── testng.xml
├── README.md
├── .gitignore
└── src/test/
    ├── java/
    │   ├── driver/DriverFactory.java          (Week 10)
    │   ├── utils/ConfigReader.java
    │   ├── utils/ExcelReader.java              (Week 11)
    │   ├── utils/ScreenshotUtil.java
    │   ├── reports/ExtentManager.java
    │   ├── listeners/TestListener.java
    │   ├── listeners/RetryAnalyzer.java        (Week 11)
    │   ├── listeners/RetryTransformer.java
    │   ├── pages/BasePage.java                 (Week 10)
    │   ├── pages/LoginPage.java
    │   ├── pages/InventoryPage.java
    │   ├── pages/CartPage.java
    │   ├── pages/CheckoutPage.java
    │   ├── base/BaseTest.java
    │   └── tests/LoginTest.java, CartTest.java, CheckoutTest.java
    └── resources/
        ├── config.properties
        ├── testdata.xlsx
        └── log4j2.xml
```

### pom.xml

```xml
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    <groupId>com.yourname</groupId>
    <artifactId>saucedemo-framework</artifactId>
    <version>1.0</version>

    <properties>
        <maven.compiler.release>21</maven.compiler.release>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
        <suiteXml>testng.xml</suiteXml>
    </properties>

    <dependencies>
        <dependency>
            <groupId>org.seleniumhq.selenium</groupId>
            <artifactId>selenium-java</artifactId>
            <version>4.27.0</version>
        </dependency>
        <dependency>
            <groupId>org.testng</groupId>
            <artifactId>testng</artifactId>
            <version>7.10.2</version>
        </dependency>
        <dependency>
            <groupId>com.aventstack</groupId>
            <artifactId>extentreports</artifactId>
            <version>5.1.2</version>
        </dependency>
        <dependency>
            <groupId>org.apache.poi</groupId>
            <artifactId>poi-ooxml</artifactId>
            <version>5.3.0</version>
        </dependency>
        <dependency>
            <groupId>org.apache.logging.log4j</groupId>
            <artifactId>log4j-core</artifactId>
            <version>2.24.1</version>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-surefire-plugin</artifactId>
                <version>3.5.2</version>
                <configuration>
                    <suiteXmlFiles>
                        <suiteXmlFile>${suiteXml}</suiteXmlFile>
                    </suiteXmlFiles>
                </configuration>
            </plugin>
        </plugins>
    </build>
</project>
```

### config.properties

```properties
url=https://www.saucedemo.com
browser=chrome
headless=false
timeout=10
standard.user=standard_user
password=secret_sauce
```

### ConfigReader.java

Values passed on the command line (`-Dbrowser=firefox`) win over the file, which is how CI changes settings.

```java
package utils;

import java.io.InputStream;
import java.util.Properties;

public final class ConfigReader {
    private static final Properties PROP = new Properties();

    static {
        try (InputStream in = ConfigReader.class.getClassLoader().getResourceAsStream("config.properties")) {
            if (in == null) throw new IllegalStateException("config.properties not on classpath");
            PROP.load(in);
        } catch (Exception e) {
            throw new RuntimeException("Failed to load config", e);
        }
    }

    private ConfigReader() {}

    public static String get(String key) {
        String fromCmd = System.getProperty(key);
        if (fromCmd != null && !fromCmd.isBlank()) return fromCmd.trim();
        String v = PROP.getProperty(key);
        if (v == null) throw new IllegalArgumentException("Missing config key: " + key);
        return v.trim();
    }

    public static boolean getBool(String key) { return Boolean.parseBoolean(get(key)); }
}
```

### LoginPage.java

```java
package pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class LoginPage extends BasePage {
    private final By username = By.id("user-name");
    private final By password = By.id("password");
    private final By loginBtn = By.id("login-button");
    private final By error = By.cssSelector("[data-test='error']");

    public LoginPage(WebDriver driver) { super(driver); }

    public LoginPage open(String url) {
        driver.get(url);
        return this;
    }

    public InventoryPage loginAs(String user, String pass) {
        submit(user, pass);
        return new InventoryPage(driver);
    }

    public LoginPage loginExpectingError(String user, String pass) {
        submit(user, pass);
        return this;
    }

    private void submit(String user, String pass) {
        type(username, user);
        type(password, pass);
        click(loginBtn);
    }

    public String getError() { return text(error); }
}
```

### InventoryPage.java

```java
package pages;

import org.openqa.selenium.*;
import org.openqa.selenium.support.ui.Select;
import java.util.List;

public class InventoryPage extends BasePage {
    private final By title = By.className("title");
    private final By itemNames = By.className("inventory_item_name");
    private final By itemPrices = By.className("inventory_item_price");
    private final By cartBadge = By.className("shopping_cart_badge");
    private final By cartLink = By.className("shopping_cart_link");
    private final By sort = By.className("product_sort_container");
    private final By menu = By.id("react-burger-menu-btn");
    private final By logout = By.id("logout_sidebar_link");

    public InventoryPage(WebDriver driver) { super(driver); }

    public String getHeader() { return text(title); }

    private By addButtonFor(String product) {
        return By.xpath("//div[text()='" + product + "']/ancestor::div[@class='inventory_item']//button");
    }

    public InventoryPage addToCart(String product) {
        click(addButtonFor(product));
        return this;
    }

    public int getCartCount() {
        return isDisplayed(cartBadge) ? Integer.parseInt(text(cartBadge)) : 0;
    }

    public List<String> getProductNames() {
        return driver.findElements(itemNames).stream().map(WebElement::getText).toList();
    }

    public List<Double> getPrices() {
        return driver.findElements(itemPrices).stream()
                .map(e -> Double.parseDouble(e.getText().replace("$", ""))).toList();
    }

    public InventoryPage sortBy(String visibleText) {
        new Select(visible(sort)).selectByVisibleText(visibleText);
        return this;
    }

    public CartPage openCart() {
        click(cartLink);
        return new CartPage(driver);
    }

    public LoginPage logout() {
        click(menu);
        click(logout);
        return new LoginPage(driver);
    }
}
```

### CartPage.java and CheckoutPage.java

```java
package pages;

import org.openqa.selenium.*;
import java.util.List;

public class CartPage extends BasePage {
    private final By itemNames = By.className("inventory_item_name");
    private final By checkoutBtn = By.id("checkout");

    public CartPage(WebDriver driver) { super(driver); }

    public List<String> getItems() {
        return driver.findElements(itemNames).stream().map(WebElement::getText).toList();
    }

    public CartPage remove(String product) {
        click(By.xpath("//div[text()='" + product + "']/ancestor::div[@class='cart_item']//button"));
        return this;
    }

    public CheckoutPage checkout() {
        click(checkoutBtn);
        return new CheckoutPage(driver);
    }
}
```

```java
package pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class CheckoutPage extends BasePage {
    private final By first = By.id("first-name");
    private final By last = By.id("last-name");
    private final By zip = By.id("postal-code");
    private final By cont = By.id("continue");
    private final By error = By.cssSelector("[data-test='error']");
    private final By itemTotal = By.className("summary_subtotal_label");
    private final By tax = By.className("summary_tax_label");
    private final By total = By.className("summary_total_label");
    private final By finish = By.id("finish");
    private final By complete = By.className("complete-header");

    public CheckoutPage(WebDriver driver) { super(driver); }

    public CheckoutPage fillDetails(String f, String l, String z) {
        type(first, f);
        type(last, l);
        type(zip, z);
        click(cont);
        return this;
    }

    public String getError() { return text(error); }

    private double money(By by) {                     // "Item total: $29.99" -> 29.99
        String t = text(by);
        return Double.parseDouble(t.substring(t.indexOf('$') + 1));
    }

    public double getItemTotal() { return money(itemTotal); }
    public double getTax() { return money(tax); }
    public double getTotal() { return money(total); }

    public String finishOrder() {
        click(finish);
        return text(complete);
    }
}
```

### ScreenshotUtil.java

```java
package utils;

import org.openqa.selenium.*;

public final class ScreenshotUtil {
    private ScreenshotUtil() {}

    public static String base64(WebDriver driver) {
        return ((TakesScreenshot) driver).getScreenshotAs(OutputType.BASE64);
    }
}
```

### ExtentManager.java

```java
package reports;

import com.aventstack.extentreports.ExtentReports;
import com.aventstack.extentreports.ExtentTest;
import com.aventstack.extentreports.reporter.ExtentSparkReporter;

public final class ExtentManager {
    private static ExtentReports extent;
    private static final ThreadLocal<ExtentTest> TEST = new ThreadLocal<>();

    private ExtentManager() {}

    public static synchronized ExtentReports get() {
        if (extent == null) {
            ExtentSparkReporter spark = new ExtentSparkReporter("reports/ExtentReport.html");
            spark.config().setReportName("SauceDemo Automation");
            spark.config().setDocumentTitle("Test Results");
            extent = new ExtentReports();
            extent.attachReporter(spark);
            extent.setSystemInfo("Browser", utils.ConfigReader.get("browser"));
            extent.setSystemInfo("Tester", "Your Name");
        }
        return extent;
    }

    public static void setTest(ExtentTest t) { TEST.set(t); }
    public static ExtentTest test() { return TEST.get(); }
    public static void remove() { TEST.remove(); }
}
```

### TestListener.java

```java
package listeners;

import com.aventstack.extentreports.MediaEntityBuilder;
import driver.DriverFactory;
import org.testng.*;
import reports.ExtentManager;
import utils.ScreenshotUtil;

public class TestListener implements ITestListener {

    @Override
    public void onTestStart(ITestResult r) {
        String name = r.getMethod().getMethodName();
        Object[] params = r.getParameters();
        if (params.length > 0) name += " " + java.util.Arrays.toString(params);
        ExtentManager.setTest(ExtentManager.get().createTest(name, r.getMethod().getDescription()));
    }

    @Override
    public void onTestSuccess(ITestResult r) {
        ExtentManager.test().pass("Test passed");
    }

    @Override
    public void onTestFailure(ITestResult r) {
        ExtentManager.test().fail(r.getThrowable());
        try {
            String img = ScreenshotUtil.base64(DriverFactory.getDriver());
            ExtentManager.test().fail("Screenshot",
                    MediaEntityBuilder.createScreenCaptureFromBase64String(img).build());
        } catch (Exception e) {
            ExtentManager.test().warning("Could not take screenshot: " + e.getMessage());
        }
    }

    @Override
    public void onTestSkipped(ITestResult r) {
        if (ExtentManager.test() != null) ExtentManager.test().skip(r.getThrowable());
    }

    @Override
    public void onFinish(ITestContext ctx) {
        ExtentManager.get().flush();
    }
}
```

The screenshot is taken in `onTestFailure`, which TestNG calls **before** `@AfterMethod` quits the browser, so the driver is still alive.

### RetryTransformer.java

```java
package listeners;

import org.testng.IAnnotationTransformer;
import org.testng.annotations.ITestAnnotation;
import java.lang.reflect.Constructor;
import java.lang.reflect.Method;

public class RetryTransformer implements IAnnotationTransformer {
    @Override
    public void transform(ITestAnnotation annotation, Class testClass,
                          Constructor testConstructor, Method testMethod) {
        annotation.setRetryAnalyzer(RetryAnalyzer.class);
    }
}
```

### BaseTest.java

```java
package base;

import driver.DriverFactory;
import org.openqa.selenium.WebDriver;
import org.testng.annotations.*;
import pages.LoginPage;
import utils.ConfigReader;

public abstract class BaseTest {

    @BeforeMethod(alwaysRun = true)
    public void setUp() {
        DriverFactory.initDriver(ConfigReader.get("browser"), ConfigReader.getBool("headless"));
    }

    @AfterMethod(alwaysRun = true)
    public void tearDown() {
        DriverFactory.quitDriver();
    }

    protected WebDriver driver() { return DriverFactory.getDriver(); }

    protected LoginPage openApp() {
        return new LoginPage(driver()).open(ConfigReader.get("url"));
    }
}
```

### LoginTest.java

```java
package tests;

import base.BaseTest;
import org.testng.Assert;
import org.testng.annotations.*;
import pages.InventoryPage;
import utils.ConfigReader;
import utils.ExcelReader;

public class LoginTest extends BaseTest {

    @Test(groups = {"smoke"}, description = "Valid user lands on Products page")
    public void validLogin() {
        InventoryPage inv = openApp().loginAs(ConfigReader.get("standard.user"), ConfigReader.get("password"));
        Assert.assertEquals(inv.getHeader(), "Products");
    }

    @DataProvider(name = "invalid")
    public Object[][] invalid() {
        return new Object[][]{
            {"locked_out_user", "secret_sauce", "locked out"},
            {"standard_user", "bad_pass", "do not match"},
            {"", "secret_sauce", "Username is required"},
            {"standard_user", "", "Password is required"}
        };
    }

    @Test(dataProvider = "invalid", groups = {"regression"})
    public void invalidLogin(String user, String pass, String expected) {
        String err = openApp().loginExpectingError(user, pass).getError();
        Assert.assertTrue(err.contains(expected), "Error was: " + err);
    }

    @DataProvider(name = "excel")
    public Object[][] excel() {
        return ExcelReader.read("src/test/resources/testdata.xlsx", "login");
    }

    @Test(dataProvider = "excel", groups = {"regression"}, enabled = true)
    public void loginFromExcel(String user, String pass, String expected) {
        if (expected.equals("inventory")) {
            Assert.assertEquals(openApp().loginAs(user, pass).getHeader(), "Products");
        } else {
            Assert.assertTrue(openApp().loginExpectingError(user, pass).getError().contains(expected));
        }
    }

    @Test(groups = {"regression"})
    public void logoutReturnsToLogin() {
        openApp().loginAs("standard_user", "secret_sauce").logout();
        Assert.assertTrue(driver().getCurrentUrl().endsWith("saucedemo.com/"));
    }
}
```

### CartTest.java

```java
package tests;

import base.BaseTest;
import org.testng.Assert;
import org.testng.annotations.Test;
import org.testng.asserts.SoftAssert;
import pages.*;
import java.util.*;

public class CartTest extends BaseTest {

    private InventoryPage login() {
        return openApp().loginAs("standard_user", "secret_sauce");
    }

    @Test(groups = {"smoke"})
    public void addTwoItems() {
        InventoryPage inv = login().addToCart("Sauce Labs Backpack").addToCart("Sauce Labs Bike Light");
        Assert.assertEquals(inv.getCartCount(), 2);
        List<String> items = inv.openCart().getItems();
        Assert.assertEquals(items, List.of("Sauce Labs Backpack", "Sauce Labs Bike Light"));
    }

    @Test(groups = {"regression"})
    public void removeItem() {
        CartPage cart = login().addToCart("Sauce Labs Backpack").addToCart("Sauce Labs Onesie")
                .openCart().remove("Sauce Labs Backpack");
        Assert.assertEquals(cart.getItems(), List.of("Sauce Labs Onesie"));
    }

    @Test(groups = {"regression"})
    public void sortPriceLowToHigh() {
        List<Double> prices = login().sortBy("Price (low to high)").getPrices();
        List<Double> sorted = new ArrayList<>(prices);
        Collections.sort(sorted);
        Assert.assertEquals(prices, sorted);
    }

    @Test(groups = {"regression"})
    public void sortNameZtoA() {
        InventoryPage inv = login().sortBy("Name (Z to A)");
        List<String> names = inv.getProductNames();
        List<String> expected = new ArrayList<>(names);
        expected.sort(Comparator.reverseOrder());
        SoftAssert soft = new SoftAssert();
        soft.assertEquals(names, expected);
        soft.assertEquals(names.size(), 6);
        soft.assertAll();
    }
}
```

### CheckoutTest.java

```java
package tests;

import base.BaseTest;
import org.testng.Assert;
import org.testng.annotations.Test;
import pages.CheckoutPage;

public class CheckoutTest extends BaseTest {

    @Test(groups = {"smoke"}, description = "End-to-end order with two items")
    public void placeOrder() {
        CheckoutPage co = openApp().loginAs("standard_user", "secret_sauce")
                .addToCart("Sauce Labs Backpack")
                .addToCart("Sauce Labs Bike Light")
                .openCart()
                .checkout()
                .fillDetails("Ravi", "Kumar", "380001");

        double expectedItems = 29.99 + 9.99;
        Assert.assertEquals(co.getItemTotal(), expectedItems, 0.001);
        Assert.assertEquals(co.getTotal(), co.getItemTotal() + co.getTax(), 0.001);
        Assert.assertEquals(co.finishOrder(), "Thank you for your order!");
    }

    @Test(groups = {"regression"})
    public void checkoutNeedsFirstName() {
        String err = openApp().loginAs("standard_user", "secret_sauce")
                .addToCart("Sauce Labs Backpack").openCart().checkout()
                .fillDetails("", "Kumar", "380001").getError();
        Assert.assertTrue(err.contains("First Name is required"));
    }
}
```

### testng.xml

```xml
<!DOCTYPE suite SYSTEM "https://testng.org/testng-1.0.dtd">
<suite name="SauceDemo Regression" parallel="methods" thread-count="3">
    <listeners>
        <listener class-name="listeners.TestListener"/>
        <listener class-name="listeners.RetryTransformer"/>
    </listeners>
    <test name="All">
        <classes>
            <class name="tests.LoginTest"/>
            <class name="tests.CartTest"/>
            <class name="tests.CheckoutTest"/>
        </classes>
    </test>
</suite>
```

Run: `mvn clean test`, then open `reports/ExtentReport.html`. Try `mvn clean test -Dheadless=true` and `-Dbrowser=firefox`.

### README.md for GitHub

```markdown
# SauceDemo UI Automation Framework

Selenium 4 + Java 21 + TestNG + Maven, Page Object Model.

## Features
- Page Object Model with a BasePage of explicit-wait helpers
- Thread-safe DriverFactory (ThreadLocal) for parallel runs
- Config in config.properties, overridable from the command line
- Data-driven tests with DataProvider and Excel (Apache POI)
- Extent HTML report with screenshots on failure
- Retry of failed tests once, Log4j2 logging
- Runs in GitHub Actions on every push

## Run
mvn clean test                       # all tests
mvn clean test -Dheadless=true       # headless
mvn clean test -Dbrowser=firefox
Report: reports/ExtentReport.html
```

### Week 12 tasks

:::task 12.1
Build the whole framework above, run it, open the report.
:::

:::task 12.2
Break a locator on purpose and confirm the report shows a screenshot and the test was retried once.
:::

:::task 12.3
Add 5 more tests of your own: product detail page, reset app state, problem_user images, cart persists after logout, continue shopping button.
:::

:::task 12.4
Push to GitHub with the README. Pin the repository on your profile.
:::

### How to explain this framework in an interview (memorise the flow)

"I built a hybrid framework using Selenium WebDriver with Java and TestNG, managed with Maven. It follows the Page Object Model: each page has a class with private locators and public action methods, and all pages extend a BasePage that wraps explicit waits. The driver is created by a DriverFactory using ThreadLocal, so tests run in parallel safely. Settings like URL and browser are in a config.properties file and can be overridden from the command line, which is how Jenkins runs it headless. Test data comes from DataProviders and Excel using Apache POI. A TestNG listener creates Extent reports and attaches a screenshot when a test fails, and a retry analyzer re-runs a failed test once. Logs use Log4j2. The suite is triggered from Jenkins or GitHub Actions on every commit and nightly."

### Month 3 interview check

1. Explain your framework (above).
2. What is POM? Advantages? Do you put assertions in page classes? (No.)
3. PageFactory vs By locators.
4. TestNG annotations and order; `@BeforeTest` vs `@BeforeMethod`.
5. How do you run tests in parallel? What problem does ThreadLocal solve?
6. Hard vs soft assert.
7. How do you skip a test? (`enabled=false`, `throw new SkipException("...")`, dependsOnMethods failure.)
8. How do you re-run failed tests? (`IRetryAnalyzer`; also `testng-failed.xml` in test-output.)
9. How do you pass parameters from testng.xml / command line?
10. What listeners have you used? (ITestListener, IRetryAnalyzer, IAnnotationTransformer, ISuiteListener.)
11. How do you read data from Excel?
12. Where do you keep config? Why not hard-code?
13. How do you capture a screenshot only on failure?
14. What is Maven? What is pom.xml? What do `clean`, `test`, `install` do?
15. What is the difference between `groups` and `dependsOnGroups`?
