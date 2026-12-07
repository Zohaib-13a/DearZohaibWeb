# DearZohaibWeb

**Zero-dependency Liquid Glass developer portfolio, interactive 3D showcase, and client studio PWA for Muhammad Zohaib (DearZohaib.com).**

![Version](https://img.shields.io/badge/Version-v3.0-111114?style=for-the-badge)
![Platform](https://img.shields.io/badge/Platform-Web%20%7C%20PWA-0284c7?style=for-the-badge&logo=googlechrome&logoColor=white)
![Language](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20Vanilla%20JS-f7df1e?style=for-the-badge&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-All%20Rights%20Reserved-52525b?style=for-the-badge)

---

## Download & Access

No standalone release packages are published yet. You can download the complete static web bundle directly or view the Releases page for future tagged builds:

[![Download Source (ZIP)](https://img.shields.io/badge/Download%20Source%20(ZIP)-main-0f172a?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Zohaib-13a/DearZohaibWeb/archive/refs/heads/main.zip)
[![View Releases](https://img.shields.io/badge/GitHub%20Releases-Check%20Builds-2563eb?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Zohaib-13a/DearZohaibWeb/releases)
[![Live Site](https://img.shields.io/badge/Live%20Website-DearZohaib.com-059669?style=for-the-badge&logo=vercel&logoColor=white)](https://dearzohaib.com)

> **Note:** Because this is a zero-build static web application, extracting the ZIP archive or cloning the repository gives you the ready-to-serve production site immediately—no bundler or compile step is required.

---

## About & Purpose

**DearZohaibWeb** powers [DearZohaib.com](https://dearzohaib.com), the personal brand hub, engineering portfolio, and client inquiry studio for **Muhammad Zohaib**.

Most developer portfolios rely on heavy JavaScript frameworks, slow third-party animation bundles, and rigid single-theme layouts. DearZohaibWeb solves this by delivering an ultra-responsive, installable Progressive Web App written in pure HTML, CSS, and vanilla JavaScript—featuring custom 3D CSS choreography, a canvas-rendered interactive globe, live GitHub repository synchronization, and an integrated project brief builder that converts visitor intent directly into structured WhatsApp or Fiverr inquiries.

---

## Features & Capabilities

- **Dual Dark/Light Appearance Studio (6 Palettes):** Switch seamlessly between **Obsidian Mono**, **Midnight Sapphire**, **Emerald Cyber**, **Champagne Noir**, **Royal Amethyst**, and **Crimson Velvet** in both Dark and Light modes. Preferences persist in `localStorage` (`dz_palette`, `dz_mode`) and synchronize dynamically with `<meta name="theme-color">` and the 3D canvas renderer.
- **Scroll-Pinned CSS-3D Hero Stage:** Includes a `DZ | DZ` split-curtain monogram reveal, a clickable 6-step navigation rail, a theme-reactive 3D titanium laptop scene, 4 emerging Liquid Glass capability cards, and `prefers-reduced-motion` accessibility support.
- **Interactive 4-Module Services Preview Stage:** Animated inline SVG scenes with hover, tap, quick-tab switching, and auto-cycling across four core services:
  1. Native Android Apps (`Kotlin`, `Jetpack Compose`, `Shizuku`)
  2. Cross-Platform Mobile Apps (`React Native`, `Expo Router`, `Appwrite`, `Firebase`)
  3. Non-Rooted Android Automation (`Shizuku`, `Termux`, `Tasker`, `ADB`)
  4. Password-Free Organic Social Media Growth
- **Inside the Studio (Project Explorer & Live GitHub Sync):** Filterable project board (`All`, `Android / Kotlin`, `React Native`, `Tools & Ventures`), real-time keyword search, an interactive **Liquid Glass Project Detail Modal** with highlight lists and copy-details action, and live syncing with the public GitHub API (`api.github.com/users/Zohaib-13a/repos`).
- **Palette-Synced 3D Canvas Globe & Telemetry HUD:** Custom `<canvas>` globe that zooms into Liaquatpur, Punjab, Pakistan (`28.9394° N, 70.9487° E`) with live altitude/coordinate readouts and an isometric studio skyline tinted to the active palette.
- **Interactive Quick Brief Builder:** Lets prospective clients select a focus area, timeline, and optional note to automatically compose a pre-filled WhatsApp message, paired with one-click copy chips (phone/email), frosted toast notifications, and a floating Quick Dock.
- **Installable PWA & SEO Metadata:** Ships with `manifest.webmanifest`, inline SVG favicon/maskable icon, and complete Open Graph / Twitter Card tags.

---

## Tech Stack & Project Structure

| Layer | Technology |
| :--- | :--- |
| **Markup & Metadata** | Semantic HTML5, inline SVG animations, Open Graph & PWA `manifest.webmanifest` |
| **Styling & Motion** | Pure CSS3 custom properties, glassmorphism (`backdrop-filter`), CSS 3D transforms, Google Fonts (`Fraunces`, `Manrope`) |
| **Interactivity & 3D** | Vanilla ES6+ JavaScript, HTML5 Canvas 2D (3D globe & isometric skyline), IntersectionObserver, GitHub REST API |
| **Build Tooling** | None required (zero dependencies, static hosting ready) |

```text
DearZohaibWeb/
├── index.html             # Full page markup, SVG service scenes, modals, and PWA/SEO tags
├── config.js              # Centralized brand identity, 6 dual palettes, services, projects & contact config
├── styles.css             # Liquid Glass design system, dark/light theme tokens, 3D stage & responsive layout
├── app.js                 # Theme studio, scroll choreography, 3D stage, GitHub sync, brief builder & canvas globe
├── manifest.webmanifest   # Progressive Web App manifest and maskable DZ icon
└── README.md              # Project documentation
```

---

## Installation Guide

### Option A: End-User / Static Hosting Deploy

1. Click **Download Source (ZIP)** above (or visit [Releases](https://github.com/Zohaib-13a/DearZohaibWeb/releases)) and extract the archive.
2. Upload the extracted files (`index.html`, `config.js`, `styles.css`, `app.js`, `manifest.webmanifest`) directly to any static host such as **GitHub Pages**, **Cloudflare Pages**, **Netlify**, or **Vercel**.
3. To install as a standalone app on mobile or desktop, open the hosted URL in Chrome, Edge, or Safari and select **Add to Home Screen / Install App**.

### Option B: Local Developer Setup

**Prerequisites:** Git and any lightweight static HTTP server (Python 3, Node `npx serve`, or VS Code Live Server).

```bash
# 1. Clone the repository
git clone https://github.com/Zohaib-13a/DearZohaibWeb.git
cd DearZohaibWeb

# 2. Start a local static server (choose one)
python3 -m http.server 8080
# or: npx serve .

# 3. Open in your browser
# http://localhost:8080
```

---

## Usage Guide

1. **Explore the Hero Stage:** Scroll down (or click the 6-step vertical dot rail) to open the `DZ | DZ` curtain reveal and step through the 3D showcase panels.
2. **Customize the Theme:** Click the **Sun/Moon** pill in the top bar for instant Dark/Light switching, or click **Themes** to open the **Appearance Studio** popover and pick from all 6 dual palettes.
3. **Preview Services:** Hover or tap any service card—or use the `01 Native`–`04 Grow` quick-tabs—to animate the corresponding SVG preview scene.
4. **Browse & Inspect Projects:** Use the category filter pills or search input in **Inside the Studio** to filter projects by name, language, or tag. Click any project card to open the **Project Detail Modal** with highlights, direct links, and a **Copy Details** button.
5. **Send a Structured Inquiry:** Scroll to **Direct Contact**, select your **Focus** and **Timeline** pills, optionally enter a short brief or profile link, and click **Message on WhatsApp** to launch a pre-filled chat.
6. **Customize Brand Data:** Edit `window.SITE_CONFIG` inside `config.js` to update contact links, location coordinates, palettes, services, or featured repositories without touching `app.js` or `index.html`.

---

## Contributing & License

Contributions, bug reports, and UI suggestions are welcome via issues or pull requests.

**License:** © 2026 Muhammad Zohaib (`DearZohaib.com`). All rights reserved.
