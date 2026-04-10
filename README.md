# Sanchit Dubbewar — Portfolio

Personal portfolio built with **React + Tailwind CSS**, inspired by kawe.ski.

## Tech Stack
- React 18
- React Router v6
- Tailwind CSS
- Deployed on Vercel

## Pages
- `/` — Home / About me
- `/projects` — All 5 projects
- `/achievements` — Hackathons, competitions, extracurricular
- `/contact` — Contact form + social links

## Local Development

```bash
npm install
npm start
```

## Deploy to Vercel (Step-by-Step)

### Option 1: Via Vercel CLI (fastest)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Build the project:
```bash
npm run build
```

3. Deploy:
```bash
vercel
```
Follow the prompts. Choose "Create new project", framework = Create React App.

---

### Option 2: Via GitHub + Vercel Dashboard

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial portfolio commit"
git remote add origin https://github.com/sanchittttttt/portfolio.git
git push -u origin main
```

2. **Go to [vercel.com](https://vercel.com)** → Sign in with GitHub

3. Click **"New Project"** → Import your `portfolio` repo

4. Settings:
   - Framework: **Create React App**
   - Build command: `npm run build`
   - Output directory: `build`

5. Click **Deploy** ✅

Your site will be live at `https://portfolio-sanchittttttt.vercel.app` (or custom domain)

---

## Customise

### Update your info
Edit `src/data/content.js` — all projects, achievements, hobbies, and profile data lives here.

### Add resume
Replace `resume: "#"` in `src/data/content.js` with your Google Drive / hosted PDF link.

### Add your photo
Replace the "SD" initials block in `src/pages/Home.jsx` with:
```jsx
<img src="/photo.jpg" alt="Sanchit" className="w-full aspect-square rounded-xl object-cover" />
```
And place `photo.jpg` in the `public/` folder.

### Add poem / photography page
Create `src/pages/Creative.jsx` and add a route in `src/App.js`.
