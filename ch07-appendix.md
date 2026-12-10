# Appendix: Cheat Sheets and Tracker

## A. 26-week tracker

Tick each week when the tasks are done and the code is on GitHub.

| Week | Topic | Main output | Done |
|---|---|---|---|
| 0 | Setup | JDK, IntelliJ, Maven, Git, GitHub account | |
| 1 | Java basics, conditions, loops | 10 programs | |
| 2 | Methods, arrays, Strings | 10 programs | |
| 3 | OOP | Bank, Shapes, mini WebDriver model | |
| 4 | Collections, exceptions, files, streams, Git | ConfigReader, TestTrackerApp capstone, 25 interview programs | |
| 5 | Maven + first Selenium | Browser commands, createDriver() | |
| 6 | Locators | SauceDemo login, products, sort | |
| 7 | Waits, dropdowns, alerts, frames, windows, Actions | 10 the-internet tasks | |
| 8 | Tables, exceptions, helpers | 15-page practice project | |
| 9 | TestNG | Login tests with DataProvider, suites | |
| 10 | POM + DriverFactory | Page classes, BaseTest | |
| 11 | Excel, listeners, reports, logs, retry | Utilities | |
| 12 | Project 1 | SauceDemo framework on GitHub | |
| 13 | HTTP + Postman | Restful Booker collection | |
| 14 | Rest Assured | jsonplaceholder tests | |
| 15 | Project 2 | Booker API framework on GitHub | |
| 16 | SQL + JDBC | Query set, DbUtil | |
| 17 | Git team workflow | PRs, conflict resolved | |
| 18 | GitHub Actions + Jenkins | Green CI badges, Jenkins pipeline | |
| 19 | Docker + Grid | Cross-browser run on Grid | |
| 20 | TypeScript | 10 programs in TS | |
| 21 | Playwright | Playwright suite with CI | |
| 22 | Cucumber BDD | Feature files + steps | |
| 23 | AI for testers | Prompt library, reviewed AI code, chatbot test set | |
| 24 | JMeter, Appium, a11y, security, process | Notes + small demos | |
| 25 | Resume and profiles | Resume, Naukri, LinkedIn, GitHub READMEs | |
| 26 | Interview prep | Mock interviews, applications | |

## B. Selenium Java cheat sheet

```java
WebDriver driver = new ChromeDriver(options);
driver.get(url);  driver.getTitle();  driver.getCurrentUrl();  driver.quit();
driver.navigate().back();  .forward();  .refresh();
driver.manage().window().maximize();

WebElement e = driver.findElement(By.id("x"));
List<WebElement> list = driver.findElements(By.cssSelector(".item"));
e.click(); e.clear(); e.sendKeys("text", Keys.ENTER);
e.getText(); e.getAttribute("value"); e.isDisplayed(); e.isEnabled(); e.isSelected();

WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
wait.until(ExpectedConditions.elementToBeClickable(by));
wait.until(ExpectedConditions.visibilityOfElementLocated(by));
wait.until(ExpectedConditions.invisibilityOfElementLocated(by));

new Select(el).selectByVisibleText("Option");
driver.switchTo().alert().accept();
driver.switchTo().frame("name");  driver.switchTo().defaultContent();
driver.switchTo().window(handle); driver.getWindowHandles();
driver.switchTo().newWindow(WindowType.TAB);
new Actions(driver).moveToElement(el).click().perform();
((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView(true);", el);
((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
```

## C. XPath and CSS cheat sheet

| Need | XPath | CSS |
|---|---|---|
| By id | `//*[@id='x']` | `#x` |
| By class (contains) | `//div[contains(@class,'card')]` | `div.card` |
| By attribute | `//input[@name='q']` | `input[name='q']` |
| Starts with | `//input[starts-with(@id,'user')]` | `input[id^='user']` |
| Ends with | not in XPath 1.0 | `input[id$='name']` |
| Contains | `//a[contains(@href,'login')]` | `a[href*='login']` |
| Exact text | `//button[text()='Save']` | not possible |
| Text contains | `//p[contains(text(),'success')]` | not possible |
| Normalised text | `//button[normalize-space()='Save']` | not possible |
| Child | `//ul/li` | `ul > li` |
| Descendant | `//form//input` | `form input` |
| nth item | `(//li)[3]` | `li:nth-child(3)` |
| Last item | `(//li)[last()]` | `li:last-child` |
| Parent | `//input[@id='x']/..` | not possible |
| Ancestor | `//span[text()='Ravi']/ancestor::tr` | not possible |
| Following sibling | `//label[text()='Email']/following-sibling::input` | `label + input` (next only) |
| AND / OR | `//input[@type='text' and @name='q']` | `input[type='text'][name='q']` |

## D. TestNG cheat sheet

```java
@BeforeSuite @BeforeTest @BeforeClass @BeforeMethod
@Test(priority=1, groups={"smoke"}, dependsOnMethods="x", enabled=true,
      dataProvider="d", retryAnalyzer=RetryAnalyzer.class, timeOut=30000, description="...")
@AfterMethod @AfterClass @AfterTest @AfterSuite
@DataProvider(name="d", parallel=true) public Object[][] d() {...}
@Parameters("browser") + @Optional("chrome")
@Listeners(TestListener.class)
Assert.assertEquals(actual, expected, "msg");  new SoftAssert() ... assertAll();
throw new SkipException("reason");
```

testng.xml: `<suite parallel="methods" thread-count="3">`, `<listeners>`, `<parameter>`, `<test>`, `<groups><run><include name="smoke"/></run></groups>`, `<classes><class name="..."><methods><include name="..."/></methods></class></classes>`.

