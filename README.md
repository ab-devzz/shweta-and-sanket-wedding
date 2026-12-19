# Shweta & Sanket — Wedding Website (#Shanket)

A mobile-first "Coming Soon" wedding website built with Next.js (App Router), TypeScript, and Tailwind CSS, designed for guests opening the link from WhatsApp and ready to grow into full `/schedule`, `/rsvp`, and `/gallery` pages later.

## Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 with CSS variable theme tokens (`prefers-color-scheme` light & dark modes)
- **Fonts:** `Cormorant Garamond` (heading serif), `Poppins` (body sans), and `Teko` (Marathi text) via `next/font/google`
- **Languages:** English (`en`) and Marathi (`mr`) selector (`LanguageSwitcher`) backed by `src/config/wedding.ts` (`?lang=mr` supported)
- **Social Sharing & Icons:** Dynamic `ImageResponse` Open Graph (`src/app/opengraph-image.tsx`), Twitter (`src/app/twitter-image.tsx`), and monogram favicon/Apple icons (`src/app/icon.png`, `src/app/apple-icon.png`)
- **Deploy Target:** Vercel

## Project Structure

```text
src/
├── app/
│   ├── api/notify/route.ts    # POST endpoint validating name + WhatsApp/email
│   ├── apple-icon.png         # 180x180 monogram touch icon
│   ├── globals.css            # Theme tokens ([BACKGROUND], [PRIMARY], [ACCENT]) & animations
│   ├── icon.png               # 512x512 monogram favicon
│   ├── layout.tsx             # Fonts, metadata, viewport, canonical URL
│   ├── opengraph-image.tsx    # 1200x630 Open Graph preview image
│   ├── page.tsx               # Single "/" coming-soon route
│   └── twitter-image.tsx      # 1200x630 Twitter card preview image
├── components/
│   ├── Background.tsx         # Atmospheric gradient mesh & particle backdrop
│   ├── BackgroundMusic.tsx    # Looping background music player with mute toggle
│   ├── Footer.tsx             # Minimal footer with #Shanket
│   ├── Hero.tsx               # Full-screen hero + monogram + Coming Soon copy
│   ├── LanguageProvider.tsx   # English / Marathi locale state & persistence
│   ├── LanguageSwitcher.tsx   # English / मराठी toggle
│   ├── NotifyForm.tsx         # Guest notify form with thank-you state
│   ├── ParticleCanvas.tsx     # Interactive golden/crimson canvas sparkles
│   ├── ThemeProvider.tsx      # Light / Dark mode state & persistence
│   └── ThemeSwitcher.tsx      # Light / Dark mode toggle
├── config/
│   └── wedding.ts             # Single source of truth (EN & MR copy, dates, venue, flags, SEO)
└── lib/
    ├── social-image.tsx       # Shared 1200x630 ImageResponse renderer
    └── validation.ts          # Shared client + server validation for notify form
```

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in your values when ready:

   ```bash
   cp .env.example .env.local
   ```

3. Run the development server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. Verify linting and a production build:

   ```bash
   npm run lint
   npm run build
   ```

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new).
3. In **Project Settings → Environment Variables**, add:
   - `NEXT_PUBLIC_SITE_URL` — your production domain (e.g. `https://shanket.wedding`)
   - `GOOGLE_SHEETS_WEBHOOK_URL` *(optional)* — your Google Apps Script / webhook endpoint once connected
4. Click **Deploy**. Vercel automatically detects Next.js and builds with zero extra configuration.

---

## What to Fill In Before Launch

- **1. Color Palette (`src/app/globals.css`)**
  Replace the placeholder `[BACKGROUND]`, `[PRIMARY]`, and `[ACCENT]` CSS variables for both light mode (`:root`) and dark mode (`@media (prefers-color-scheme: dark)`), plus `themeColor` in `src/app/layout.tsx` if your canvas color changes.
- **2. Monogram (`src/components/Monogram.tsx`, `src/app/icon.tsx`, `src/app/apple-icon.tsx`)**
  The site currently uses a placeholder `S & S` emblem reading from `weddingConfig.monogram`. Swap the SVG in `src/components/Monogram.tsx` (and update `icon.tsx` / `apple-icon.tsx` / `src/lib/social-image.tsx`) once your custom wedding monogram is finalized.
- **3. Notify Storage (`src/app/api/notify/route.ts`)**
  Currently validates submissions and logs them to the server console unless `GOOGLE_SHEETS_WEBHOOK_URL` is set. Connect a Google Sheet (via Apps Script Web App or the Google Sheets API), Supabase, Airtable, or Resend at the `TODO` in `src/app/api/notify/route.ts`.
- **4. Domain & Canonical URL (`src/config/wedding.ts` & `.env.local` / Vercel)**
  Set `NEXT_PUBLIC_SITE_URL` in Vercel (or update `DEFAULT_SITE_URL` in `src/config/wedding.ts`) so `metadataBase`, `<link rel="canonical">`, and Open Graph URLs resolve to your real domain for WhatsApp link previews.
- **5. Confirmed Date & Venue (`src/config/wedding.ts`)**
  When dates and venue are locked in, updating `exactDate` (e.g. `"2027-03-14"`), `venue`, and feature flags (`showCountdown`, `showVenue`) in `src/config/wedding.ts` updates the site in one edit.
