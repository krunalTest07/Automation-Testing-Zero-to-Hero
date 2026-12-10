# Before You Start

## How to use this book

This book is a 26-week (6-month) plan for a manual tester who wants to become an automation tester. It assumes you have **zero coding knowledge**. Every week has the same shape:

- **Goal**: what you will be able to do at the end of the week.
- **Lessons**: the ideas explained in simple words, with working code.
- **Tasks**: practice work. Try them yourself first.
- **Solutions**: full answers. Only look after you have tried for at least 20 minutes.
- **Interview check**: the questions from that week that interviewers ask.

:::demo demos/index.html | All 22 Interactive Topic Animations (Open Visual Lab Hub)
Every major topic across Months 1–6 has a clickable animated visualizer (`demos/`). Enter your own inputs, press **Play** or **Next Step**, and watch Stack/Heap memory, dynamic dispatch, locators, waits, APIs, SQL joins, Git, CI/CD, Playwright, and BDD execute step by step.
:::

### Daily routine (1.5 to 2 hours)

| Time | What to do |
|---|---|
| 15 min | Revise yesterday's notes and code |
| 45 min | Read today's lesson and type the code yourself (do not copy-paste) |
| 45 min | Do the tasks, then compare with the solutions |
| 10 min | Push your code to GitHub and write 3 lines in a notes file: what I learned, what confused me, what I'll do tomorrow |

On **Saturday** do the weekly project or the bigger task. On **Sunday** revise the full week and answer the interview questions out loud, as if someone is asking you.

> **Typing rule:** type every line of code with your own hands. Copy-paste teaches your eyes; typing teaches your fingers and brain. In interviews you will need to write code without help.

### The 6-month map

| Month | Weeks | Topic | You finish with |
|---|---|---|---|
| 1 | 1–4 | Java for testers + Git basics | 40+ small programs on GitHub |
| 2 | 5–8 | Selenium WebDriver | 15 automated practice pages |
| 3 | 9–12 | TestNG, Page Object Model, framework | **Project 1**: full UI framework |
| 4 | 13–16 | API testing (Postman, Rest Assured), SQL | **Project 2**: API framework |
| 5 | 17–21 | Git, Jenkins, GitHub Actions, Docker, Grid, TypeScript, Playwright | Tests running automatically in CI, a Playwright repo |
| 6 | 22–26 | Cucumber BDD, AI for testers, other tools, resume, interviews | Job-ready profile and applications |

## Week 0: Set up your machine

Do this setup before Week 1. It takes about 2 hours. Every tool here is free.

### What to install

| Tool | Why | Where |
|---|---|---|
| JDK 21 (Temurin) | Runs Java code | adoptium.net |
| IntelliJ IDEA Community | Editor to write Java | jetbrains.com/idea |
| Maven | Downloads libraries, runs tests | maven.apache.org (or use the one inside IntelliJ) |
| Git | Saves code history | git-scm.com |
| Google Chrome | Browser for tests | google.com/chrome |
| Node.js 22 LTS | Needed later for Playwright | nodejs.org |
| VS Code | Editor for Playwright/TypeScript | code.visualstudio.com |
| Postman | API testing | postman.com |

Below, every tool has the exact commands for **Windows**, **Mac** and **Ubuntu**. In the HTML book, click your computer once and every command box switches to it. Copy one line at a time, press Enter, and wait until it finishes.

:::note Which terminal do I open?
- **Windows:** Start menu → type `PowerShell` → right-click **Windows PowerShell** → **Run as administrator**.
- **Mac:** press Cmd + Space → type `Terminal` → Enter.
- **Ubuntu:** press Ctrl + Alt + T.

**Golden rule:** after installing anything, **close the terminal and open a new one**. Only a new terminal sees the new PATH.
:::

#### Step 0: Get the app installer (one time only)

Each computer has a "store in the terminal". You type one line and it downloads and installs the tool for you.

