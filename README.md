# Francis Kian Garcia — Personal Portfolio

A responsive, single-page liquid-chrome portfolio ready for **GitHub** and **Vercel** (or GitHub Pages).

## Structure

- `index.html` — Semantic HTML in order: Hero, Projects (3 interactive packs), Skills, About, Resume, Contact.
- `styles.css` — Liquid-chrome monochrome styling, light/dark mode support, shining card surfaces, and responsive layout.
- `script.js` — Theme toggle, mobile menu drawer, independent pack opening & repacking, 3D card flips, and scroll-squish animation.
- `assets/` — Profile photo, liquid-chrome backdrop, project previews, and interest images.
- `resume.pdf` — Placeholder PDF (replace with your real resume).

## Before Publishing (Search for `REPLACE:` in `index.html`)

1. **Resume**: Replace `resume.pdf` in the root folder with your actual exported PDF resume.
2. **Project Screenshots**: Drop real `.png` or `.jpg` screenshots into `assets/` and update the `src` attributes on the three project `<img>` tags in `index.html`.
3. **Project & Social Links**: Update your GitHub/Demo links in `#projects` and your GitHub/LinkedIn URLs in `#contact`.

---

## Step 1: Upload to GitHub

### Option A — Directly in your browser (no Git CLI needed)
1. Go to [github.com/new](https://github.com/new) and create a new repository (e.g. `portfolio`).
2. Click **uploading an existing file** on the empty repo page.
3. Drag the entire contents of `d:\ANTIGRAVITY\Portfolio Demo` (`index.html`, `styles.css`, `script.js`, `resume.pdf`, `README.md`, `.gitignore`, and the `assets` folder) into the upload box.
4. Click **Commit changes**.

### Option B — Using Git CLI (if Git for Windows is installed)
```powershell
cd "d:\ANTIGRAVITY\Portfolio Demo"
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

---

## Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with **Continue with GitHub**.
2. Click **Add New... → Project**.
3. Select your new GitHub repository and click **Import**.
4. Leave **Framework Preset** as **Other** and **Build Command / Output Directory** empty (this is a static site).
5. Click **Deploy** — Vercel will give you a live `.vercel.app` URL in seconds, and automatically redeploy whenever you update your GitHub repo.
