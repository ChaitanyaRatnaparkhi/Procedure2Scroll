# Procedure 2 Scroll – Pixel-Perfect UI

This project implements the **“Procedure 2 Scroll”** design as a **static, pixel-perfect page** using **Astro**, **SolidJS**, and **Tailwind CSS**, with Astro Islands integration.

The implementation strictly follows the provided design specifications, including layout dimensions, spacing, typography, colors, and scroll behavior.

---

## 🧩 Tech Stack

- **Astro** – Static site framework
- **SolidJS** – Component implementation (Astro Islands)
- **Tailwind CSS** – Utility-first styling for pixel accuracy
- **TypeScript** – Type safety
- **Vercel** – Deployment

---

## 📐 Design Fidelity

- Fixed outer frame: **834 × 711**
- Scrollable content area inside the frame
- Exact padding, gap, and spacing values
- Font: **Inter**
- Pixel-accurate avatars and icons
- Vertical scrolling only (horizontal overflow disabled)
- Layout behavior matches the provided Figma design

All dimensions, spacing, and visual elements were validated against the supplied design and SVG export.

---

## 🚀 Live Demo

**Live URL:**
👉 _Add your Vercel deployment URL here_

---

## 📂 Project Structure

```
/
├─ src/
│  ├─ components/
│  │  └─ Procedure2Scroll.tsx
│  ├─ layouts/
│  │  └─ BaseLayout.astro
│  └─ pages/
│     └─ index.astro
├─ public/
│  ├─ icons/
│  └─ avatars/
├─ tailwind.config.cjs
├─ astro.config.mjs
└─ package.json
```

---

## ▶️ Run Locally

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

Open: `http://localhost:4321`

---

## 🏗 Build for Production

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## 📦 Deployment

The project is deployed on **Vercel**.

Astro is auto-detected with:

- **Build command:** `npm run build`
- **Output directory:** `dist`

---

## 🔍 Rendering & Platform Considerations

While the layout strictly follows the provided design specifications, there are minor rendering differences between **Figma preview** and **browser-based rendering** due to how each platform handles scrolling and clipping:

- The outer frame height is fixed at **834 × 711**, with inner content scrolling vertically.
- In Figma, rounded corners visually indicate additional off-screen content; in browsers, this effect is handled via `overflow` behavior and does not dynamically change corner radius during scroll.
- Text clipping and line wrapping can differ slightly between Figma’s canvas renderer and the browser’s font engine, even when font family, size, and line-height are matched.

These differences do not affect layout accuracy or usability and reflect standard browser rendering behavior. This approach mirrors how such UI would be implemented in a real production environment.

---

## 📝 Notes

- No third-party UI component libraries were used.
- Styling r