:::os
```windows
# winget comes with Windows 10 and 11. Check it works:
winget --version
# If "not recognized": open Microsoft Store, search "App Installer", click Update.
```
```mac
# Install Homebrew (Mac's app installer). It asks for your Mac password.
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Apple chip (M1/M2/M3/M4) only: put brew on your PATH
echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
eval "$(/opt/homebrew/bin/brew shellenv)"

brew --version
```
```ubuntu
# apt and snap come with Ubuntu. Refresh the app list first:
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl wget unzip
```
:::

#### Step 1: Java JDK 21 and JAVA_HOME

The JDK runs and compiles Java. **JAVA_HOME** is a setting that tells Maven, IntelliJ and Jenkins where Java lives.

:::os
```windows
winget install --id EclipseAdoptium.Temurin.21.JDK -e

# Close and reopen PowerShell as administrator, then set JAVA_HOME:
$jdk = (Get-ChildItem "C:\Program Files\Eclipse Adoptium" -Directory | Where-Object Name -like "jdk-21*" | Select-Object -First 1).FullName
[Environment]::SetEnvironmentVariable("JAVA_HOME", $jdk, "Machine")
$p = [Environment]::GetEnvironmentVariable("Path", "Machine")
if ($p -notlike "*$jdk\bin*") { [Environment]::SetEnvironmentVariable("Path", "$p;$jdk\bin", "Machine") }

# Close and reopen PowerShell, then check:
java -version
echo $env:JAVA_HOME
```
```mac
brew install --cask temurin@21

# Set JAVA_HOME permanently
echo 'export JAVA_HOME=$(/usr/libexec/java_home -v 21)' >> ~/.zshrc
source ~/.zshrc

java -version
echo $JAVA_HOME
```
```ubuntu
sudo apt install -y openjdk-21-jdk

# Set JAVA_HOME permanently
echo 'export JAVA_HOME=$(dirname $(dirname $(readlink -f $(which javac))))' >> ~/.bashrc
source ~/.bashrc

java -version
echo $JAVA_HOME
```
:::

You should see `openjdk version "21..."`. JAVA_HOME must point to the JDK folder itself, **not** to its `bin` folder.

:::note Prefer clicking? Set JAVA_HOME on Windows by hand
1. Search "Environment Variables" in the Start menu, open "Edit the system environment variables".
2. Click Environment Variables → under System variables click New.
3. Name: `JAVA_HOME`, Value: the JDK folder, for example `C:\Program Files\Eclipse Adoptium\jdk-21.0.5.11-hotspot`.
4. Edit the `Path` variable → New → `%JAVA_HOME%\bin`. Do the same for Maven's `bin` folder.
5. Close and reopen the terminal, then run `java -version` again.
:::

#### Step 2: Maven

Maven downloads libraries (Selenium, TestNG) and runs your tests from the terminal. IntelliJ has its own copy inside, but you need the terminal version for Jenkins and GitHub Actions.

:::os
```windows
# Download Maven and unzip it to C:\tools (any newer 3.9.x version is fine)
$v = "3.9.9"
Invoke-WebRequest "https://archive.apache.org/dist/maven/maven-3/$v/binaries/apache-maven-$v-bin.zip" -OutFile "$env:TEMP\maven.zip"
Expand-Archive "$env:TEMP\maven.zip" -DestinationPath "C:\tools" -Force

# Add Maven to PATH
[Environment]::SetEnvironmentVariable("MAVEN_HOME", "C:\tools\apache-maven-$v", "Machine")
$p = [Environment]::GetEnvironmentVariable("Path", "Machine")
[Environment]::SetEnvironmentVariable("Path", "$p;C:\tools\apache-maven-$v\bin", "Machine")

# Close and reopen PowerShell, then:
mvn -version
```
```mac
brew install maven
mvn -version
```
```ubuntu
sudo apt install -y maven
mvn -version
```
:::

`mvn -version` must show `Java version: 21`. If it shows another Java, fix JAVA_HOME (Step 1).

#### Step 3: Git and signing in to GitHub

:::os
```windows
winget install --id Git.Git -e
winget install --id GitHub.cli -e
# Close and reopen PowerShell
git --version
```
```mac
brew install git gh
git --version
```
```ubuntu
sudo apt install -y git gh
git --version
```
:::

