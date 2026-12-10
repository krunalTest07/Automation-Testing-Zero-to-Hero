# Month 5: Git, CI/CD, Docker and Playwright

Tests are useful only when they run often. This month you make your tests run **automatically** on every code change and every night, run them on many browsers with Docker and Selenium Grid, and learn **Playwright**, the modern tool many product companies and startups now choose.

## Week 17: Git and GitHub like a team member

**Goal:** work with branches, pull requests and merge conflicts the way automation teams do.

### Lesson 17.1: How Git stores work

- **Working directory**: files you edit.
- **Staging area**: changes you chose for the next commit (`git add`).
- **Local repository**: your commits (`git commit`).
- **Remote repository**: GitHub/GitLab/Bitbucket (`git push`, `git pull`).

### Lesson 17.2: Branch workflow

```bash
git checkout main
git pull                                   # get latest
git checkout -b feature/checkout-tests     # new branch for your work
# ... write tests ...
git add src/test/java/tests/CheckoutTest.java
git commit -m "Add checkout tests for coupon and UPI"
git push -u origin feature/checkout-tests
```

On GitHub, open a **Pull Request (PR)** from your branch into `main`. A teammate reviews it, CI runs the tests, then it is merged. Never push directly to `main` in a team.

### Lesson 17.3: Commands you need

| Command | Use |
|---|---|
| `git status` | See changed files |
| `git diff` | See exact changes |
| `git log --oneline --graph` | History |
| `git branch` / `git branch -d name` | List / delete branches |
| `git switch name` | Change branch (newer than checkout) |
| `git merge main` | Bring main's changes into your branch |
| `git rebase main` | Replay your commits on top of main (cleaner history) |
| `git stash` / `git stash pop` | Put unfinished work aside and get it back |
| `git restore file` | Discard changes in a file |
| `git reset --soft HEAD~1` | Undo last commit, keep changes |
| `git revert <commit>` | Create a new commit that undoes an old one (safe on shared branches) |
| `git cherry-pick <commit>` | Copy one commit to the current branch |
| `git fetch` | Download remote changes without merging |
| `git clone url` | Copy a repository |

**git pull = git fetch + git merge.**

### Lesson 17.4: Merge conflicts

When two people change the same lines, Git marks the file:

```text
<<<<<<< HEAD
private final By loginBtn = By.id("login-button");
=======
private final By loginBtn = By.cssSelector("[data-test='login-button']");
>>>>>>> feature/new-locators
```

Edit the file to keep the right version (delete the markers), then `git add` and `git commit`. IntelliJ has a visual merge tool: Git → Resolve Conflicts.

### Week 17 tasks

:::task 17.1
In your framework repo, create a branch, add a test, push, and open a PR. Merge it yourself.
:::

:::task 17.2
Create a conflict on purpose: change the same line on two branches, merge, and resolve it.
:::

:::task 17.3
Practise `stash`, `revert` and `reset --soft` on a test repo.
:::

## Week 18: CI/CD with GitHub Actions and Jenkins

**Goal:** run your Selenium and API suites automatically on every push and every night, and publish reports.

### Lesson 18.1: What CI/CD means for a tester

- **Continuous Integration (CI):** every push builds the code and runs tests automatically.
- **Continuous Delivery/Deployment (CD):** after tests pass, the app is deployed to staging or production.
- Your automation suite is the **quality gate**: if tests fail, the build turns red and the release stops.

Typical setup: smoke tests on every PR (5–10 min), full regression every night, and a report emailed or posted to Slack/Teams.

### Lesson 18.2: GitHub Actions

Create `.github/workflows/ui-tests.yml` in the SauceDemo framework repo:

```yaml
name: UI Tests

on:
  push:
    branches: [ main ]
  pull_request:
  schedule:
    - cron: "30 20 * * *"        # 20:30 UTC = 2:00 AM IST every night
  workflow_dispatch:              # "Run workflow" button
    inputs:
      browser:
        description: "Browser"
        default: "chrome"

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - name: Get the code
        uses: actions/checkout@v4

      - name: Set up Java 21
        uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: "21"
          cache: maven

      - name: Run tests
        run: mvn -B clean test -Dheadless=true -Dbrowser=${{ github.event.inputs.browser || 'chrome' }}

      - name: Upload report
        if: always()               # upload even if tests failed
        uses: actions/upload-artifact@v4
        with:
          name: extent-report
          path: reports/
```

