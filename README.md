# M.V Ashika Reddy — Cinematic 3D Portfolio Website

A premium, interactive, dark navy / black / gold / emerald cinematic portfolio built with **React**, **Vite**, **Tailwind CSS**, **Three.js / React Three Fiber / Drei**, **Framer Motion**, and **GSAP ScrollTrigger**.

## Highlights

- **Opening Cinematic Scene & Live 3D Stage (`CinematicCanvas.jsx` + `IntroOverlay.jsx`)**:
  - Preserves **Ashika Reddy's real identity** using her uploaded photographs (`public/images/ashika-fullbody-real.jpg` -> seamlessly feathered `public/images/ashika-stage-hero.png` and `public/images/ashika-portrait-real.jpg`).
  - Smooth walk-in entrance with natural cadence, volumetric warm-gold & emerald spotlights, reflective runway grid, floating bokeh dust particles, neural constellation, mouse parallax camera rig, and a **Replay Intro** / **Skip Intro** control.
  - **Optional Rigged 3D GLB Avatar Slot**: Place a custom photorealistic rigged `.glb` walking avatar created from your photograph at `public/models/ashika.glb` and the app automatically detects and animates it via `useGLTF` + `useAnimations` (looking for a walking clip first).
- **Hero Section**: Exact intro copy (`Hi, I'm Ashika Reddy`), AI/ML & Full-Stack headline, quote, glowing CTAs (`View My Projects`, `Explore My Portfolio`, `Contact Me`), and academic highlights (`9.77/10 CGPA`).
- **About Me**: Authentic studio portrait, Computer Science bio, AI/ML/Full-Stack/Data/Cybersecurity pillars, Cambridge Linguaskill B1 & Group Captain leadership credentials.
- **Interactive Skills**: Category-filterable radial mastery cards for all 14 core skills (`Python`, `Java`, `SQL`, `Django`, `PostgreSQL`, `HTML`, `CSS`, `JavaScript`, `REST APIs`, `Machine Learning`, `Data Analysis`, `EDA`, `Generative AI`, `GitHub`) plus ecosystem tags.
- **Projects (3D Tilt Cards + Live Animated UI Previews + Detail Modal)**:
  1. **VIYYALAVARI VINDHU** — AI-Powered Restaurant Management System (Django, PostgreSQL, Gemini AI, Random Forest ML forecasting)
  2. **RecruitAI** — AI-Powered Resume Screening Platform (Django, PostgreSQL, Celery, Redis, Google Gemini API)
  3. **GigShield AI** — AI-Driven Insurance Platform for Delivery Workers (**Role: Frontend Developer**)
- **Learning Journey**: GSAP ScrollTrigger-animated vertical glowing timeline spanning KL University, Narayana IIT College, Narayana School, GradsKey DSA, Calibo AI Academy, MANTHAN Hackathon, Leadership, and 2026 builds.
- **Contact Section**: Validated interactive contact form with instant email-client draft fallback, direct email/phone, LinkedIn, GitHub, LeetCode, and CodeChef.

## Setup & Run Instructions

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

> **Windows PowerShell tip:** If `npm` is blocked by execution policy, use `npm.cmd install` and `npm.cmd run dev`.

## Optional: Swapping in a Rigged 3D Walking `.glb` Model

Because creating a true rigged photorealistic 3D human head/body from a single image requires specialized 3D reconstruction tooling (e.g., **Tripo AI**, **Meshy**, **Avatar SDK**, or **Blender + Mixamo**), the site ships with your **real uploaded photographs** seamlessly integrated into the live Three.js stage so your exact face, glasses, bindi, hair, and black business suit are 100% preserved.

If you later export a rigged photorealistic walking character:
1. Save it as `public/models/ashika.glb` (with a `Walk` animation clip embedded).
2. Restart/refresh the app — `CinematicCanvas.jsx` automatically loads and plays it inside the same spotlight runway!