Then, on every computer, tell Git who you are (one time) and sign in to GitHub so `git push` works:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main

gh auth login
# Choose: GitHub.com → HTTPS → Yes (use with Git) → Login with a web browser
# Copy the code it shows, press Enter, paste the code in the browser, click Authorize.
```

> GitHub does not accept your account password in the terminal any more. `gh auth login` signs you in through the browser once, and every later `git push` just works.

#### Step 4: Google Chrome

:::os
```windows
winget install --id Google.Chrome -e
```
```mac
brew install --cask google-chrome
```
```ubuntu
wget https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb
sudo apt install -y ./google-chrome-stable_current_amd64.deb
google-chrome --version
```
:::

You do **not** need to download ChromeDriver. Selenium 4.6+ has **Selenium Manager**, which finds the matching driver by itself the first time a test runs.

#### Step 5: IntelliJ IDEA, then set it up for Java

:::os
```windows
winget install --id JetBrains.IntelliJIDEA.Community -e
```
```mac
brew install --cask intellij-idea-ce
```
```ubuntu
sudo snap install intellij-idea-community --classic
```
:::

> If the JetBrains website shows a single "IntelliJ IDEA" download instead of a separate Community edition, install that one. The free features are everything this book needs.

**Set it up.** The steps are the same on Windows, Mac and Ubuntu. There are only three small jobs.

**Job A: Make your first project (a project = one folder for your code)**

1. Open IntelliJ. If a window asks "Import settings?", click **Do not import**.
2. On the welcome screen, click the **New Project** button.
3. A form opens. Fill it in like this:
   - **Name:** `hello-java`
   - **Language:** click **Java**
   - **Build system:** click **Maven** (Maven will later download Selenium for you)
   - **JDK:** open the list and choose the one with **21** in its name. Not in the list? Click **Download JDK** → Version **21** → Vendor **Eclipse Temurin** → **Download**.
   - Keep the box **Add sample code** ticked.
4. Click **Create** and wait until the progress bar at the bottom of the window finishes.

**Job B: Switch on "auto import" (one setting, saves you a lot of typing)**

*Why?* Java code often starts with lines like `import java.util.ArrayList;`. They tell Java which ready-made code you are using. With this setting on, IntelliJ writes those lines for you, and deletes them when you no longer need them.

1. Open the Settings window:
   - **Windows / Ubuntu:** top menu **File** → **Settings…** (shortcut **Ctrl + Alt + S**)
   - **Mac:** top menu **IntelliJ IDEA** → **Settings…** (shortcut **Cmd + ,**)
2. In the **search box at the top-left** of the Settings window, type `auto import`. The page you need opens on the right.
3. Tick these two boxes:
   - ☑ **Add unambiguous imports on the fly** (IntelliJ adds the import lines for you)
   - ☑ **Optimize imports on the fly** (IntelliJ removes import lines you don't use)
4. Click **OK** at the bottom.

You do **not** need to change anything else. IntelliJ already has Maven inside it, and TestNG support is built in. (In Month 6 you will come back to Settings → **Plugins** to add Cucumber.)

**Job C: Run your first program (to prove everything works)**

1. On the left side you see your project's folders. Open `src` → `main` → `java` and double-click **Main** (the file `Main.java`).
2. Next to the line `public static void main`, there is a small **green ▶ (play) button** in the left margin. Click it, then click **Run 'Main.main()'**.
3. A panel opens at the bottom of the window and shows **Hello world!** (the sample code may print a few more lines too).

✅ If you see that text, Java, the JDK and IntelliJ are all working. Your setup is done.

:::note Something went wrong?
- **"Project JDK is not defined"** (yellow bar at the top of the code): click **Setup SDK** in that yellow bar and choose the JDK with **21** in its name.
- **No green ▶ button:** wait until the progress bar at the bottom finishes. IntelliJ is still preparing the project.
- **Red text under `System`:** click **File → Invalidate Caches… → Invalidate and Restart**.
:::

#### Step 6: Node.js and VS Code (needed from Month 5)

:::os
```windows
winget install --id OpenJS.NodeJS.LTS -e
winget install --id Microsoft.VisualStudioCode -e