Push it; open the **Actions** tab on GitHub to watch it run. The report is under the run's **Artifacts**. Add a badge to your README:

```markdown
![UI Tests](https://github.com/<user>/saucedemo-framework/actions/workflows/ui-tests.yml/badge.svg)
```

Chrome is already installed on GitHub's Ubuntu runners, and Selenium Manager finds the matching driver.

**Secrets:** never put passwords in YAML. Add them in repo Settings → Secrets and variables → Actions, then use `${{ secrets.APP_PASSWORD }}` and pass with `-Dpassword=${{ secrets.APP_PASSWORD }}`.

### Lesson 18.3: Jenkins

Jenkins is the CI server you'll meet most in Indian service companies.

**Install Jenkins directly on your computer** (it needs Java 21 from Week 0). This way Jenkins can open the Chrome that is already on your laptop.

:::os
```windows
# 1. Download the "Generic Java package (.war)" (LTS) from jenkins.io/download into C:\tools\jenkins
mkdir C:\tools\jenkins -Force
Invoke-WebRequest "https://get.jenkins.io/war-stable/latest/jenkins.war" -OutFile "C:\tools\jenkins\jenkins.war"

# 2. Start Jenkins (keep this window open while you use Jenkins)
java -jar C:\tools\jenkins\jenkins.war --httpPort=8080

# 3. In a second PowerShell window, get the first-login password:
Get-Content "$env:USERPROFILE\.jenkins\secrets\initialAdminPassword"
```
```mac
brew install jenkins-lts
brew services start jenkins-lts        # runs in the background, starts at login

cat ~/.jenkins/secrets/initialAdminPassword
```
```ubuntu
sudo wget -O /etc/apt/keyrings/jenkins-keyring.asc https://pkg.jenkins.io/debian-stable/jenkins.io-2023.key
echo "deb [signed-by=/etc/apt/keyrings/jenkins-keyring.asc] https://pkg.jenkins.io/debian-stable binary/" | sudo tee /etc/apt/sources.list.d/jenkins.list > /dev/null
sudo apt update
sudo apt install -y jenkins
sudo systemctl enable --now jenkins

sudo cat /var/lib/jenkins/secrets/initialAdminPassword
```
:::

> Ubuntu: if `apt update` complains about the Jenkins key, Jenkins has published a new one. Copy the current two lines from jenkins.io/doc/book/installing/linux and run them instead of the first two above.

**First-time setup (same on every computer):**

1. Open http://localhost:8080 and paste the password you just printed.
2. Click **Install suggested plugins** and wait.
3. Create your admin user (write the password down), keep the URL `http://localhost:8080/`, click **Start using Jenkins**.
4. **Manage Jenkins → Plugins → Available plugins**: install **Maven Integration**, **HTML Publisher** and (optional) **TestNG Results**.
5. **Manage Jenkins → Tools**:
   - **JDK installations → Add JDK**: Name `JDK21`, untick "Install automatically", JAVA_HOME = your JDK folder (print it with `echo $env:JAVA_HOME` on Windows or `echo $JAVA_HOME` on Mac/Ubuntu).
   - **Maven installations → Add Maven**: Name `Maven3`, tick "Install automatically" (or give your MAVEN_HOME).
   - Click **Save**.

**Docker way (after Week 19):** one command on any computer, but the container has no Chrome, so run Selenium tests against Selenium Grid:

```bash
docker run -d --name jenkins -p 8080:8080 -p 50000:50000 -v jenkins_home:/var/jenkins_home jenkins/jenkins:lts
docker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword
```

For Selenium on Jenkins you need a browser on the Jenkins machine. On your laptop's Jenkins (installed directly, not in Docker), Chrome is already there. In Docker-based Jenkins, run tests against Selenium Grid (Week 19).

**Freestyle job (simple, good to know):** New Item → Freestyle → Source Code Management: Git URL → Build Steps: Invoke top-level Maven targets: `clean test -Dheadless=true` → Post-build: Publish HTML reports (directory `reports`, file `ExtentReport.html`) → Build Triggers: "Build periodically" `H 2 * * *` (nightly) or "GitHub hook trigger" (on push).

**Pipeline job (what teams use now):** put a `Jenkinsfile` in the repo:

