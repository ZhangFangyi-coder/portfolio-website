# My Portfolio Website

Hi! This is my first personal website. I made it to learn web development and to show my projects in one place.

The website has 3 pages:

- **Home** – a short introduction about me
- **About Me** – my education, skills and what I am learning now
- **Projects** – cards that link to my other projects on GitHub

It works on computer and on phone. I used only HTML, CSS and a little JavaScript. I did not use any framework because I wanted to understand the basics first.

🔗 **Live website:** https://zhangfangyi-coder.github.io

---

## What I used

| Tool | What it does |
|---|---|
| HTML | Builds the structure of the pages |
| CSS | Adds colours, fonts and layout |
| JavaScript | Makes the phone menu open and close |
| GitHub Pages | Puts the website online for free |
| VS Code | Code editor |
| Claude Code | AI helper that I used to plan and write code step by step |

---

## Folder structure

```
username.github.io/
├── index.html        → Home page
├── about.html        → About Me page
├── projects.html     → Projects page
├── css/
│   └── style.css     → All the styles
├── js/
│   └── script.js     → Phone menu code
├── images/
│   └── profile.jpg   → My photo (or an avatar)
└── README.md
```

---

## Things I need before starting

1. A free GitHub account → https://github.com
2. Git installed on my computer → https://git-scm.com
3. VS Code → https://code.visualstudio.com
4. Claude Code installed → https://docs.claude.com/en/docs/claude-code

Check Git is installed:

```bash
git --version
```

---

## How I built it (step by step)

### Step 1 – Make the project folder

Important: the folder name must be **your GitHub username** + `.github.io`.

```bash
mkdir username.github.io
cd username.github.io
git init
```

Then start Claude Code inside the folder:

```bash
claude
```

### Step 2 – Prompts I gave to Claude Code

I gave the prompts one by one. After each prompt, I opened `index.html` in my browser to check it before going to the next prompt.

**Prompt 1 – Rules for the project**

```
I am a beginner learning web development. We will build a simple personal
portfolio website together in this folder.

Rules for the whole project:
- Use only plain HTML, CSS and JavaScript. No frameworks, no libraries,
  no build tools, no npm.
- Keep the code simple and easy for a beginner to read.
- Add short comments in the code to explain what each part does.
- Use this folder structure: index.html, about.html, projects.html,
  css/style.css, js/script.js, images/.
- Do not do everything at once. Only do the step I ask for.

First, just create the empty folders and files. Do not write the pages yet.
```

**Prompt 2 – Design style and home page**

```
Now create css/style.css and index.html (the Home page).

Design style (clean and simple):
- White background, dark grey text (#222), one accent colour: blue (#2563eb).
- Font: use the system font stack (-apple-system, Segoe UI, Roboto, sans-serif).
- Lots of white space. Max content width 1000px, centered.
- A top navigation bar with my name on the left and links on the right:
  Home, About Me, Projects. Highlight the link of the current page.
- Soft rounded corners (8px) and light shadows only. No big animations.

Home page content:
- A hero section with: "Hi, I'm [My Name]", one line under it:
  "Beginner developer interested in networks, IoT and the cloud."
- Two buttons: "See my projects" (goes to projects.html) and
  "About me" (goes to about.html).
- A small footer with "© 2026 [My Name]" and a link to my GitHub profile.

Put all CSS in css/style.css. Use CSS variables for the colours.
```

**Prompt 3 – About Me page**

```
Create about.html using the same navbar, footer and style.

Sections:
1. "About Me" – a short paragraph. Put a round profile image on the left
   (images/profile.jpg) and text on the right. If there is no image yet,
   show a grey circle placeholder.
2. "Education" – GED, IELTS overall 7.5.
3. "Skills" – show skills as small rounded tags:
   HTML, CSS, JavaScript, C#, Git & GitHub, Basic Networking, IoT basics.
4. "What I'm learning now" – a short list: cloud computing basics,
   networking (Cisco Networking Academy), better C#.

Keep the text short and simple.
```

**Prompt 4 – Projects page**