# Close and reopen PowerShell. Allow npm scripts to run (one time):
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
node --version
npm --version
```
```mac
# nvm lets you install and switch Node versions
touch ~/.zshrc
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
source ~/.zshrc
nvm install 22
node --version

brew install --cask visual-studio-code
```
```ubuntu
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
source ~/.bashrc
nvm install 22
node --version

sudo snap install code --classic
```
:::

Then add the Playwright helper to VS Code (all computers):

```bash
code --install-extension ms-playwright.playwright
```

#### Step 7: Postman (needed from Month 4)

:::os
```windows
winget install --id Postman.Postman -e
```
```mac
brew install --cask postman
```
```ubuntu
sudo snap install postman
```
:::

Open Postman and create a free account (or click **Continue with lightweight API client** to skip). Click **New → HTTP**, type `https://jsonplaceholder.typicode.com/users/1`, click **Send**. A green `200 OK` means it works.

### Check the installs

Open a **new** terminal and run each line. Each one should print a version number:

```bash
java -version
javac -version
mvn -version
git --version
node --version
npm --version
code --version
```

If you see "command not found" or "not recognized", the tool is not on your **PATH**. Find out where the terminal is looking:

:::os
```windows
where.exe java
echo $env:JAVA_HOME
$env:Path -split ";"
```
```mac
which java
echo $JAVA_HOME
echo $PATH | tr ":" "\n"
```
```ubuntu
which java
echo $JAVA_HOME
echo $PATH | tr ":" "\n"
```
:::

| Problem you see | What it means | Fix |
|---|---|---|
| `'java' is not recognized` / `command not found` | Java's `bin` folder is not on PATH | Redo Step 1, then **open a new terminal** |
| `The JAVA_HOME environment variable is not defined correctly` (from `mvn`) | JAVA_HOME points to the wrong folder | JAVA_HOME = the JDK folder, **not** `...\bin` |
| `java -version` shows 1.8 or 17 | An older Java comes first on PATH | Windows: move `%JAVA_HOME%\bin` to the top of Path. Ubuntu: `sudo update-alternatives --config java`. Mac: check `~/.zshrc` uses `java_home -v 21` |
| `running scripts is disabled on this system` (npm on Windows) | PowerShell blocks scripts | `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` |
| `brew: command not found` (Mac) | Homebrew is not on PATH | Run the two `brew shellenv` lines from Step 0 |
| `nvm: command not found` | Terminal was not reloaded | Close and reopen the terminal |

### Create a GitHub account and your first repository

1. Sign up at github.com with a professional username (for example `ravi-kumar-qa`, not `cooldude99`). Recruiters will see it.
2. Click **New repository**, name it `java-for-testers`, tick "Add a README", create it.
3. In your terminal:

```bash
cd ~/Documents          # Windows PowerShell: cd $HOME\Documents
git clone https://github.com/<your-username>/java-for-testers.git
cd java-for-testers
```

You already set your name, email and GitHub sign-in in Step 3, so `git push` will work.

You will push all Month 1 programs to this repository.

### Words you will hear every day

| Word | Meaning |
|---|---|
| Script / test script | Code that performs test steps automatically |
| Framework | The structure and rules for organising many test scripts |
| Locator | The "address" used to find an element on a web page |
| Assertion | A check: expected value vs actual value; fails the test if different |
| Regression suite | Tests re-run after every change to make sure old features still work |
| Smoke test | A small quick set of tests checking the most important features work |
| Flaky test | A test that sometimes passes, sometimes fails, without code change |
| CI/CD | Continuous Integration / Delivery: tests run automatically on every code change |
| SDET | Software Development Engineer in Test: a tester who writes code |
| Headless | Browser runs without showing a window (faster, used on servers) |
| Pipeline | The automatic sequence: build → test → report → deploy |
| POM | Page Object Model: one class per page holding locators and actions |
