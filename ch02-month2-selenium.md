# Month 2: Selenium WebDriver

Selenium WebDriver is a library that controls a real browser through code. It is free, supports all major browsers, and is still the tool most named in Indian automation job posts. This month you learn every Selenium feature asked in interviews and practise on safe public practice websites.

## Week 5: Maven project and your first Selenium tests

**Goal:** create a Maven project, open a browser with code and use the basic browser commands.

### Lesson 5.1: How Selenium works

1. Your Java code calls Selenium methods (`driver.get(...)`, `element.click()`).
2. Selenium converts them into **W3C WebDriver protocol** commands (HTTP + JSON).
3. A **browser driver** (chromedriver, geckodriver, msedgedriver) receives them.
4. The driver controls the real browser and sends the result back.

Since Selenium 4.6, **Selenium Manager** downloads the right driver automatically. You no longer need to download chromedriver or use WebDriverManager.

**Selenium components:** WebDriver (browser automation, what we use), Selenium Grid (run tests on many machines/browsers in parallel, Week 19), Selenium IDE (record and play browser extension, good for quick demos only).

### Lesson 5.2: Create the Maven project

In IntelliJ: New Project → **Maven** (Build system: Maven) → name `selenium-practice` → GroupId `com.yourname` → Create. Open `pom.xml` and add dependencies:

```xml
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    <groupId>com.yourname</groupId>
    <artifactId>selenium-practice</artifactId>
    <version>1.0</version>

    <properties>
        <maven.compiler.source>21</maven.compiler.source>
        <maven.compiler.target>21</maven.compiler.target>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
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
    </dependencies>
</project>
```

Click the Maven "Load changes" icon. Maven downloads the libraries from Maven Central into `~/.m2`.

> **Versions:** this book uses versions that are known to work together. Newer 4.x versions of Selenium work the same way; check mvnrepository.com for the latest and update the number.

**Maven folder layout:** `src/main/java` (framework code like pages and utils), `src/test/java` (tests), `src/test/resources` (config, test data), `target/` (output, never commit it).

### Lesson 5.3: First script

Create `src/test/java/basics/FirstTest.java`:

```java
package basics;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;

public class FirstTest {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();       // opens Chrome
        driver.manage().window().maximize();
        driver.get("https://the-internet.herokuapp.com/");

        String title = driver.getTitle();
        System.out.println("Title: " + title);
        System.out.println("URL: " + driver.getCurrentUrl());

        if (title.equals("The Internet")) System.out.println("PASS");
        else System.out.println("FAIL");

        driver.quit();                              // closes browser and ends session
    }
}
```

### Lesson 5.4: Browser commands

| Command | What it does |
|---|---|
| `driver.get(url)` | Opens URL and waits for the page load |
| `driver.getTitle()` | Page title |
| `driver.getCurrentUrl()` | Current URL |
| `driver.getPageSource()` | Full HTML |
| `driver.navigate().to(url)` | Opens URL (keeps history) |
| `driver.navigate().back()` / `forward()` / `refresh()` | Browser buttons |
| `driver.manage().window().maximize()` | Maximise |
| `driver.manage().window().setSize(new Dimension(375, 812))` | Mobile-size window |
| `driver.manage().deleteAllCookies()` | Clear cookies |
| `driver.close()` | Closes **current window** only |
| `driver.quit()` | Closes **all windows** and ends the driver session |

### Lesson 5.5: Other browsers and options

```java
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.firefox.FirefoxDriver;
import org.openqa.selenium.edge.EdgeDriver;

ChromeOptions options = new ChromeOptions();
options.addArguments("--headless=new");            // no visible window
options.addArguments("--window-size=1920,1080");
options.addArguments("--incognito");
options.addArguments("--disable-notifications");
WebDriver driver = new ChromeDriver(options);

WebDriver ff = new FirefoxDriver();
WebDriver edge = new EdgeDriver();
```

### Week 5 tasks

:::task 5.1 Title check
Open https://www.saucedemo.com, print the title, check it equals "Swag Labs".
:::

:::task 5.2 Navigation
Open the-internet.herokuapp.com, then navigate to /login, go back, go forward, refresh, and print the URL after each step.
:::

:::task 5.3 Multiple browsers
Write a method `WebDriver createDriver(String name)` that returns Chrome, Firefox or Edge based on the text, and headless Chrome for "chrome-headless".
:::

