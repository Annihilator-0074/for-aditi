# For Aditi, always — little love-letter website

A mobile-first React + Vite website, made as a personal apology and reassurance.

## Run locally in VS Code
1. Install Node.js 20+ from https://nodejs.org/
2. Extract this folder and open it in VS Code (`File → Open Folder`).
3. Open Terminal → New Terminal.
4. Run:
   ```bash
   npm install
   npm run dev
   ```
5. Open the local link Vite prints (usually http://localhost:5173). Use your browser's mobile device preview to test.

## Publish with GitHub Pages
1. On GitHub, create a **new public repository** named `for-aditi` (or another name). Do not initialize it with a README if you plan to push this folder.
2. In VS Code terminal, from this project folder, run:
   ```bash
   git init
   git add .
   git commit -m "Create Aditi love letter website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/for-aditi.git
   git push -u origin main
   ```
   Replace `YOUR-USERNAME` and `for-aditi` with your actual GitHub username and repository name.
3. On the repository page, open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. Open the **Actions** tab. The workflow will build and deploy the site. Wait until it has a green check.
6. Your site URL will look like `https://YOUR-USERNAME.github.io/for-aditi/`. Send that link to Aditi.

## Personalize before publishing
- In `src/main.jsx`, adjust the letter and promise text so every sentence feels authentically yours.
- The page currently uses “Arnav” and “Aditi” as the sign-off/names.
- The mini-game hearts are clickable; the six notes unfold; the envelope opens; the final buttons respond warmly.
- The deploy workflow automatically sets the correct GitHub Pages base path from the repository name.

## Important
This is a static website; it does not collect responses or send notifications. The final question's response is displayed only on her device/browser session.
