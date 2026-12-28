# Aditanar College Alumni Connect - Cloudflare Pages Deployment & PWA Installation Guide

This package provides a **production-ready static web build** for the **Aditanar College Alumni Connect Network** (Aditanar College of Arts and Science - ACAS, Tiruchendur, Thoothukudi District, Tamil Nadu; Affiliated to Manonmaniam Sundaranar University; Founder: Thiru Si. Pa. Aditanar; Patron: Padmashri Dr. B. Sivanthi Adityan; Patron & Retired Professor: Prof. Dr. Madhavan Yegnanarayanan).

---

## 📁 Deployment Package Overview

The web deployment folder is located at:
```
cloudflare-deployment/
```
*(An identical copy is also provided in `dist/` and as a ready-to-upload zip archive `cloudflare-deployment.zip`)*

### Structure of `cloudflare-deployment/`:
- `index.html`: Main responsive portal markup with PWA meta tags & install triggers
- `style.css`: Complete styling system, glassmorphic UI, responsive layouts, and PWA banners
- `app.js`: Alumni directory logic, batch chronicler, local storage synchronization, Excel/CSV exporter
- `pwa.js`: PWA install prompt orchestrator (Chrome Desktop, Android, iOS Safari, and offline monitor)
- `sw.js`: Service worker handling offline caching, cache-first static assets, and instant updates
- `manifest.webmanifest` & `manifest.json`: Web App Manifest with app metadata, shortcuts & icons
- `_headers`: Cloudflare Pages HTTP header rules (Zero-cache for SW/manifest, long-term asset cache, security headers)
- `_redirects`: Cloudflare Pages routing & SPA fallback configuration
- `icons/`: High-resolution icons (72x72, 96x96, 128x128, 144x144, 152x152, 180x180, 192x192, 384x384, 512x512, maskable icons, apple-touch-icon, and SVG vectors)

---

## 🚀 3 Ways to Deploy on Cloudflare Pages

### Option 1: Direct Upload via Web Dashboard (Recommended & Fastest — 30 Seconds)
1. Go to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and sign in.
2. In the left navigation, click **Workers & Pages**.
3. Click **Create Application** > choose the **Pages** tab.
4. Click **Upload assets**.
5. Set your Project Name: `aditanar-alumni`.
6. Drag and drop the **`cloudflare-deployment`** folder (or drag and drop **`cloudflare-deployment.zip`** directly).
7. Click **Deploy site**.
8. Your site goes live instantly with free automatic HTTPS/SSL at:
   ```
   https://aditanar-alumni.pages.dev
   ```

---

### Option 2: Deploy via Cloudflare Wrangler CLI (Command Line)
If you have Node.js / Wrangler installed, deploy with a single terminal command:
```bash
npx wrangler pages deploy cloudflare-deployment --project-name=aditanar-alumni
```

---

### Option 3: Connect via GitHub / GitLab (Continuous Deployment)
1. Push your repository to GitHub or GitLab.
2. In Cloudflare Dashboard > **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
3. Select your repository.
4. In the build settings:
   - **Framework preset**: `None`
   - **Build command**: *(leave blank)*
   - **Build output directory**: `dist` or root `/`
5. Click **Save and Deploy**. Any future Git push will automatically update your live site within 10 seconds.