:::task 5.4 Mobile size
Open saucedemo in a 375×812 window and take a screenshot (use the code from Lesson 7.8 later, or just print the window size now).
:::

### Week 5 solutions

:::solution 5.1 to 5.3
```java
package basics;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.*;
import org.openqa.selenium.edge.EdgeDriver;
import org.openqa.selenium.firefox.FirefoxDriver;

public class Week5 {

    static WebDriver createDriver(String name) {
        switch (name.toLowerCase()) {
            case "firefox": return new FirefoxDriver();
            case "edge": return new EdgeDriver();
            case "chrome-headless": {
                ChromeOptions o = new ChromeOptions();
                o.addArguments("--headless=new", "--window-size=1920,1080");
                return new ChromeDriver(o);
            }
            default: return new ChromeDriver();
        }
    }

    public static void main(String[] args) {
        WebDriver driver = createDriver("chrome");
        try {
            // 5.1
            driver.get("https://www.saucedemo.com");
            System.out.println(driver.getTitle().equals("Swag Labs") ? "PASS" : "FAIL");

            // 5.2
            driver.get("https://the-internet.herokuapp.com/");
            driver.navigate().to("https://the-internet.herokuapp.com/login");
            System.out.println(driver.getCurrentUrl());
            driver.navigate().back();    System.out.println(driver.getCurrentUrl());
            driver.navigate().forward(); System.out.println(driver.getCurrentUrl());
            driver.navigate().refresh(); System.out.println(driver.getCurrentUrl());
        } finally {
            driver.quit();               // always close, even if something fails
        }
    }
}
```
:::

## Week 6: Locators and WebElement

**Goal:** find any element on any page, with the most stable locator.

### Lesson 6.1: Inspecting HTML

Right-click an element → **Inspect**. You see HTML like:

```html
<input type="text" id="user-name" name="user-name" class="input_error form_input"
       placeholder="Username" data-test="username">
```

- `input` is the **tag**.
- `id`, `name`, `class`, `placeholder`, `data-test` are **attributes**.
- Press **Ctrl+F** in the Elements panel to test a CSS selector or XPath. It shows "1 of 1" when your locator is unique.

### Lesson 6.2: The 8 locator types

| Locator | Example | Notes |
|---|---|---|
| `By.id` | `By.id("user-name")` | Fastest and best if id is unique and not auto-generated |
| `By.name` | `By.name("password")` | Good for form fields |
| `By.className` | `By.className("inventory_item")` | One class only, no spaces |
| `By.tagName` | `By.tagName("a")` | Usually for findElements (all links) |
| `By.linkText` | `By.linkText("Forgot password?")` | Exact link text |
| `By.partialLinkText` | `By.partialLinkText("Forgot")` | Part of link text |
| `By.cssSelector` | `By.cssSelector("#login-button")` | Fast, flexible |
| `By.xpath` | `By.xpath("//input[@id='user-name']")` | Most powerful, can use text and go up the tree |

### Lesson 6.3: CSS selectors

| Pattern | Meaning | Example |
|---|---|---|
| `#id` | by id | `#login-button` |
| `.class` | by class | `.btn_primary` |
| `tag.class` | tag with class | `button.btn_inventory` |
| `[attr='v']` | attribute equals | `[data-test='username']` |
| `[attr^='v']` | starts with | `[id^='add-to-cart']` |
| `[attr$='v']` | ends with | `[id$='backpack']` |
| `[attr*='v']` | contains | `[class*='inventory']` |
| `A B` | B anywhere inside A | `form input` |
| `A > B` | direct child | `ul > li` |
| `A + B` | next sibling | `label + input` |
| `:nth-child(n)` | nth child | `tr:nth-child(2)` |

### Lesson 6.4: XPath

**Absolute** XPath starts from the root: `/html/body/div[1]/form/input[2]`. It breaks when anything changes; never use it.

**Relative** XPath starts with `//` and searches anywhere:

| Pattern | Example |
|---|---|
| By attribute | `//input[@name='password']` |
| By text | `//button[text()='Login']` |
| Text with extra spaces | `//button[normalize-space()='Login']` |
| contains | `//div[contains(@class,'error')]`, `//a[contains(text(),'Forgot')]` |
| starts-with | `//input[starts-with(@id,'user')]` |
| AND / OR | `//input[@type='text' and @name='q']` |
| Index | `(//div[@class='inventory_item'])[3]` |
| Parent | `//input[@id='pwd']/..` or `/parent::div` |
| Following sibling | `//label[text()='Email']/following-sibling::input` |
| Preceding sibling | `//td[text()='Ravi']/preceding-sibling::td` |
| Ancestor | `//button[text()='Add']/ancestor::div[@class='card']` |
| Descendant | `//form[@id='login']//input` |
| Following | `//h2[text()='Prices']/following::table[1]` |

