PERSONAL PORTFOLIO WEBSITE
==========================

FILES
-----
index.html       Home page
resume.html      Resume / CV page
biodata.html     Bio-data page
css/style.css    All styling and responsive layout
js/script.js     jQuery navigation and small interactions
vercel.json      Vercel static-site configuration

CUSTOMIZE BEFORE PUBLISHING
---------------------------
1. Replace "Alex Morgan" with your name in all three HTML files.
2. Replace alex@example.com and +91 00000 00000 with your contact details.
3. Update education, dates, skills, projects, links and personal details.
4. On the home page, replace the AM photo placeholder with your photo if desired.
   Example:
   <img src="images/profile.jpg" alt="Your Name" class="profile-photo">
   Then add suitable CSS for .profile-photo.
5. Remove any experience/project examples that do not apply to you.
6. Check every link and spelling before deployment.

RUN LOCALLY
-----------
Open the folder in VS Code. Install the "Live Server" extension, right-click
index.html and choose "Open with Live Server". You can also open index.html
directly in a browser.

DEPLOY TO VERCEL
----------------
Option A — GitHub (recommended):
1. Create a GitHub repository and upload the contents of this folder.
2. Sign in at https://vercel.com using GitHub.
3. Click Add New -> Project.
4. Import your portfolio repository.
5. Framework Preset: Other.
6. Build Command: leave blank.
7. Output Directory: leave blank (or use the project root / . as prompted).
8. Click Deploy.
9. Vercel will provide a public URL.

Option B — Vercel CLI:
1. Install Node.js if it is not already installed.
2. Open a terminal in this folder.
3. Run: npm install -g vercel
4. Run: vercel
5. Follow the prompts. For production deployment run: vercel --prod

This is a static HTML/CSS/JS site. No API key, database or build step is required.
