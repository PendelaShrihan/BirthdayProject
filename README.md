# Birthday Surprise Website 🎀🎂

Interactive pink pixel-art & scrapbook birthday surprise built with **Vite + React**, `<HoldButton />`, `<TearTicket />`, and React Bits' `<InfiniteMenu />` 3D WebGL photo sphere.

## Local Development & Preview

```bash
npm install
npm run dev
```

Preview the production build under the exact GitHub Pages sub-path (`/BirthdayProject/`):

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

Configured for **https://github.com/PendelaShrihan/BirthdayProject.git** (`base: "/BirthdayProject/"` in `vite.config.js`).

1. Ensure GitHub Pages source is set to **GitHub Actions**:
   - Open your repo on GitHub → **Settings → Pages → Build and deployment → Source → GitHub Actions**.
2. Initialize git (if not already done) and push to the `main` branch:
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "Deploy birthday surprise site"
   git remote add origin https://github.com/PendelaShrihan/BirthdayProject.git
   git push -u origin main
   ```
3. Every push to `main` triggers `.github/workflows/deploy.yml` (Node 20) and publishes to:
   **https://pendelashrihan.github.io/BirthdayProject/**