```groovy
pipeline {
    agent any

    tools {
        jdk 'JDK21'
        maven 'Maven3'
    }

    parameters {
        choice(name: 'BROWSER', choices: ['chrome', 'firefox', 'edge'], description: 'Browser')
        choice(name: 'SUITE', choices: ['testng.xml', 'smoke.xml'], description: 'Suite file')
    }

    triggers {
        cron('H 2 * * *')               // nightly around 2 AM
    }

    stages {
        stage('Checkout') {
            steps { checkout scm }
        }
        stage('Run tests') {
            steps {
                sh "mvn -B clean test -Dbrowser=${params.BROWSER} -DsuiteXml=${params.SUITE} -Dheadless=true"
                // on Windows agents use: bat "mvn ..."
            }
        }
    }

    post {
        always {
            junit allowEmptyResults: true, testResults: 'target/surefire-reports/*.xml'
            publishHTML(target: [reportDir: 'reports', reportFiles: 'ExtentReport.html',
                                 reportName: 'Extent Report', keepAll: true,
                                 alwaysLinkToLastBuild: true, allowMissing: true])
            archiveArtifacts artifacts: 'reports/**', allowEmptyArchive: true
        }
        failure {
            echo 'Tests failed: notify the team (email/Slack plugin step goes here)'
        }
    }
}
```

New Item → Pipeline → Definition: "Pipeline script from SCM" → Git URL → Script Path `Jenkinsfile`. Click **Build with Parameters**.

:::note Extent report looks unstyled in Jenkins
Jenkins blocks CSS/JS in published HTML by default (Content Security Policy). For a local practice Jenkins you can relax it from *Manage Jenkins → Script Console*: `System.setProperty("hudson.model.DirectoryBrowserSupport.CSP", "")`. In a company, ask the Jenkins admin; don't change security settings yourself.
:::

**Cron syntax** (5 fields): `minute hour day-of-month month day-of-week`. `H 2 * * *` = daily 2 AM; `H 2 * * 1-5` = weekdays; `H/30 * * * *` = every 30 minutes. `H` spreads load across jobs.

### Week 18 tasks

:::task 18.1
Add the GitHub Actions workflow to both projects (UI and API). Get a green badge on both READMEs.
:::

:::task 18.2
Install Jenkins, create a pipeline job for the SauceDemo framework with parameters, publish the Extent report.
:::

:::task 18.3
Make a test fail on purpose and check: the build turns red, the report shows the screenshot, and the artifact is downloadable.
:::

## Week 19: Docker and Selenium Grid

**Goal:** run tests on multiple browsers in parallel using containers.

### Lesson 19.1: Docker in 10 minutes

**Install Docker first:**

:::os
```windows
# Docker Desktop needs WSL 2 (a small Linux inside Windows). Run once, then RESTART the computer:
wsl --install

winget install --id Docker.DockerDesktop -e
# Open "Docker Desktop" from the Start menu, accept the terms, wait for "Engine running".
```
```mac
brew install --cask docker-desktop     # older Homebrew: brew install --cask docker
# Open "Docker" from Applications, accept the terms, wait for the whale icon to stop moving.
```
```ubuntu
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER          # use docker without sudo
# Log out and log back in (or restart), then continue.
```
:::

**Check it (all computers):**

```bash
docker --version
docker compose version
docker run hello-world      # prints "Hello from Docker!"
```

- **Image**: a packaged app with everything it needs (like a template).
- **Container**: a running copy of an image.
- **Docker Hub**: public store of images (selenium/hub, selenium/node-chrome, jenkins/jenkins, mysql).
- **docker compose**: starts several containers together from one YAML file.

```bash
docker pull selenium/standalone-chrome
docker run -d -p 4444:4444 --shm-size=2g selenium/standalone-chrome
docker ps                     # running containers
docker logs <id>
docker stop <id>
docker compose up -d          # start everything in docker-compose.yml
docker compose down           # stop and remove
```


### Lesson 19.2: Selenium Grid architecture

- **Hub (Router + Distributor)**: receives test requests and sends each to a free node.
- **Node**: a machine/container with a browser that runs the test.
- Your test uses `RemoteWebDriver` pointing to the hub at `http://localhost:4444`.

`docker-compose.yml` for a grid with Chrome and Firefox:

```yaml
services:
  selenium-hub:
    image: selenium/hub:latest
    ports:
      - "4442:4442"
      - "4443:4443"
      - "4444:4444"

  chrome:
    image: selenium/node-chrome:latest
    shm_size: 2gb
    depends_on: [selenium-hub]
    environment:
      - SE_EVENT_BUS_HOST=selenium-hub
      - SE_EVENT_BUS_PUBLISH_PORT=4442
      - SE_EVENT_BUS_SUBSCRIBE_PORT=4443
      - SE_NODE_MAX_SESSIONS=2

  firefox:
    image: selenium/node-firefox:latest
    shm_size: 2gb
    depends_on: [selenium-hub]
    environment:
      - SE_EVENT_BUS_HOST=selenium-hub
      - SE_EVENT_BUS_PUBLISH_PORT=4442
      - SE_EVENT_BUS_SUBSCRIBE_PORT=4443
```

In real projects, replace `latest` with a fixed version tag from Docker Hub so every run uses the same browser version.

`docker compose up -d`, then open http://localhost:4444 to see the Grid UI with its nodes. Scale Chrome nodes: `docker compose up -d --scale chrome=3`.

### Lesson 19.3: RemoteWebDriver in your DriverFactory

Add a `remote` option:

```java
// in DriverFactory.initDriver, before creating local browsers
String gridUrl = System.getProperty("gridUrl");          // e.g. http://localhost:4444
if (gridUrl != null && !gridUrl.isBlank()) {
    MutableCapabilities caps = switch (browser.toLowerCase()) {
        case "firefox" -> new FirefoxOptions();
        case "edge" -> new EdgeOptions();
        default -> new ChromeOptions();
    };
    try {
        DRIVER.set(new RemoteWebDriver(URI.create(gridUrl).toURL(), caps));
    } catch (java.net.MalformedURLException e) {
        throw new IllegalArgumentException("Bad gridUrl " + gridUrl, e);
    }
    return;
}
```

(Imports: `org.openqa.selenium.MutableCapabilities`, `org.openqa.selenium.remote.RemoteWebDriver`, `org.openqa.selenium.edge.EdgeOptions`, `java.net.URI`.)

Run: `mvn clean test -DgridUrl=http://localhost:4444 -Dbrowser=firefox`.

### Lesson 19.4: Cross-browser in one run

testng.xml with one `<test>` per browser, each with a parameter:

```xml
<suite name="Cross Browser" parallel="tests" thread-count="2">
    <listeners><listener class-name="listeners.TestListener"/></listeners>
    <test name="Chrome">
        <parameter name="browser" value="chrome"/>
        <classes><class name="tests.LoginTest"/></classes>
    </test>
    <test name="Firefox">
        <parameter name="browser" value="firefox"/>
        <classes><class name="tests.LoginTest"/></classes>
    </test>
</suite>
```

Change `BaseTest.setUp` to accept it:

```java
@Parameters("browser")
@BeforeMethod(alwaysRun = true)
public void setUp(@Optional("") String browser) {
    String b = browser.isBlank() ? ConfigReader.get("browser") : browser;
    DriverFactory.initDriver(b, ConfigReader.getBool("headless"));
}
```

**Cloud grids** (BrowserStack, Sauce Labs, LambdaTest) work the same way: a remote URL with your account key plus capabilities for OS/browser/device. Companies use them for many browser and mobile combinations.

### Week 19 tasks

:::task 19.1
Start the grid with compose, run your suite on Chrome and Firefox in parallel, and watch sessions in the Grid UI.
:::

:::task 19.2
In GitHub Actions, start a `selenium/standalone-chrome` service container and run tests with `-DgridUrl=http://localhost:4444`.
:::

:::solution 19.2
```yaml
jobs:
  grid-test:
    runs-on: ubuntu-latest
    services:
      chrome:
        image: selenium/standalone-chrome:latest
        ports: [ "4444:4444" ]
        options: --shm-size=2g
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with: { distribution: temurin, java-version: "21", cache: maven }
      - name: Wait for grid
        run: |
          for i in $(seq 1 30); do
            curl -s http://localhost:4444/status | grep -q '"ready": *true' && break
            sleep 2
          done
      - run: mvn -B clean test -DgridUrl=http://localhost:4444 -Dbrowser=chrome
```
:::

## Week 20: JavaScript and TypeScript for testers

**Goal:** learn enough TypeScript to write Playwright tests. You already know programming from Java, so this is mostly new syntax.

### Lesson 20.1: Setup