```
Create projects.html using the same navbar, footer and style.

Show project cards in a grid (3 columns on computer, 1 column on phone).
Each card has: a title, a 1–2 sentence description, small tags for the
tools used, and a "View on GitHub" button.

Cards:
1. My Portfolio Website – HTML, CSS, JavaScript
   Link: https://github.com/username/username.github.io
2. C# Practice Programs – C#, .NET
   Link: https://github.com/username/csharp-practice
3. IoT Smart Monitoring System – ESP32, Arduino C++, sensors
   Link: https://github.com/username/smart-monitoring-iot

Cards should lift up a little with a soft shadow when I hover them.
```

**Prompt 5 – Make it work on phone**

```
Make the whole website responsive.

- On screens smaller than 768px, hide the navbar links and show a
  hamburger button (☰).
- When I click the button, the menu opens below the navbar. Click again
  to close it.
- Write this in js/script.js with simple JavaScript and comments.
- Make sure text, images and cards fit well on a small phone (375px wide).
- Use CSS media queries.

After that, explain to me in simple words how the media query and the
JavaScript menu work.
```

**Prompt 6 – Check everything**

```
Please check the whole project:
- All links between pages work.
- Every page has a <title> and a meta description.
- All images have alt text.
- The HTML is valid and there are no console errors.
- Colours have good contrast so text is easy to read.

Fix any problems you find and tell me what you changed.
```

**Prompt 7 – Write the README**

```
Write a README.md for this project in simple English, like a beginner
wrote it. Include: what the website is, the pages, tools used, folder
structure, how to run it locally, and what I learned.
```

### Step 3 – Look at the website on my computer

Just open `index.html` by double clicking it. Or use the **Live Server** extension in VS Code so the page reloads by itself when I save.

### Step 4 – Upload to GitHub

1. On GitHub, create a new **public** repository named exactly `username.github.io` (use your real username). Don't add any files to it.
2. Run these commands in the project folder:

```bash
git add .
git commit -m "First version of my portfolio website"
git branch -M main
git remote add origin https://github.com/username/username.github.io.git
git push -u origin main
```

### Step 5 – Turn on GitHub Pages

1. Go to the repository on GitHub → **Settings** → **Pages**
2. Under **Build and deployment**, choose **Deploy from a branch**
3. Choose branch **main** and folder **/ (root)** → **Save**
4. Wait 1–2 minutes, then open `https://username.github.io` 🎉

### Another way: deploy with Vercel

The project has a `vercel.json` file. It tells Vercel that this is a plain HTML website, with no framework and nothing to build.

1. Go to https://vercel.com → **Add New…** → **Project**.
2. Import the GitHub repository. You can also drag in the project folder, or the zip you get after unzipping it.
3. Check these settings before clicking **Deploy**:
   - **Root Directory:** the folder that has `index.html` directly inside it. If `index.html` is at the top of the repository, leave it as `./`.
   - **Framework Preset:** `Other`
   - **Build Command** and **Output Directory:** leave empty, with Override off.
4. Click **Deploy** and open the `.vercel.app` link.

**If you see "404 NOT_FOUND":** Vercel could not find `index.html`. Usually the files are inside an extra folder. Set **Root Directory** to that folder in **Settings → Build and Deployment**, then **Deployments → ⋯ → Redeploy**.

### Updating the website later

Every time I change something:

```bash
git add .
git commit -m "Describe what I changed"
git push
```

GitHub Pages updates the website by itself after a minute.

---

## Problems I had

- **The menu broke on small screens.** The links went over two lines and covered the page. I fixed it with a CSS media query and a hamburger menu.
- **My photo did not show online.** The file was `Profile.jpg` but in the code I wrote `profile.jpg`. GitHub Pages cares about capital letters, so I renamed the file.

## What I learned

- How to structure a page with HTML and style it with CSS
- How CSS variables, flexbox and grid work
- How to make a website responsive with media queries
- How to use Git and GitHub to save my work
- How a website is hosted on a server and reaches people through the internet

## Next things I want to add

- Dark mode button
- A contact form
- A page that shows my Cisco Networking Academy badges
