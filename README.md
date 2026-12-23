# Mengstu Birhan — Software Developer Portfolio

A clean, modern, responsive personal portfolio built with **Vite**, **TypeScript**, **semantic HTML**, and **modular CSS** — zero runtime dependencies.

## Features

- **All 7 sections**: Hero, About Me, Technical Skills, My Projects (with category filter), Education, Social Media, and Contact Me.
- **Honest placeholders**: No fake repository URLs, no fake screenshots, and no fake form submissions.
- **Single-file content management**: Update all text, links, images, CV, education details, and form endpoint from `src/data/portfolio.ts`.
- **Dark & Light themes**: Persistent theme toggle with system preference detection.
- **Responsive & accessible**: Works across desktop, laptop, tablet, and mobile with keyboard navigation, skip link, semantic landmarks, and reduced-motion support.
- **Working static-site contact form support**: Ready for [Formspree](https://formspree.io) (and honestly indicates when unconfigured).

## Running Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

Other useful commands:

```bash
npm run typecheck   # Run TypeScript checks without building
npm run build       # Typecheck and build production files into dist/
npm run preview     # Preview the production build locally
```

## Updating Your Details

Edit **`src/data/portfolio.ts`** to customize:

1. **Profile photo**: Stored in `public/images/profile-photo.webp` (wired as `personal.profileImage = './images/profile-photo.webp'`).
2. **CV PDF**: Put your CV in `public/cv/Mengstu-Birhan-CV.pdf` and set `cv.filePath = './cv/Mengstu-Birhan-CV.pdf'`.
3. **Project screenshots**: Put real images in `public/images/projects/` and set each project's `screenshot` path.
4. **Repository & Live Demo URLs**: Set `githubUrl` (and optional `liveUrl`) for each project. The **Live Demo** button automatically appears only when `liveUrl` is set.
5. **Education**: Replace the bracketed university, location, and date placeholders.
6. **Social & direct contact links**: Add your real GitHub, LinkedIn, Telegram, WhatsApp, imo, and Email URLs.
7. **Working Contact Form**:
   - Create a free form at [Formspree](https://formspree.io).
   - Paste the form endpoint URL into `contact.formEndpoint`, e.g.:
     ```ts
     formEndpoint: 'https://formspree.io/f/yourActualFormId',
     ```

## Deploying to GitHub Pages

A GitHub Actions workflow is already included at `.github/workflows/deploy.yml`, and `vite.config.ts` uses `base: './'` so assets resolve properly on both project and custom-domain Pages sites.

1. Create a new GitHub repository and push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
2. On GitHub, go to **Settings → Pages → Build and deployment**.
3. Set **Source** to **GitHub Actions**.
4. Wait for the **Deploy Portfolio to GitHub Pages** workflow to finish, then open the published URL shown under **Settings → Pages**.

### Alternative Hosting Options

- **Vercel** or **Netlify**: Connect your GitHub repo, set the build command to `npm run build`, and the output directory to `dist`.