You installed Node.js and VS Code in Week 0 (Step 6). Check them with `node --version` (22 or newer) and `code --version`. Missing? Install them now:

:::os
```windows
winget install --id OpenJS.NodeJS.LTS -e
winget install --id Microsoft.VisualStudioCode -e
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned   # lets npm/npx run in PowerShell
```
```mac
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
source ~/.zshrc && nvm install 22
brew install --cask visual-studio-code
```
```ubuntu
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
source ~/.bashrc && nvm install 22
sudo snap install code --classic
```
:::

Create a practice folder and open it in VS Code (same on every computer):

```bash
mkdir ts-practice
cd ts-practice
code .
```

In VS Code open the menu **Terminal → New Terminal** and run:

```bash
npm init -y
npm install -D typescript tsx
npx tsc --init
```

Run a file: `npx tsx hello.ts`.

### Lesson 20.2: Java vs TypeScript side by side

| Concept | Java | TypeScript |
|---|---|---|
| Variable | `String name = "Ravi";` | `let name: string = "Ravi";` |
| Constant | `final int MAX = 5;` | `const MAX = 5;` |
| Number types | int, double, long | `number` for all |
| Print | `System.out.println(x)` | `console.log(x)` |
| String join | `"Hi " + name` | `` `Hi ${name}` `` (template literal) |
| Array | `List<String> l = new ArrayList<>()` | `const l: string[] = []` |
| Map | `HashMap<String,Integer>` | `Record<string, number>` or `new Map()` |
| Method | `int add(int a, int b)` | `function add(a: number, b: number): number` |
| Lambda | `x -> x * 2` | `(x) => x * 2` |
| Class | `class Page { ... }` | `class Page { ... }` (similar) |
| Equality | `.equals()` for text | `===` (always use triple equals) |
| Null | `null` | `null` and `undefined` |

### Lesson 20.3: The essentials

```typescript
// variables and types
const site: string = "https://www.saucedemo.com";
let retries = 0;                         // type inferred as number
const isCI: boolean = !!process.env.CI;

// arrays and loops
const users: string[] = ["standard_user", "locked_out_user", "problem_user"];
for (const u of users) console.log(u);
users.forEach((u, i) => console.log(i, u));
const upper = users.map(u => u.toUpperCase());
const locked = users.filter(u => u.includes("locked"));
const prices = [29.99, 9.99, 15.99];
const total = prices.reduce((sum, p) => sum + p, 0);
console.log(total.toFixed(2));

// objects and interfaces
interface User {
  username: string;
  password: string;
  role?: string;                         // optional
}
const admin: User = { username: "standard_user", password: "secret_sauce" };
console.log(admin.username, admin.role ?? "no role");

// functions
function greet(name: string, times = 1): string {
  return `Hello ${name} `.repeat(times).trim();
}
const add = (a: number, b: number): number => a + b;

// classes
class Counter {
  private count = 0;
  constructor(private readonly name: string) {}
  increment(): this { this.count++; return this; }
  get value(): number { return this.count; }
}
console.log(new Counter("tests").increment().increment().value);   // 2
```

### Lesson 20.4: async / await: the most important idea for Playwright

Browser actions take time. In JavaScript they return a **Promise** (a future result). `await` pauses until it finishes. **Every Playwright action needs `await`.** Forgetting it is the number-one beginner bug: the test continues before the click happens.

```typescript
function wait(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function run() {
  console.log("start");
  await wait(1000);          // waits 1 second
  console.log("after 1s");
  const [a, b] = await Promise.all([wait(500), wait(500)]);   // run together
  console.log("done");
}
run();
```

Error handling uses `try { await ... } catch (e) { ... }` like Java.

### Lesson 20.5: Modules

```typescript
// utils.ts
export function formatPrice(n: number): string { return `$${n.toFixed(2)}`; }

// test.ts
import { formatPrice } from "./utils";
console.log(formatPrice(9.5));   // $9.50
```

### Week 20 tasks

:::task 20.1
Rewrite 10 of the Month 1 programs in TypeScript: reverse string, palindrome, character count (use `Record<string, number>`), largest in array, second largest, remove duplicates (`[...new Set(arr)]`), Fibonacci, prime, anagram, word count.
:::

:::task 20.2
Write an `async` function that "retries" a flaky function up to 3 times.
:::