## E. Rest Assured cheat sheet

```java
given()
  .baseUri(url).basePath("/api")
  .contentType(ContentType.JSON).accept(ContentType.JSON)
  .header("Authorization", "Bearer " + token).cookie("token", t)
  .auth().basic(u, p)
  .pathParam("id", 5).queryParam("page", 2)
  .body(pojoOrMapOrString)
  .log().all()
.when()
  .get("/users/{id}")      // post put patch delete
.then()
  .log().ifValidationFails()
  .statusCode(200)
  .body("data.id", equalTo(5))
  .body("data.items", hasSize(3))
  .body("data.items.name", hasItem("Pen"))
  .header("Content-Type", containsString("json"))
  .time(lessThan(2000L))
  .body(matchesJsonSchemaInClasspath("schemas/x.json"))
  .extract().response();   // .path("id") / .as(Pojo.class) / .jsonPath()
```

## F. Playwright cheat sheet

```typescript
await page.goto('/path');
page.getByRole('button', { name: 'Save' })      page.getByLabel('Email')
page.getByPlaceholder('Search')                 page.getByText('Welcome')
page.getByTestId('submit')                      page.locator('css=.item').filter({ hasText: 'Pen' })
await loc.click(); await loc.fill('x'); await loc.press('Enter');
await loc.check(); await loc.selectOption('value'); await loc.hover();
await loc.setInputFiles('file.pdf');
await expect(loc).toBeVisible(); toHaveText(); toContainText(); toHaveCount(n); toHaveValue();
await expect(page).toHaveURL(/x/); toHaveTitle('x');
page.frameLocator('#frame').getByRole('button')
const [popup] = await Promise.all([page.waitForEvent('popup'), link.click()]);
page.on('dialog', d => d.accept());
await page.route('**/api/**', r => r.fulfill({ json: {} }));
const res = await request.get(url); expect(res.status()).toBe(200); await res.json();
```

Commands: `npx playwright test`, `--headed`, `--ui`, `--debug`, `--project=firefox`, `-g "name"`, `show-report`, `codegen <url>`, `show-trace trace.zip`.

## G. Git and Maven commands

| Git | Maven |
|---|---|
| `git clone <url>` | `mvn clean` |
| `git status` / `git diff` | `mvn compile` |
| `git add .` | `mvn test` |
| `git commit -m "msg"` | `mvn clean test -Dbrowser=firefox` |
| `git push` / `git pull` | `mvn clean test -DsuiteXml=smoke.xml` |
| `git checkout -b feature/x` | `mvn test -Dtest=LoginTest` |
| `git merge main` / `git rebase main` | `mvn test -Dtest=LoginTest#validLogin` |
| `git stash` / `git stash pop` | `mvn dependency:tree` |
| `git log --oneline` | `mvn -B` (batch mode for CI) |
| `git revert <id>` | `mvn install -DskipTests` |

## H. SQL cheat sheet

```sql
SELECT col, COUNT(*) FROM t
JOIN t2 ON t.id = t2.t_id
WHERE cond
GROUP BY col
HAVING COUNT(*) > 1
ORDER BY col DESC
LIMIT 10;

-- 2nd highest
SELECT MAX(salary) FROM emp WHERE salary < (SELECT MAX(salary) FROM emp);
-- Nth highest
SELECT DISTINCT salary FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) r FROM emp) x WHERE r = 3;
-- duplicates
SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;
-- rows with no match
SELECT a.* FROM a LEFT JOIN b ON a.id = b.a_id WHERE b.a_id IS NULL;
```

## I. Free practice sites and documentation

| Purpose | Site |
|---|---|
| UI practice | the-internet.herokuapp.com, saucedemo.com, automationexercise.com, demoqa.com, practicesoftwaretesting.com |
| API practice | jsonplaceholder.typicode.com, restful-booker.herokuapp.com, petstore.swagger.io |
| SQL practice | sqliteonline.com, db-fiddle.com, LeetCode database problems, HackerRank SQL |
| Java practice | HackerRank Java, LeetCode easy problems |
| Official docs | selenium.dev, testng.org, rest-assured.io, playwright.dev, cucumber.io, jenkins.io, docs.github.com/actions |

Practice sites are run by others and sometimes change their pages or go down. If a locator in this book stops working, inspect the page and update it: that's exactly the skill you're practising.

## J. Glossary

| Term | Meaning |
|---|---|
| Assertion | Check of expected vs actual |
| BDD | Behaviour-driven development, Gherkin scenarios |
| CI/CD | Automatic build, test and deploy on each change |
| DOM | The page's HTML tree in the browser |
| Explicit wait | Wait for a specific condition |
| Fixture | Setup provided to tests (Playwright/pytest) |
| Flaky test | Passes and fails without code change |
| Framework | Structure + rules + utilities for tests |
| Grid | Distributed browsers for parallel runs |
| Headless | Browser without visible window |
| Idempotent | Same result if repeated |
| JSON | Text format for data in APIs |
| Listener | Code that reacts to test events |
| Locator | Way to find an element |
| MCP | Model Context Protocol: lets AI assistants use tools like a browser |
| Mock | Fake response used instead of a real service |
| POJO | Plain Java object, used for API bodies |
| POM | Page Object Model |
| Regression | Re-testing old features after changes |
| SDET | Developer-level tester who builds test tooling |
| Smoke | Small critical check that the build works |
| ThreadLocal | One copy of a variable per thread |
| Trace | Playwright recording of a test run |