:::note The most useful XPath pattern in real projects
Find a row by its visible text and then act inside that row:
`//div[text()='Sauce Labs Backpack']/ancestor::div[@class='inventory_item']//button`
This clicks "Add to cart" for one product, even when the list order changes.
:::

**CSS vs XPath:** CSS is a little faster and cleaner; XPath can search by text and move **up** to parents. Use CSS when possible, XPath when you need text or parent/sibling.

**Locator priority:** id → name → data-test/data-testid → CSS → relative XPath. Avoid dynamic ids like `id="btn_49283"` that change on every load; use `starts-with` or another attribute.

### Lesson 6.5: Relative locators (Selenium 4)

```java
import static org.openqa.selenium.support.locators.RelativeLocator.with;

WebElement password = driver.findElement(By.id("password"));
WebElement loginBtn = driver.findElement(with(By.tagName("input")).below(password));
```

Also `above()`, `toLeftOf()`, `toRightOf()`, `near()`.

### Lesson 6.6: WebElement methods

```java
WebElement user = driver.findElement(By.id("user-name"));
user.clear();
user.sendKeys("standard_user");
user.sendKeys(Keys.TAB);                  // keyboard keys
String txt = el.getText();                 // visible text
String v = user.getAttribute("value");     // value typed in the input
String v2 = user.getDomProperty("value");  // Selenium 4.x preferred way for properties
String color = el.getCssValue("color");    // rgba(...)
boolean a = el.isDisplayed();
boolean b = el.isEnabled();
boolean c = checkbox.isSelected();
el.click();
form.submit();
Rectangle r = el.getRect();                // size and position
```

### Lesson 6.7: findElement vs findElements

```java
WebElement one = driver.findElement(By.id("x"));
// throws NoSuchElementException if nothing found

List<WebElement> many = driver.findElements(By.cssSelector(".inventory_item_name"));
// returns empty list if nothing found: never throws
System.out.println("Products: " + many.size());
for (WebElement e : many) System.out.println(e.getText());

// safe check if element exists
boolean exists = !driver.findElements(By.id("error")).isEmpty();
```

### Week 6 tasks (use https://www.saucedemo.com, user `standard_user`, password `secret_sauce`; these are public demo credentials shown on the site)

:::task 6.1 Login
Log in using `By.id` and verify the URL contains "inventory".
:::

:::task 6.2 Wrong password
Log in with a wrong password and verify the error text contains "do not match".
:::

:::task 6.3 Product list
After login, print all product names and prices and count them (expected 6).
:::

:::task 6.4 Add to cart by name
Add "Sauce Labs Bike Light" to cart using a text-based XPath, and verify the cart badge shows 1.
:::

:::task 6.5 Write locators
Write a CSS and an XPath for: the username box, the login button, the 3rd product name, every "Add to cart" button.
:::

:::task 6.6 Sort check
Select "Price (low to high)" from the sort dropdown (use `Select`, see Lesson 7.3) and verify prices are sorted ascending.
:::

### Week 6 solutions

:::solution 6.1 to 6.4 and 6.6
```java
package basics;

import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.Select;
import java.util.*;

public class Week6 {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();
        try {
            driver.manage().window().maximize();
            driver.get("https://www.saucedemo.com");

            // 6.2 wrong password first
            driver.findElement(By.id("user-name")).sendKeys("standard_user");
            driver.findElement(By.id("password")).sendKeys("wrong");
            driver.findElement(By.id("login-button")).click();
            String err = driver.findElement(By.cssSelector("[data-test='error']")).getText();
            System.out.println("6.2 " + (err.contains("do not match") ? "PASS" : "FAIL"));

            // 6.1 correct login
            driver.findElement(By.id("password")).clear();
            driver.findElement(By.id("password")).sendKeys("secret_sauce");
            driver.findElement(By.id("login-button")).click();
            System.out.println("6.1 " + (driver.getCurrentUrl().contains("inventory") ? "PASS" : "FAIL"));

            // 6.3
            List<WebElement> names = driver.findElements(By.className("inventory_item_name"));
            List<WebElement> prices = driver.findElements(By.className("inventory_item_price"));
            for (int i = 0; i < names.size(); i++)
                System.out.println(names.get(i).getText() + " : " + prices.get(i).getText());
            System.out.println("6.3 count = " + names.size());

            // 6.4
            driver.findElement(By.xpath(
                "//div[text()='Sauce Labs Bike Light']/ancestor::div[@class='inventory_item']//button")).click();
            String badge = driver.findElement(By.className("shopping_cart_badge")).getText();
            System.out.println("6.4 " + (badge.equals("1") ? "PASS" : "FAIL"));

            // 6.6
            new Select(driver.findElement(By.className("product_sort_container"))).selectByValue("lohi");
            List<Double> actual = new ArrayList<>();
            for (WebElement p : driver.findElements(By.className("inventory_item_price")))
                actual.add(Double.parseDouble(p.getText().replace("$", "")));
            List<Double> sorted = new ArrayList<>(actual);
            Collections.sort(sorted);
            System.out.println("6.6 " + (actual.equals(sorted) ? "PASS" : "FAIL") + " " + actual);
        } finally {
            driver.quit();
        }
    }
}
```
:::

