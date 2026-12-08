# THE WORLD OF NIKKSS

> *"Not just a portfolio. A world of ideas, creativity and possibilities."*
> **Curious Mind. Creative Soul. Limitless Dreams.**

An experimental, dark, single-page 3D digital identity for **Nikita Yadav (Nikkss)** built with React, TypeScript, Vite, Three.js (`NikitaAvatar` GLB + spatial 3D corridor), GSAP (`ScrollTrigger` + `ScrollToPlugin`), Express + Vercel Serverless API routes, and Resend email delivery.

---

## Architecture Overview

```text
├── api/                            # Vercel Serverless Functions (/api/contact, /api/health)
├── server/                         # Local Express server + shared validation, rate limit & Resend service
├── public/
│   ├── models/nikita-avatar.glb    # Custom GLB 3D avatar (Action.004 animated)
│   ├── images/                     # Modular personal photographs
│   └── assets/                     # Project placeholders & favicon
├── src/
│   ├── components/three/           # NikitaAvatar.tsx, UniverseCanvas.tsx, modelLoader.ts
│   ├── components/common/          # ModularPortrait.tsx
│   ├── components/hud/             # Technical HUD nav, index, reticle cursor, boot curtain
│   ├── components/chapters/        # Single-page scroll sections (#home .. #contact)
│   └── data/worldConfig.ts         # Central config for 3D model, modular photos, links & email
├── vercel.json                     # Vercel build & static model cache configuration
└── .env.example                    # Environment variable template
```

---

## 1. Environment Variables (Local & Vercel)

Copy `.env.example` to `.env` for local backend email testing:
```bash
cp .env.example .env
```

Set these environment variables locally (`.env`) and in **Vercel → Project Settings → Environment Variables**:
- `RESEND_API_KEY` — Your Resend API key (`re_...`). **Server-only; never prefix with `VITE_`.**
- `CONTACT_RECIPIENT_EMAIL` — `nydostt@gmail.com`
- `CONTACT_FROM_EMAIL` — Verified sender in Resend (e.g. `Portfolio Contact <onboarding@resend.dev>` for initial Resend sandbox testing, or a verified domain address for production).
- `VITE_PUBLIC_CONTACT_EMAIL` — `nydostt@gmail.com`

---

## 2. Resend Email Setup

1. Sign in at [resend.com](https://resend.com) and create an API key.
2. Add `RESEND_API_KEY`, `CONTACT_RECIPIENT_EMAIL=nydostt@gmail.com`, and `CONTACT_FROM_EMAIL` in `.env` (local) and in Vercel Environment Variables (production).
3. Note: Resend's sandbox sender (`onboarding@resend.dev`) only delivers to the email address that owns the Resend account until you verify a custom sending domain under **Domains** in Resend.
4. Direct `mailto:nydostt@gmail.com` links (`HIRE ME` / `EMAIL ME`) remain functional regardless of API configuration.

---

## 3. Local Development, Testing & Build Commands

```bash
# Install dependencies
npm install

# Run both Express backend (port 3001) and Vite frontend (port 5173)
npm run dev

# Run TypeScript checks (frontend + server + api)
npm run typecheck

# Run backend API integration tests (validation, honeypot, rate-limit, 503 unconfigured check)
npm run test:api

# Create production build (dist/)
npm run build

# Run production full-stack server locally
npm start
```

---

## 4. Custom 3D Model & Modular Photos

- **3D Avatar**: Placed at `public/models/nikita-avatar.glb` and configured in `worldConfig.ts` (`model3D.url`). Plays `Action.004` seamlessly with `LoopPingPong`, supports drag-to-rotate, pointer tilt, scroll motion, and pauses via `IntersectionObserver` when scrolled out of view.
- **Modular Photos**: Configured in `worldConfig.ts` (`profile.media.primaryPortrait` & `profile.media.secondaryPortrait`). Toggle `enabled: false` on either photo to remove it cleanly without breaking any layout.
