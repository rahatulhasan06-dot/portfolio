# Rahat Ul Hassan — Creative Studio Portfolio (v7)

A multi-disciplinary portfolio engineered for **Md. Rahat Ul Hassan** — Video Editor, Graphic Designer, and Photographer.

Built with pure Vanilla Web technologies (semantic HTML5, modern modular CSS3, and tactile ES6 JavaScript) with **zero build step or framework dependencies**.

---

## 🗂️ File Directory & Architecture

```text
actual final/
├── index.html          # Main Homepage & Hardware Console Gateway
├── disciplines.html    # Dedicated Disciplines Gateway & Creative Realms Hub
├── video.html          # Realm 01: Video Editing Studio Console
├── graphics.html       # Realm 02: Swiss Neo-Brutalist Graphic Design Canvas
├── photo.html          # Realm 03: 35mm Retro Analog Darkroom Archive
├── work.html           # Comprehensive Archive of Curated Projects
├── project.html        # Detailed Case Study Template ("Creator Content System")
├── about.html          # Bio, Philosophy, and Studio Hardware Plaque
├── contact.html        # Booking Channels & Social Transmitters
├── preview.html        # Interactive Single-Page Preview Suite
│
├── style.css           # Master Stylesheet (Consolidated, Indexed & Sectioned)
├── photo-style.css     # Dedicated Darkroom Stylesheet for photo.html
├── script.js           # Core Hardware Controller & Multi-Page Navigation Engine
├── photo-script.js     # Photography Page JS — Mobile Menu, Scroll Reveal, Photo-Card Push Interaction & Realm Transitions
│
└── assets/             # Curated Media & Imagery
    ├── creator-content.jpg
    ├── graphic-design.jpg
    ├── motion-type.jpg
    ├── color-finish.jpg
    ├── photo-retro.jpg
    └── profile.jpg
```

---

## 🎨 The "Three Realms" Design System

The portfolio is structured around a central concept: **Three Mediums, Three Dedicated Visual Worlds**.

| Realm | Page | Visual Aesthetic | Signature Elements | Primary Accent |
| :--- | :--- | :--- | :--- | :--- |
| **01 // Video** | `video.html` | Skeuomorphic Broadcast Console | Rack screws, CRT screen scanlines, audio VU meters, REC tally LEDs | Lime (`#c8ff2e`) |
| **02 // Design** | `graphics.html` | Swiss Editorial & Vector Grid | Neo-brutalist borders, corner crop marks, CMYK chips, artboard coordinates | Cobalt (`#0044ff`) |
| **03 // Photo** | `photo.html` | 35mm Analog Darkroom Archive | Vintage warm paper, film sprocket holes, EXIF metadata, contact sheet frames | Crimson (`#8f2f25`) |

---

## 🎨 Master Stylesheet Architecture (`style.css`)

The CSS follows a modular, indexed hierarchy:

| Section | Identifier | Purpose |
| :--- | :--- | :--- |
| **`[SEC-01]`** | CSS Custom Properties | Master palette, elevations, typography & border radiuses |
| **`[SEC-02]`** | Reset & Ergonomics | Box model, typography smoothing, tap highlight suppression |
| **`[SEC-03]`** | Dot-Grid Texture Matrix | Fixed hardware-grade subtle dot matrix pattern overlay |
| **`[SEC-04]`** | Floating Hardware Header | Frosted chassis navigation bar with real-time status pill |
| **`[SEC-05]`** | Tactile Skeuomorphic Buttons | Multi-layered chassis buttons with mechanical click dynamics |
| **`[SEC-06]`** | Typography & Hero Console | Monospace technical tags, hero headings, status readouts |
| **`[SEC-07]`** | Discipline Switchboard | Interactive 3-way realm toggle with physical latch feedback |
| **`[SEC-08]`** | Three Realms Gateways | Base `.world-card`, plus Video, Design & Photo cards on homepage |
| **`[SEC-09]`** | Persistent Realm Header | Fixed 72px console header, `.realm-back-btn`, `.realm-tabs-bar` |
| **`[SEC-10]`** | Graphic Design Realm | `.swiss-header`, `.swiss-grid-box` editorial cards |
| **`[SEC-11]`** | Sub-Pages & Templates | `.page-hero`, `.feature-case`, `.project-card`, `.social-grid` |
| **`[SEC-12]`** | Footer Console | `footer`, `.footer-inner`, hardware build badge |
| **`[SEC-13]`** | Push-In / Latch System | Reference to mechanical hover & right-click locked states |
| **`[SEC-14]`** | Native View Transitions | Native cross-document `@view-transition` for seamless navigation |
| **`[SEC-15]`** | Animations & Scroll Reveal | `.reveal` and `.visible` intersection observer triggers |
| **`[SEC-16]`** | Responsive Media Queries | Consolidated cascade: `1024px` → `960px` → `768px` → `480px` → `400px` |
| **`[SEC-17]`** | Accessibility | High-contrast focus rings and `prefers-reduced-motion` |

---

## ⚡ JavaScript Architecture (`script.js`)

The JavaScript engine controls tactile ergonomics and page navigation without heavy external libraries:

1. **Mechanical Push-In & Latch Controller (`[MODULE 01]`)**:
   * **Hover / Pointer**: Elements depress slightly into their chassis (`translateY(2px)`).
   * **Desktop (Right-Click)**: Right-clicking any button, card, or switch latches it down (`.pushed-in` state).
   * **Mobile (Long-Press 400ms)**: Holding an element for 400ms latches it into place and fires subtle haptic feedback (`navigator.vibrate`).
2. **Mobile Navigation Drawer (`[MODULE 03]`)**:
   * Hamburger toggle button with smooth frosted backdrop blur and auto-close on resize or link tap.
3. **Scroll-Reveal System (`[MODULE 04]`)**:
   * Lightweight `IntersectionObserver` smoothly fades in elements marked with `.reveal`.
4. **Active Navigation ScrollSpy (`[MODULE 07]`)**:
   * Tracks scroll position on the homepage to automatically toggle the active indicator between **Home** and **Disciplines**.

---

## 🛠️ Designer's How-To Guide

### 1. How to Add a New Project Card (in `work.html`)
Duplicate any `.project-card` block inside `.project-grid`:
```html
<a class="project-card reveal" href="project.html">
  <div class="project-image-wrap">
    <img src="assets/your-thumbnail.jpg" alt="Project Title" loading="lazy">
    <span class="project-tag">MOTION / EDITING</span>
  </div>
  <div class="project-body">
    <div class="meta">PREMIERE PRO · AFTER EFFECTS</div>
    <h3>Your Project Title</h3>
    <p>Short 1-2 sentence description of the workflow and client results.</p>
  </div>
</a>
```

### 2. How to Adjust Colors & Tokens
Open `style.css` at `[SEC-01]` (lines 10–55):
* Change `--lime: #c8ff2e` to adjust the primary video studio accent.
* Change `--chassis-bg: #0b0d10` to adjust the site-wide dark metal background.
* Change `--text-main: #eef1f5` to adjust body text tone.

### 3. How to Update Social Links & Contact
Open `contact.html` lines 50–110 to edit WhatsApp, Facebook, Instagram, or email targets.

---

## 🚀 Deployment

Because this site is built purely with standard HTML5, CSS3, and JavaScript, it can be deployed instantly to any web host:
* **Vercel / Netlify / Cloudflare Pages**: Drag and drop the `actual final` directory or push to a GitHub repository.
* **GitHub Pages**: Set the deployment root to the directory containing `index.html`.
* **Standard Apache / Nginx Server**: Upload all files to your `public_html` directory.