:::solution 6.5 Locators
| Element | CSS | XPath |
|---|---|---|
| Username | `#user-name` or `[data-test='username']` | `//input[@id='user-name']` |
| Login button | `#login-button` | `//input[@value='Login']` |
| 3rd product name | `.inventory_item:nth-child(3) .inventory_item_name` | `(//div[@class='inventory_item_name '])[3]` or `(//div[contains(@class,'inventory_item_name')])[3]` |
| All Add buttons | `button[id^='add-to-cart']` | `//button[starts-with(@id,'add-to-cart')]` |

Note: some class values contain a trailing space; `contains(@class, ...)` is safer than `@class='...'` in XPath.
:::

## Week 7: Waits, dropdowns, alerts, frames, windows and actions

**Goal:** handle every special web element and make tests stable with proper waits.

### Lesson 7.1: Why waits matter

Web pages load parts at different times (AJAX). If your code clicks before the button appears, you get `NoSuchElementException` or `ElementNotInteractableException`. This is the number-one cause of **flaky** tests.

**Never use `Thread.sleep(5000)`** for waiting: it always waits the full time (slow) and still fails if the app takes 6 seconds.

### Lesson 7.2: Implicit, explicit and fluent waits

```java
import java.time.Duration;
import org.openqa.selenium.support.ui.*;

// 1. Implicit wait: global, applies to every findElement
driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));

// 2. Explicit wait: wait for a specific condition (BEST PRACTICE)
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
WebElement btn = wait.until(ExpectedConditions.elementToBeClickable(By.id("submit")));
wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("finish")));
wait.until(ExpectedConditions.invisibilityOfElementLocated(By.id("loading")));
wait.until(ExpectedConditions.textToBePresentInElementLocated(By.id("msg"), "Done"));
wait.until(ExpectedConditions.urlContains("dashboard"));
wait.until(ExpectedConditions.titleIs("Home"));
wait.until(ExpectedConditions.alertIsPresent());
wait.until(ExpectedConditions.numberOfWindowsToBe(2));
wait.until(ExpectedConditions.frameToBeAvailableAndSwitchToIt("frameName"));

// 3. Fluent wait: explicit wait with custom polling and ignored exceptions
Wait<WebDriver> fluent = new FluentWait<>(driver)
        .withTimeout(Duration.ofSeconds(20))
        .pollingEvery(Duration.ofMillis(500))
        .ignoring(NoSuchElementException.class);
WebElement el = fluent.until(d -> d.findElement(By.id("finish")));

// page load timeout
driver.manage().timeouts().pageLoadTimeout(Duration.ofSeconds(30));
```

| Wait | Scope | Waits for | Use |
|---|---|---|---|
| Implicit | All findElement calls | Element present in DOM | Simple scripts; do **not** mix with explicit (can cause unpredictable wait times) |
| Explicit | One condition | Visible, clickable, text, URL, alert… | Recommended in frameworks |
| Fluent | One condition | Same, custom polling/ignore | Slow, unstable elements |

### Lesson 7.3: Dropdowns

For `<select>` elements use the `Select` class:

```java
Select dd = new Select(driver.findElement(By.id("dropdown")));
dd.selectByVisibleText("Option 2");
dd.selectByValue("1");
dd.selectByIndex(1);
String chosen = dd.getFirstSelectedOption().getText();
List<WebElement> all = dd.getOptions();
boolean multi = dd.isMultiple();      // multi-select: deselectAll(), deselectByValue()
```