:::solution 20.1 (selected) and 20.2
```typescript
const reverse = (s: string) => s.split("").reverse().join("");
const isPalindrome = (s: string) => s.toLowerCase() === reverse(s.toLowerCase());

function charCount(s: string): Record<string, number> {
  const out: Record<string, number> = {};
  for (const ch of s) out[ch] = (out[ch] ?? 0) + 1;
  return out;
}

const secondLargest = (a: number[]) => [...new Set(a)].sort((x, y) => y - x)[1];
const isAnagram = (a: string, b: string) =>
  a.split("").sort().join("") === b.split("").sort().join("");

console.log(reverse("automation"), isPalindrome("Level"), charCount("test"));
console.log(secondLargest([34, 7, 89, 12, 89, 56]), isAnagram("listen", "silent"));

async function retry<T>(fn: () => Promise<T>, times = 3): Promise<T> {
  let lastError: unknown;
  for (let i = 1; i <= times; i++) {
    try { return await fn(); }
    catch (e) { lastError = e; console.log(`attempt ${i} failed`); }
  }
  throw lastError;
}

let calls = 0;
retry(async () => { calls++; if (calls < 3) throw new Error("flaky"); return "passed"; })
  .then(r => console.log(r));
```
:::

## Week 21: Playwright

**Goal:** build a Playwright + TypeScript project with page objects, fixtures, API tests and CI.

### Lesson 21.1: Install

```bash
mkdir playwright-saucedemo && cd playwright-saucedemo
npm init playwright@latest
```

Choose TypeScript, `tests` folder, add GitHub Actions workflow: yes, install browsers: yes. You get `playwright.config.ts`, `tests/example.spec.ts`, and `.github/workflows/playwright.yml`.

Playwright downloads its own Chromium, Firefox and WebKit. On Ubuntu the browsers also need some system libraries:

:::os
```windows
npx playwright install
npx playwright test          # the example test should pass
```
```mac
npx playwright install
npx playwright test
```
```ubuntu
npx playwright install --with-deps    # also installs the Linux libraries (asks for your password)
npx playwright test
```
:::

Install the **Playwright Test for VS Code** extension (`code --install-extension ms-playwright.playwright`). A beaker icon appears on the left; from there you can run, debug and record tests with clicks.

```bash
npx playwright test                  # run all, headless, parallel
npx playwright test --headed         # see the browser
npx playwright test --ui             # UI mode: watch, time-travel debug
npx playwright test login.spec.ts    # one file
npx playwright test -g "valid login" # by test name
npx playwright test --project=firefox
npx playwright show-report           # HTML report
npx playwright codegen https://www.saucedemo.com   # record clicks into code
npx playwright test --debug          # step through with inspector
```

### Lesson 21.2: playwright.config.ts

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',        // SauceDemo uses data-test="..."
    trace: 'on-first-retry',             // full recording when a test is retried
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
```

### Lesson 21.3: Locators: user-facing first

Playwright recommends finding elements the way a user sees them:

| Locator | Example |
|---|---|
| By role (best) | `page.getByRole('button', { name: 'Login' })` |
| By label | `page.getByLabel('Email')` |
| By placeholder | `page.getByPlaceholder('Username')` |
| By text | `page.getByText('Products')` |
| By test id | `page.getByTestId('login-button')` |
| By alt text / title | `page.getByAltText('logo')`, `page.getByTitle('Cart')` |
| CSS / XPath | `page.locator('#login-button')`, `page.locator('xpath=//button')` |
| Filter | `page.locator('.inventory_item').filter({ hasText: 'Backpack' })` |
| Chain | `item.getByRole('button', { name: 'Add to cart' })` |
| nth | `page.locator('.inventory_item').nth(2)`, `.first()`, `.last()` |

Locators are **lazy and auto-waiting**: Playwright waits until the element is attached, visible, stable, enabled and not covered before clicking. No explicit waits needed in most cases.

### Lesson 21.4: First tests

`tests/login.spec.ts`:

```typescript
import { test, expect } from '@playwright/test';

