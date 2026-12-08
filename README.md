# THE WORLD OF NIKKSS

> *"Not just a portfolio. A world of ideas, creativity and possibilities."*
> **Curious Mind. Creative Soul. Limitless Dreams.**

An experimental, dark, single-page 3D personal experience for **Nikita Yadav (Nikkss)** built with React, TypeScript, Vite, Three.js (`GLTFLoader` + `DRACOLoader` ready), GSAP (`ScrollTrigger` + `ScrollToPlugin`), and a secure Express + Resend backend.

---

## Architecture Overview

```text
├── public/
│   ├── images/                     # Modular original photographs
│   │   ├── nikita-portrait.jpeg    # Primary profile photograph
│   │   └── nikita-full.jpeg        # Optional editorial photograph (About)
│   ├── models/                     # Drop custom .glb / .gltf models here
│   └── assets/                     # Project & visual placeholders
├── server/
│   ├── index.ts                    # Express entry point (API + production static server)
│   ├── contactApp.ts               # Express app factory (/api/health, /api/contact)
│   ├── emailService.ts             # Resend SDK email delivery
│   ├── validation.ts               # Input validation, HTML escaping & honeypot check
│   ├── rateLimiter.ts              # Sliding-window IP rate limiter (5 req / 15 min)
│   └── __tests__/contact.test.ts   # Automated API integration tests
├── src/
│   ├── data/worldConfig.ts         # Central config for modular photos, 3D model, links
│   ├── components/
│   │   ├── three/                  # WebGL scene, spline camera, GLTF/GLB loader
│   │   ├── common/ModularPortrait.tsx
│   │   ├── hud/                    # Technical HUD header, index, reticle cursor
│   │   └── chapters/               # One-scroll sections (#home .. #contact)
│   ├── services/contactService.ts  # Frontend POST /api/contact client
│   └── styles/global.css           # Dark obsidian & acid-yellow HUD design tokens
└── .env.example                    # Environment variable template
```

---

## 1. Environment Variable Setup

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Fill in your values in `.env`:
- `PORT=3001` — Backend API port.
- `ALLOWED_ORIGIN=http://localhost:5173` — Allowed CORS origin(s) for production.
- `RESEND_API_KEY=` — Server-only Resend API key (`re_...`). **Never prefix with `VITE_`.**
- `CONTACT_RECIPIENT_EMAIL=` — Your real inbox address where messages should be delivered.
- `CONTACT_FROM_EMAIL=` — Sender address verified in Resend (use `Portfolio Contact <onboarding@resend.dev>` for initial sandbox testing, or your verified domain email in production).
- `VITE_PUBLIC_CONTACT_EMAIL=` — Optional public email shown as a clickable `mailto:` link in Chapter 08 (leave empty to hide until ready).

---

## 2. Resend Email Service Setup

1. Create a free account at [resend.com](https://resend.com).
2. Generate an API key in **API Keys** and paste it into `RESEND_API_KEY` inside `.env`.
3. While testing before adding a custom domain, set:
   - `CONTACT_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>`
   - `CONTACT_RECIPIENT_EMAIL=<the email address registered with your Resend account>`
4. For production with any recipient address, verify your domain inside Resend (**Domains → Add Domain**) and update `CONTACT_FROM_EMAIL` to your verified domain address (e.g., `Nikita Yadav <hello@yourdomain.com>`).

---

## 3. Local Development & Production Commands

### Install Dependencies
```bash
npm install
```

### Run Frontend + Backend Together (Recommended)
```bash
npm run dev
```
- Frontend (Vite): `http://localhost:5173` (proxies `/api/*` to port `3001`)
- Backend (Express API): `http://localhost:3001`

### Run Typechecks & Backend API Tests
```bash
npm run typecheck
npm run test:api
```

### Production Build & Full-Stack Start
```bash
npm run build
npm start
```
In production mode (`npm start`), Express serves both the compiled static frontend (`dist/`) and `/api/contact` on `PORT` (`3001` by default).

---

## 4. Custom 3D Model Integration (GLB / GLTF)

1. Place your `.glb` or `.gltf` file inside `public/models/` (for example, `public/models/nikkss-core.glb`).
2. Update `model3D` in `src/data/worldConfig.ts`:
   ```ts
   model3D: {
     url: '/models/nikkss-core.glb',
     useDraco: false,
     dracoDecoderPath: 'https://www.gstatic.com/draco/versioned/decoders/1.5.7/',
     targetSize: 3.1,
   }
   ```
3. Until a custom model path is provided, the scene displays an abstract brushed-titanium & acid-yellow kinetic sculpture with interactive drag rotation, pointer parallax, and scroll-controlled camera/lighting transitions.

---

## 5. Modular Personal Photographs

Both photographs are controlled solely through `profile.media` in `src/data/worldConfig.ts`:
- `primaryPortrait`: Hero profile image (`/images/nikita-portrait.jpeg`)
- `secondaryPortrait`: Optional About portrait (`/images/nikita-full.jpeg`)

Set `enabled: false` on either entry in `worldConfig.ts` to remove it cleanly without broken layouts or dead image elements.