For custom dropdowns made of `div`/`li` (Bootstrap, React), click to open and then click the option with XPath:

```java
driver.findElement(By.cssSelector(".city-dropdown")).click();
driver.findElement(By.xpath("//li[normalize-space()='Ahmedabad']")).click();
```

### Lesson 7.4: Checkboxes and radio buttons

```java
List<WebElement> boxes = driver.findElements(By.cssSelector("#checkboxes input"));
for (WebElement b : boxes) {
    if (!b.isSelected()) b.click();     // select all unchecked
}
```

### Lesson 7.5: JavaScript alerts

```java
driver.findElement(By.xpath("//button[text()='Click for JS Confirm']")).click();
Alert alert = driver.switchTo().alert();
System.out.println(alert.getText());
alert.accept();            // OK
// alert.dismiss();        // Cancel
// alert.sendKeys("Hi");   // only for prompt()
```

Browser **authentication pop-ups** (basic auth) can be passed in the URL: `https://admin:admin@the-internet.herokuapp.com/basic_auth` (these are the site's public practice credentials).

### Lesson 7.6: Frames (iframes)

An iframe is a page inside a page. Selenium cannot see elements inside it until you switch.

```java
driver.switchTo().frame("frameName");          // by name or id
driver.switchTo().frame(0);                    // by index
driver.switchTo().frame(driver.findElement(By.cssSelector("iframe#editor")));  // by element
// ... work inside the frame ...
driver.switchTo().parentFrame();               // one level up
driver.switchTo().defaultContent();            // back to main page
```

### Lesson 7.7: Multiple windows and tabs

```java
String parent = driver.getWindowHandle();
driver.findElement(By.linkText("Click Here")).click();   // opens new window

for (String handle : driver.getWindowHandles()) {
    if (!handle.equals(parent)) {
        driver.switchTo().window(handle);
        break;
    }
}
System.out.println(driver.getTitle());   // New Window
driver.close();                          // close child
driver.switchTo().window(parent);        // back to parent

// Selenium 4: open a new tab yourself
driver.switchTo().newWindow(WindowType.TAB);
driver.get("https://www.saucedemo.com");
```

### Lesson 7.8: Actions class (mouse and keyboard)

```java
Actions act = new Actions(driver);
act.moveToElement(menu).perform();                 // hover
act.contextClick(element).perform();               // right-click
act.doubleClick(element).perform();
act.dragAndDrop(source, target).perform();
act.clickAndHold(source).moveToElement(target).release().perform();
act.keyDown(Keys.CONTROL).sendKeys("a").keyUp(Keys.CONTROL).perform();  // Ctrl+A
act.scrollToElement(footer).perform();             // Selenium 4
```

### Lesson 7.9: JavaScriptExecutor

When normal Selenium can't do something (element hidden behind another, scrolling, reading values):

```java
JavascriptExecutor js = (JavascriptExecutor) driver;
js.executeScript("window.scrollBy(0, 600)");
js.executeScript("window.scrollTo(0, document.body.scrollHeight)");
js.executeScript("arguments[0].scrollIntoView(true);", element);
js.executeScript("arguments[0].click();", element);                // force click
js.executeScript("arguments[0].value='2025-01-15';", dateInput);    // set value
String title = (String) js.executeScript("return document.title;");
js.executeScript("arguments[0].style.border='3px solid red'", element);  // highlight
```

:::warn Do not overuse JS click
A JS click works even when a real user could not click (element hidden or covered). It can hide real bugs. Use it only when you understand why the normal click fails.
:::

### Lesson 7.10: Screenshots and file upload

```java
// full-page screenshot
File src = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
Files.copy(src.toPath(), Path.of("screenshots/home.png"), StandardCopyOption.REPLACE_EXISTING);

// element screenshot (Selenium 4)
File logo = driver.findElement(By.className("app_logo")).getScreenshotAs(OutputType.FILE);

// file upload: sendKeys the full path to <input type="file">
driver.findElement(By.id("file-upload")).sendKeys("C:\\data\\resume.pdf");
driver.findElement(By.id("file-submit")).click();
```

(Imports: `java.io.File`, `java.nio.file.*`, `org.openqa.selenium.*`.) Create the `screenshots` folder first, or call `Files.createDirectories(Path.of("screenshots"))`.

### Week 7 tasks (all on https://the-internet.herokuapp.com)

:::task 7.1 Dynamic loading
On /dynamic_loading/1 click Start and wait for "Hello World!" to appear (explicit wait).
:::

:::task 7.2 Dropdown
On /dropdown select "Option 2" and verify it is selected.
:::

:::task 7.3 Checkboxes
On /checkboxes make both boxes checked and verify.
:::

:::task 7.4 Alerts
On /javascript_alerts handle all three alerts. For the prompt, type "Ravi" and verify the result text "You entered: Ravi".
:::

:::task 7.5 Frames
On /nested_frames print the text of the MIDDLE frame (it is inside frame-top).
:::

:::task 7.6 Windows
On /windows open the new window, verify its heading "New Window", close it and return.
:::

:::task 7.7 Hover
On /hovers hover over the first image and verify "name: user1" is shown.
:::

:::task 7.8 Right-click
On /context_menu right-click the box and accept the alert.
:::

:::task 7.9 Upload
On /upload upload any small file and verify "File Uploaded!".
:::

:::task 7.10 Dynamic controls
On /dynamic_controls click Remove, wait until the checkbox disappears and "It's gone!" appears; then click Enable and wait until the text box is enabled.
:::

### Week 7 solutions

:::solution 7.1 to 7.10
```java
package basics;

import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.interactions.Actions;
import org.openqa.selenium.support.ui.*;
import java.io.File;
import java.nio.file.*;
import java.time.Duration;

public class Week7 {
    static final String BASE = "https://the-internet.herokuapp.com";

    public static void main(String[] args) throws Exception {
        WebDriver driver = new ChromeDriver();
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(15));
        try {
            // 7.1
            driver.get(BASE + "/dynamic_loading/1");
            driver.findElement(By.cssSelector("#start button")).click();
            String hello = wait.until(ExpectedConditions.visibilityOfElementLocated(By.cssSelector("#finish h4"))).getText();
            System.out.println("7.1 " + hello);

            // 7.2
            driver.get(BASE + "/dropdown");
            Select dd = new Select(driver.findElement(By.id("dropdown")));
            dd.selectByVisibleText("Option 2");
            System.out.println("7.2 " + dd.getFirstSelectedOption().getText());

            // 7.3
            driver.get(BASE + "/checkboxes");
            for (WebElement b : driver.findElements(By.cssSelector("#checkboxes input")))
                if (!b.isSelected()) b.click();
            boolean all = driver.findElements(By.cssSelector("#checkboxes input")).stream().allMatch(WebElement::isSelected);
            System.out.println("7.3 all checked: " + all);

            // 7.4
            driver.get(BASE + "/javascript_alerts");
            driver.findElement(By.xpath("//button[text()='Click for JS Alert']")).click();
            driver.switchTo().alert().accept();
            driver.findElement(By.xpath("//button[text()='Click for JS Confirm']")).click();
            driver.switchTo().alert().dismiss();
            driver.findElement(By.xpath("//button[text()='Click for JS Prompt']")).click();
            Alert prompt = driver.switchTo().alert();
            prompt.sendKeys("Ravi");
            prompt.accept();
            System.out.println("7.4 " + driver.findElement(By.id("result")).getText());

            // 7.5
            driver.get(BASE + "/nested_frames");
            driver.switchTo().frame("frame-top").switchTo().frame("frame-middle");
            System.out.println("7.5 " + driver.findElement(By.id("content")).getText());
            driver.switchTo().defaultContent();

            // 7.6
            driver.get(BASE + "/windows");
            String parent = driver.getWindowHandle();
            driver.findElement(By.linkText("Click Here")).click();
            wait.until(ExpectedConditions.numberOfWindowsToBe(2));
            for (String h : driver.getWindowHandles())
                if (!h.equals(parent)) driver.switchTo().window(h);
            System.out.println("7.6 " + driver.findElement(By.tagName("h3")).getText());
            driver.close();
            driver.switchTo().window(parent);

            // 7.7
            driver.get(BASE + "/hovers");
            Actions act = new Actions(driver);
            act.moveToElement(driver.findElements(By.className("figure")).get(0)).perform();
            System.out.println("7.7 " + driver.findElement(By.cssSelector(".figure h5")).getText());

            // 7.8
            driver.get(BASE + "/context_menu");
            act.contextClick(driver.findElement(By.id("hot-spot"))).perform();
            System.out.println("7.8 " + driver.switchTo().alert().getText());
            driver.switchTo().alert().accept();

            // 7.9
            Path tmp = Files.writeString(Files.createTempFile("upload", ".txt"), "hello");
            driver.get(BASE + "/upload");
            driver.findElement(By.id("file-upload")).sendKeys(tmp.toAbsolutePath().toString());
            driver.findElement(By.id("file-submit")).click();
            System.out.println("7.9 " + driver.findElement(By.tagName("h3")).getText());

            // 7.10
            driver.get(BASE + "/dynamic_controls");
            driver.findElement(By.xpath("//button[text()='Remove']")).click();
            wait.until(ExpectedConditions.invisibilityOfElementLocated(By.id("checkbox")));
            System.out.println("7.10 " + driver.findElement(By.id("message")).getText());
            driver.findElement(By.xpath("//button[text()='Enable']")).click();
            wait.until(ExpectedConditions.elementToBeClickable(By.cssSelector("#input-example input")));
            System.out.println("7.10 textbox enabled");
        } finally {
            driver.quit();
        }
    }
}
```
:::

## Week 8: Web tables, Selenium exceptions and the practice project

**Goal:** read tables, understand every common Selenium exception and automate 15 practice pages.

### Lesson 8.1: Web tables

```java
// static table on /tables
List<WebElement> rows = driver.findElements(By.cssSelector("#table1 tbody tr"));
for (WebElement row : rows) {
    List<WebElement> cells = row.findElements(By.tagName("td"));
    System.out.println(cells.get(0).getText() + " | " + cells.get(3).getText());
}

// a cell by row and column number
String due = driver.findElement(By.xpath("//table[@id='table1']/tbody/tr[2]/td[4]")).getText();

// find the row of a person and read another column of that row
String email = driver.findElement(By.xpath(
    "//table[@id='table1']//td[text()='Conway']/following-sibling::td[2]")).getText();
```

**Pagination tables:** loop: read the rows on the page, then click "Next" until it is disabled.

```java
while (true) {
    for (WebElement r : driver.findElements(By.cssSelector("table tbody tr"))) {
        System.out.println(r.getText());
    }
    WebElement next = driver.findElement(By.id("next"));
    if (next.getAttribute("class").contains("disabled")) break;
    next.click();
}
```

### Lesson 8.2: Selenium exceptions and fixes

| Exception | Why it happens | Fix |
|---|---|---|
| NoSuchElementException | Wrong locator, element not loaded yet, element inside iframe | Check locator in DevTools, add explicit wait, switch to frame |
| TimeoutException | Wait condition not met in time | Increase time only if app is genuinely slow; check condition and locator |
| StaleElementReferenceException | Page refreshed/re-rendered after you found the element | Find the element again right before using it; `ExpectedConditions.refreshed(...)` |
| ElementClickInterceptedException | Another element (popup, loader, sticky header) covers it | Wait for overlay to disappear, scroll into view, close popup |
| ElementNotInteractableException | Element hidden or disabled | Wait for visibility/clickability; check you have the right element |
| NoSuchFrameException / NoSuchWindowException | Wrong frame/window name or it closed | Wait for frame/window, print handles |
| NoAlertPresentException | Alert not yet open | `wait.until(alertIsPresent())` |
| InvalidSelectorException | Bad XPath/CSS syntax | Test in DevTools Ctrl+F |
| SessionNotCreatedException | Browser/driver version problem | Update Selenium; Selenium Manager will fetch the right driver |
| WebDriverException | General driver problem, browser crashed | Check logs, driver and browser versions |

### Lesson 8.3: Writing reusable helper methods

Before a full framework, put repeated code into a helper class. This is the first step towards the framework in Month 3.

```java
package utils;

import org.openqa.selenium.*;
import org.openqa.selenium.support.ui.*;
import java.time.Duration;

public class ElementUtil {
    private final WebDriver driver;
    private final WebDriverWait wait;

    public ElementUtil(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    public WebElement waitVisible(By by) {
        return wait.until(ExpectedConditions.visibilityOfElementLocated(by));
    }

    public void click(By by) {
        wait.until(ExpectedConditions.elementToBeClickable(by)).click();
    }

    public void type(By by, String text) {
        WebElement el = waitVisible(by);
        el.clear();
        el.sendKeys(text);
    }

    public String getText(By by) {
        return waitVisible(by).getText().trim();
    }

    public boolean isPresent(By by) {
        return !driver.findElements(by).isEmpty();
    }

    public void clickWithRetry(By by) {          // handles stale elements
        for (int i = 0; i < 3; i++) {
            try { click(by); return; }
            catch (StaleElementReferenceException e) { /* try again */ }
        }
        throw new RuntimeException("Element stayed stale: " + by);
    }
}
```

### Week 8 project: automate 15 practice pages

Create a GitHub repository `selenium-practice`. Write one class per page on https://the-internet.herokuapp.com using `ElementUtil`:

| # | Page | Check |
|---|---|---|
| 1 | /login | Valid login (tomsmith / SuperSecretPassword!) shows "You logged into a secure area!"; logout works |
| 2 | /login | Invalid login shows "Your username is invalid!" |
| 3 | /add_remove_elements/ | Add 5 elements, delete 2, verify 3 remain |
| 4 | /checkboxes | Toggle both |
| 5 | /dropdown | Select each option in a loop |
| 6 | /dynamic_loading/2 | Wait for Hello World |
| 7 | /dynamic_controls | Remove/add checkbox, enable/disable input |
| 8 | /javascript_alerts | All three alerts |
| 9 | /nested_frames | Read all 4 frame texts |
| 10 | /windows | Switch windows |
| 11 | /hovers | Hover all 3 users, print names |
| 12 | /drag_and_drop | Drag A to B and verify the headers swap (if Actions fails here, that's a known HTML5 limitation; note it and try the JS approach) |
| 13 | /tables | Print the person with the highest "Due" amount |
| 14 | /key_presses | Press ENTER, TAB, A and verify "You entered: ..." |
| 15 | /upload | Upload a file |

:::solution Example: page 13, highest due
```java
driver.get("https://the-internet.herokuapp.com/tables");
List<WebElement> rows = driver.findElements(By.cssSelector("#table1 tbody tr"));
String top = ""; double max = -1;
for (WebElement r : rows) {
    List<WebElement> td = r.findElements(By.tagName("td"));
    double due = Double.parseDouble(td.get(3).getText().replace("$", ""));
    if (due > max) { max = due; top = td.get(1).getText() + " " + td.get(0).getText(); }
}
System.out.println("Highest due: " + top + " $" + max);
```
:::

:::solution Example: pages 3 and 14
```java
driver.get("https://the-internet.herokuapp.com/add_remove_elements/");
for (int i = 0; i < 5; i++) driver.findElement(By.xpath("//button[text()='Add Element']")).click();
for (int i = 0; i < 2; i++) driver.findElement(By.className("added-manually")).click();
System.out.println("Remaining: " + driver.findElements(By.className("added-manually")).size()); // 3

driver.get("https://the-internet.herokuapp.com/key_presses");
WebElement target = driver.findElement(By.id("target"));
for (Keys k : new Keys[]{Keys.ENTER, Keys.TAB}) {
    target.sendKeys(k);
    System.out.println(driver.findElement(By.id("result")).getText());
}
target.sendKeys("a");
System.out.println(driver.findElement(By.id("result")).getText());   // You entered: A
```
:::

### Month 2 interview check

1. What is Selenium WebDriver and how does it talk to the browser? (W3C protocol via browser driver.)
2. Difference between `close()` and `quit()`.
3. `findElement` vs `findElements`.
4. Types of locators; which do you prefer and why?
5. Absolute vs relative XPath; write an XPath using text, contains, following-sibling, ancestor.
6. CSS vs XPath.
7. Implicit vs explicit vs fluent wait; why not `Thread.sleep`?
8. How do you handle dropdowns without a `<select>` tag?
9. How do you handle alerts, frames, windows?
10. How to perform mouse hover, drag and drop, right-click?
11. When do you use JavaScriptExecutor?
12. How do you take a screenshot of the full page and of one element?
13. How to upload a file? (sendKeys path; for OS dialogs, Robot class or AutoIt, but avoid them.)
14. Explain StaleElementReferenceException and how you fixed it.
15. How do you handle dynamic elements whose id changes?
16. `getText()` vs `getAttribute("value")`.
17. How do you verify an element is not present? (`findElements(...).isEmpty()` or `invisibilityOfElementLocated`.)
18. What is headless mode and why is it used in CI?
19. What's new in Selenium 4? (W3C standard, relative locators, `newWindow`, element screenshot, Chrome DevTools Protocol access, Selenium Manager, improved Grid.)
20. Can Selenium automate CAPTCHA, OTP from SMS, or desktop apps? (No. Ask developers for a test bypass or test OTP in lower environments; desktop needs other tools.)