test.describe('Login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('valid login shows products', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByTestId('title')).toHaveText('Products');
    await expect(page.locator('.inventory_item')).toHaveCount(6);
  });

  const bad = [
    { user: 'locked_out_user', pass: 'secret_sauce', msg: 'locked out' },
    { user: 'standard_user', pass: 'nope', msg: 'do not match' },
    { user: '', pass: '', msg: 'Username is required' },
  ];
  for (const b of bad) {
    test(`invalid login: ${b.msg}`, async ({ page }) => {
      await page.getByPlaceholder('Username').fill(b.user);
      await page.getByPlaceholder('Password').fill(b.pass);
      await page.getByRole('button', { name: 'Login' }).click();
      await expect(page.getByTestId('error')).toContainText(b.msg);
    });
  }
});
```

**Web-first assertions** (`await expect(locator)...`) retry until true or timeout (5 s by default): `toBeVisible`, `toBeHidden`, `toHaveText`, `toContainText`, `toHaveValue`, `toHaveCount`, `toBeEnabled`, `toBeChecked`, `toHaveAttribute`, `toHaveURL`, `toHaveTitle`, `toHaveScreenshot` (visual comparison). `expect.soft(...)` works like a soft assert.

### Lesson 21.5: Page objects in Playwright

`pages/LoginPage.ts`:

```typescript
import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly error: Locator;

  constructor(private readonly page: Page) {
    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.error = page.getByTestId('error');
  }

  async open() {
    await this.page.goto('/');
  }

  async login(user: string, pass: string) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }
}
```

`pages/InventoryPage.ts`:

```typescript
import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly items: Locator;
  readonly cartBadge: Locator;
  readonly sort: Locator;

  constructor(private readonly page: Page) {
    this.items = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.sort = page.getByTestId('product-sort-container');
  }

  async addToCart(name: string) {
    await this.items.filter({ hasText: name }).getByRole('button', { name: 'Add to cart' }).click();
  }

  async prices(): Promise<number[]> {
    const texts = await this.page.locator('.inventory_item_price').allTextContents();
    return texts.map(t => Number(t.replace('$', '')));
  }

  async openCart() {
    await this.page.locator('.shopping_cart_link').click();
  }
}
```

### Lesson 21.6: Fixtures: inject page objects into tests

`fixtures/pages.ts`:

```typescript
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

type Pages = { loginPage: LoginPage; inventoryPage: InventoryPage };

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
  inventoryPage: async ({ page }, use) => { await use(new InventoryPage(page)); },
});
export { expect } from '@playwright/test';
```

`tests/cart.spec.ts`:

```typescript
import { test, expect } from '../fixtures/pages';

test.beforeEach(async ({ loginPage }) => {
  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');
});

test('add two items', async ({ inventoryPage, page }) => {
  await inventoryPage.addToCart('Sauce Labs Backpack');
  await inventoryPage.addToCart('Sauce Labs Bike Light');
  await expect(inventoryPage.cartBadge).toHaveText('2');
  await inventoryPage.openCart();
  await expect(page.locator('.cart_item')).toHaveCount(2);
});

test('sort price low to high', async ({ inventoryPage }) => {
  await inventoryPage.sort.selectOption('lohi');
  const prices = await inventoryPage.prices();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

test('checkout end to end', async ({ inventoryPage, page }) => {
  await inventoryPage.addToCart('Sauce Labs Backpack');
  await inventoryPage.openCart();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByPlaceholder('First Name').fill('Ravi');
  await page.getByPlaceholder('Last Name').fill('Kumar');
  await page.getByPlaceholder('Zip/Postal Code').fill('380001');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator('.summary_subtotal_label')).toContainText('29.99');
  await page.getByRole('button', { name: 'Finish' }).click();
  await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
});
```

### Lesson 21.7: Log in once and reuse the session

Logging in before every test wastes time. Save the logged-in state once:

`tests/auth.setup.ts`:

```typescript
import { test as setup, expect } from '@playwright/test';

setup('authenticate', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory/);
  await page.context().storageState({ path: '.auth/user.json' });
});
```

In the config add a `setup` project and make others depend on it:

```typescript
projects: [
  { name: 'setup', testMatch: /auth\.setup\.ts/ },
  { name: 'chromium', use: { ...devices['Desktop Chrome'], storageState: '.auth/user.json' },
    dependencies: ['setup'] },
],
```

Add `.auth/` to `.gitignore`. Note: SauceDemo keeps login in local storage/cookies, so start logged-in tests with `page.goto('/inventory.html')`.

### Lesson 21.8: API testing in Playwright

```typescript
import { test, expect } from '@playwright/test';

test.describe('Booker API', () => {
  test('create and get booking', async ({ request }) => {
    const create = await request.post('https://restful-booker.herokuapp.com/booking', {
      data: {
        firstname: 'Ravi', lastname: 'Kumar', totalprice: 4500, depositpaid: true,
        bookingdates: { checkin: '2025-02-01', checkout: '2025-02-05' },
        additionalneeds: 'Breakfast',
      },
      headers: { Accept: 'application/json' },
    });
    expect(create.status()).toBe(200);
    const { bookingid } = await create.json();

    const get = await request.get(`https://restful-booker.herokuapp.com/booking/${bookingid}`, {
      headers: { Accept: 'application/json' },
    });
    expect(get.ok()).toBeTruthy();
    expect((await get.json()).firstname).toBe('Ravi');
  });
});
```

You can mix: create data through the API (fast), then check it in the UI. You can also **mock** network responses with `page.route('**/api/products', route => route.fulfill({ json: [...] }))` to test how the UI handles empty lists or errors.

### Lesson 21.9: Debugging failures

- **Trace viewer**: `npx playwright show-trace test-results/.../trace.zip`: every action, DOM snapshot, network call and console log, step by step. The most powerful debugging tool in any test framework.
- **UI mode** (`--ui`): watch mode with time travel.
- `await page.pause()` stops and opens the inspector.

### Lesson 21.10: Playwright with Java

Playwright also has a Java version (`com.microsoft.playwright:playwright`) if your company wants to stay on Java:

```java
try (Playwright pw = Playwright.create()) {
    Browser browser = pw.chromium().launch(new BrowserType.LaunchOptions().setHeadless(false));
    Page page = browser.newPage();
    page.navigate("https://www.saucedemo.com");
    page.getByPlaceholder("Username").fill("standard_user");
    page.getByPlaceholder("Password").fill("secret_sauce");
    page.getByRole(AriaRole.BUTTON, new Page.GetByRoleOptions().setName("Login")).click();
    assertThat(page).hasURL(java.util.regex.Pattern.compile(".*inventory.*"));
}
```

(`assertThat` from `com.microsoft.playwright.assertions.PlaywrightAssertions`.)

### Selenium vs Playwright summary

| Point | Selenium | Playwright |
|---|---|---|
| Waiting | Explicit waits written by you | Auto-wait + retrying assertions |
| Speed / parallel | Good; parallel via TestNG + Grid | Fast; parallel built in |
| Browsers | Chrome, Firefox, Edge, Safari (real) | Chromium, Firefox, WebKit (Safari engine) |
| Languages | Java, Python, C#, JS, Ruby, Kotlin | TS/JS, Python, Java, C# |
| Debugging | Screenshots, logs | Trace viewer, video, UI mode, codegen |
| API testing | Separate library | Built in |
| Network mocking | Limited (CDP) | Built in (`page.route`) |
| Multiple tabs/iframes | switchTo() | Native, no switching for frames (`frameLocator`) |
| Mobile | Appium for real devices | Device emulation only |
| Community/jobs in India | Largest, most job posts | Growing fast in product companies |

### Week 21 tasks

:::task 21.1
Build the Playwright project above: login (valid + 3 invalid), cart, sort, checkout, auth setup, API tests.
:::

:::task 21.2
Use `codegen` to record a flow on the-internet.herokuapp.com/login, then clean the generated code into a page object.
:::

:::task 21.3
Practise network control: write a test that uses `page.route('**/*.{png,jpg}', r => r.abort())` to block all images on SauceDemo, then verify login and add-to-cart still work.
:::

:::task 21.4
Push to GitHub; make sure the generated `playwright.yml` workflow is green and the HTML report is uploaded.
:::

### Month 5 interview check

1. Git: merge vs rebase; fetch vs pull; how to resolve a conflict; revert vs reset.
2. What is CI/CD? Where do your tests run? How are they triggered?
3. Write a basic Jenkinsfile. How do you schedule nightly runs? Pass parameters?
4. How do you publish reports in Jenkins? How do you send results to the team?
5. What is Selenium Grid? Hub and node? How does RemoteWebDriver work?
6. Why Docker for testing?
7. How do you run cross-browser tests?
8. Playwright vs Selenium. Why is Playwright less flaky?
9. What is auto-waiting? Web-first assertions?
10. What is a fixture in Playwright? storageState?
11. What is the trace viewer?
12. `async/await`: what happens if you forget `await`?
