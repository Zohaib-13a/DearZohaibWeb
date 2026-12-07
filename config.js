/**
 * DearZohaib v3.0 — Centralized Brand, Dual Dark/Light Palette Studio,
 * Project Deep-Dives, Quick Brief Builder & Repository Config
 * Founder: Muhammad Zohaib (https://dearzohaib.com)
 */
window.SITE_CONFIG = {
  brandName: "DearZohaib",
  monogram: "DZ",
  founderName: "Muhammad Zohaib",
  domain: "https://dearzohaib.com",
  domainDisplay: "DearZohaib.com",
  eyebrow: "Muhammad Zohaib · DearZohaib.com",
  tagline: "Design. Build. Grow.",
  copyrightYear: "2026",

  defaultPalette: "obsidian-mono",
  defaultMode: "dark",

  // 6 Full-Site Dual (Dark + Light) Liquid Glass Palettes
  palettes: [
    {
      id: "obsidian-mono",
      name: "Obsidian Mono",
      tagline: "Titanium carbon & platinum",
      swatches: { dark: ["#08080a", "#f4f4f6"], light: ["#f3f5f8", "#18181b"] },
      canvas: {
        dark: {
          bg: "#070709", globeTop: "#25252e", globeBot: "#0d0d12", atmo: "rgba(255,255,255,.22)",
          stroke: "rgba(255,255,255,.30)", halo: "rgba(255,255,255,.30)", dotBase: "#a1a1b0", dotHot: "#ffffff",
          marker: "#ffffff", label: "#f4f4f6", padFill: "rgba(255,255,255,.14)",
          podium: ["#353540", "#454552", "#525260"], tower: ["#22222a", "#2c2c36", "#383844"],
          cap: ["#25252e", "#32323d", "#484856"], winLit: "#e4e4ec", winDim: "#1b1b22",
          signBg: "#f4f4f6", signText: "#09090b", signGlow: "#ffffff", doorAccent: "#d4d4dc",
          citySideA: "#121217", citySideB: "#1a1a22", cityTop: "#21212a", cityLot: "rgba(255,255,255,.06)",
          cityStroke: "rgba(255,255,255,.20)", pinFill: "#ffffff", pinHole: "#09090b", noteSub: "#d4d4dc"
        },
        light: {
          bg: "#eef0f4", globeTop: "#ffffff", globeBot: "#dce1ea", atmo: "rgba(24,24,27,.14)",
          stroke: "rgba(24,24,27,.26)", halo: "rgba(24,24,27,.14)", dotBase: "#71717a", dotHot: "#18181b",
          marker: "#18181b", label: "#111114", padFill: "rgba(24,24,27,.10)",
          podium: ["#cbd2de", "#dde2ec", "#eef1f6"], tower: ["#b7c0cf", "#c7cfdd", "#dce2ec"],
          cap: ["#9ca6b8", "#b5bfd0", "#cfd6e3"], winLit: "#18181b", winDim: "#dde2ec",
          signBg: "#18181b", signText: "#ffffff", signGlow: "rgba(24,24,27,.35)", doorAccent: "#52525b",
          citySideA: "#cfd5e0", citySideB: "#dde2eb", cityTop: "#f7f8fb", cityLot: "rgba(24,24,27,.06)",
          cityStroke: "rgba(24,24,27,.18)", pinFill: "#18181b", pinHole: "#ffffff", noteSub: "#3f3f46"
        }
      }
    },
    {
      id: "midnight-sapphire",
      name: "Midnight Sapphire",
      tagline: "Abyssal navy & electric sky",
      swatches: { dark: ["#060b14", "#38bdf8"], light: ["#eff6fc", "#0284c7"] },
      canvas: {
        dark: {
          bg: "#050a14", globeTop: "#142642", globeBot: "#081020", atmo: "rgba(56,189,248,.28)",
          stroke: "rgba(56,189,248,.38)", halo: "rgba(125,211,252,.34)", dotBase: "#5b89b8", dotHot: "#7dd3fc",
          marker: "#38bdf8", label: "#f0f9ff", padFill: "rgba(56,189,248,.16)",
          podium: ["#1d3557", "#274773", "#325a90"], tower: ["#13243d", "#1a3152", "#224069"],
          cap: ["#1b3252", "#264673", "#38bdf8"], winLit: "#7dd3fc", winDim: "#0f1e33",
          signBg: "#e0f2fe", signText: "#06101f", signGlow: "#38bdf8", doorAccent: "#38bdf8",
          citySideA: "#0c1626", citySideB: "#112036", cityTop: "#172b47", cityLot: "rgba(56,189,248,.08)",
          cityStroke: "rgba(125,211,252,.22)", pinFill: "#7dd3fc", pinHole: "#050a14", noteSub: "#bae6fd"
        },
        light: {
          bg: "#ecf4fb", globeTop: "#ffffff", globeBot: "#cfe3f5", atmo: "rgba(2,132,199,.18)",
          stroke: "rgba(2,132,199,.32)", halo: "rgba(2,132,199,.16)", dotBase: "#648cb0", dotHot: "#0369a1",
          marker: "#0284c7", label: "#0c1e35", padFill: "rgba(2,132,199,.12)",
          podium: ["#b8d7f0", "#cde4f6", "#e4f1fb"], tower: ["#9ec5e6", "#b6d5ef", "#d4e7f7"],
          cap: ["#7fb2dc", "#9dc4e5", "#0284c7"], winLit: "#0369a1", winDim: "#d8eaf8",
          signBg: "#0369a1", signText: "#ffffff", signGlow: "rgba(2,132,199,.35)", doorAccent: "#0284c7",
          citySideA: "#c5dcf0", citySideB: "#d6e7f6", cityTop: "#f7fbff", cityLot: "rgba(2,132,199,.08)",
          cityStroke: "rgba(2,132,199,.22)", pinFill: "#0284c7", pinHole: "#ffffff", noteSub: "#1e3a5f"
        }
      }
    },
    {
      id: "emerald-cyber",
      name: "Emerald Cyber",
      tagline: "Deep pine & terminal jade",
      swatches: { dark: ["#050d0a", "#34d399"], light: ["#eef8f3", "#059669"] },
      canvas: {
        dark: {
          bg: "#040b08", globeTop: "#112e23", globeBot: "#07140f", atmo: "rgba(52,211,153,.28)",
          stroke: "rgba(52,211,153,.38)", halo: "rgba(110,231,183,.34)", dotBase: "#4d8b74", dotHot: "#6ee7b7",
          marker: "#34d399", label: "#ecfdf5", padFill: "rgba(52,211,153,.16)",
          podium: ["#183e30", "#205240", "#2a6952"], tower: ["#102920", "#16382c", "#1e4a3a"],
          cap: ["#173b2e", "#225442", "#34d399"], winLit: "#6ee7b7", winDim: "#0c2019",
          signBg: "#d1fae5", signText: "#041a12", signGlow: "#34d399", doorAccent: "#34d399",
          citySideA: "#091812", citySideB: "#0f241c", cityTop: "#153227", cityLot: "rgba(52,211,153,.08)",
          cityStroke: "rgba(110,231,183,.22)", pinFill: "#6ee7b7", pinHole: "#040b08", noteSub: "#a7f3d0"
        },
        light: {
          bg: "#ecf7f2", globeTop: "#ffffff", globeBot: "#cbe7da", atmo: "rgba(5,150,105,.18)",
          stroke: "rgba(5,150,105,.32)", halo: "rgba(5,150,105,.16)", dotBase: "#578c77", dotHot: "#047857",
          marker: "#059669", label: "#07261c", padFill: "rgba(5,150,105,.12)",
          podium: ["#b3dfcc", "#c8eadb", "#e1f4ec"], tower: ["#96cfb7", "#b0decb", "#cfece0"],
          cap: ["#77bfa2", "#96cfb7", "#059669"], winLit: "#047857", winDim: "#d4efe3",
          signBg: "#047857", signText: "#ffffff", signGlow: "rgba(5,150,105,.35)", doorAccent: "#059669",
          citySideA: "#c2e2d4", citySideB: "#d4ece2", cityTop: "#f6fcfa", cityLot: "rgba(5,150,105,.08)",
          cityStroke: "rgba(5,150,105,.22)", pinFill: "#059669", pinHole: "#ffffff", noteSub: "#144736"
        }
      }
    },
    {
      id: "champagne-noir",
      name: "Champagne Noir",
      tagline: "Espresso onyx & warm gold",
      swatches: { dark: ["#100c09", "#e0bd7d"], light: ["#f8f3eb", "#b47822"] },
      canvas: {
        dark: {
          bg: "#0c0907", globeTop: "#332519", globeBot: "#15100b", atmo: "rgba(224,189,125,.28)",
          stroke: "rgba(224,189,125,.38)", halo: "rgba(243,234,217,.34)", dotBase: "#a88652", dotHot: "#f3ead9",
          marker: "#e0bd7d", label: "#f8f2e6", padFill: "rgba(205,161,91,.18)",
          podium: ["#54402c", "#695138", "#7d6245"], tower: ["#382a1d", "#473524", "#57422e"],
          cap: ["#463525", "#5a4530", "#e0bd7d"], winLit: "#e9b866", winDim: "#241a12",
          signBg: "#f3ead9", signText: "#14100c", signGlow: "#e0bd7d", doorAccent: "#cda15b",
          citySideA: "#1b140e", citySideB: "#241b13", cityTop: "#302419", cityLot: "rgba(205,161,91,.10)",
          cityStroke: "rgba(224,189,125,.24)", pinFill: "#f3ead9", pinHole: "#14100c", noteSub: "#e0bd7d"
        },
        light: {
          bg: "#f5efe6", globeTop: "#fffdf9", globeBot: "#e3d6c3", atmo: "rgba(180,120,34,.18)",
          stroke: "rgba(180,120,34,.32)", halo: "rgba(180,120,34,.16)", dotBase: "#9c8260", dotHot: "#8c5714",
          marker: "#b47822", label: "#24180d", padFill: "rgba(180,120,34,.12)",
          podium: ["#dccbb3", "#e8dbc8", "#f3ebe0"], tower: ["#cbb698", "#dac9b0", "#eae0d1"],
          cap: ["#b99f7c", "#ccb89c", "#b47822"], winLit: "#9a6318", winDim: "#ece3d5",
          signBg: "#8c5714", signText: "#ffffff", signGlow: "rgba(180,120,34,.35)", doorAccent: "#b47822",
          citySideA: "#dfd2bf", citySideB: "#eae0d1", cityTop: "#fdfaf5", cityLot: "rgba(180,120,34,.08)",
          cityStroke: "rgba(180,120,34,.22)", pinFill: "#9a6318", pinHole: "#ffffff", noteSub: "#573d1e"
        }
      }
    },
    {
      id: "royal-amethyst",
      name: "Royal Amethyst",
      tagline: "Midnight plum & iris glow",
      swatches: { dark: ["#0a0714", "#a78bfa"], light: ["#f4f1fb", "#7c3aed"] },
      canvas: {
        dark: {
          bg: "#080610", globeTop: "#271b45", globeBot: "#100b1e", atmo: "rgba(167,139,250,.28)",
          stroke: "rgba(167,139,250,.38)", halo: "rgba(196,181,253,.34)", dotBase: "#7f6aa8", dotHot: "#ddd6fe",
          marker: "#a78bfa", label: "#f5f3ff", padFill: "rgba(167,139,250,.18)",
          podium: ["#35255c", "#453175", "#563d8f"], tower: ["#22173d", "#2c1f4f", "#382863"],
          cap: ["#2e2052", "#3f2d6e", "#a78bfa"], winLit: "#c4b5fd", winDim: "#17102b",
          signBg: "#ede9fe", signText: "#130b26", signGlow: "#a78bfa", doorAccent: "#a78bfa",
          citySideA: "#130d24", citySideB: "#1b1333", cityTop: "#241942", cityLot: "rgba(167,139,250,.09)",
          cityStroke: "rgba(196,181,253,.24)", pinFill: "#ddd6fe", pinHole: "#0b0815", noteSub: "#c4b5fd"
        },
        light: {
          bg: "#f2effa", globeTop: "#ffffff", globeBot: "#dcd3f5", atmo: "rgba(124,58,237,.18)",
          stroke: "rgba(124,58,237,.32)", halo: "rgba(124,58,237,.16)", dotBase: "#7d6ba6", dotHot: "#6d28d9",
          marker: "#7c3aed", label: "#1d1136", padFill: "rgba(124,58,237,.12)",
          podium: ["#cfc2f0", "#ded5f6", "#eee9fb"], tower: ["#baa8ea", "#cdc0f2", "#e3dbf9"],
          cap: ["#a28ce3", "#baa9eb", "#7c3aed"], winLit: "#6d28d9", winDim: "#e6dff9",
          signBg: "#6d28d9", signText: "#ffffff", signGlow: "rgba(124,58,237,.35)", doorAccent: "#7c3aed",
          citySideA: "#d7cdf0", citySideB: "#e4ddf6", cityTop: "#faf8ff", cityLot: "rgba(124,58,237,.08)",
          cityStroke: "rgba(124,58,237,.22)", pinFill: "#7c3aed", pinHole: "#ffffff", noteSub: "#45297a"
        }
      }
    },
    {
      id: "crimson-velvet",
      name: "Crimson Velvet",
      tagline: "Garnet noir & coral rose",
      swatches: { dark: ["#12080c", "#fb7185"], light: ["#fbf2f4", "#e11d48"] },
      canvas: {
        dark: {
          bg: "#0e070a", globeTop: "#3b1925", globeBot: "#170a0f", atmo: "rgba(251,113,133,.28)",
          stroke: "rgba(251,113,133,.38)", halo: "rgba(253,164,175,.34)", dotBase: "#a86673", dotHot: "#ffe4e6",
          marker: "#fb7185", label: "#fff1f2", padFill: "rgba(251,113,133,.18)",
          podium: ["#542334", "#6b2d43", "#823852"], tower: ["#361621", "#471e2c", "#592638"],
          cap: ["#471e2d", "#5e283b", "#fb7185"], winLit: "#fda4af", winDim: "#260f17",
          signBg: "#ffe4e6", signText: "#210810", signGlow: "#fb7185", doorAccent: "#fb7185",
          citySideA: "#1c0b11", citySideB: "#261018", cityTop: "#331620", cityLot: "rgba(251,113,133,.09)",
          cityStroke: "rgba(253,164,175,.24)", pinFill: "#ffe4e6", pinHole: "#12090d", noteSub: "#fecdd3"
        },
        light: {
          bg: "#f9eff2", globeTop: "#ffffff", globeBot: "#f2cfd8", atmo: "rgba(225,29,72,.18)",
          stroke: "rgba(225,29,72,.30)", halo: "rgba(225,29,72,.15)", dotBase: "#a86776", dotHot: "#be123c",
          marker: "#e11d48", label: "#2b0d17", padFill: "rgba(225,29,72,.12)",
          podium: ["#ecbecb", "#f3d1db", "#fae6ec"], tower: ["#e2a3b5", "#ecbdca", "#f6dae2"],
          cap: ["#d6859c", "#e3a5b6", "#e11d48"], winLit: "#be123c", winDim: "#f7dfe6",
          signBg: "#be123c", signText: "#ffffff", signGlow: "rgba(225,29,72,.35)", doorAccent: "#e11d48",
          citySideA: "#eccad4", citySideB: "#f3dbe2", cityTop: "#fff8fa", cityLot: "rgba(225,29,72,.08)",
          cityStroke: "rgba(225,29,72,.22)", pinFill: "#e11d48", pinHole: "#ffffff", noteSub: "#6e2137"
        }
      }
    }
  ],

  contact: {
    whatsappDisplay: "+92 322 0237600",
    whatsappNumber: "923220237600",
    whatsappUrl: "https://wa.me/923220237600",
    whatsappPrefill: "Hi Zohaib, I'd like to discuss a mobile app, automation workflow, or organic growth project.",
    telUrl: "tel:+923220237600",
    email: "M.zohaibmughal13a@gmail.com",
    emailUrl: "mailto:M.zohaibmughal13a@gmail.com",
    githubUsername: "Zohaib-13a",
    githubUrl: "https://github.com/Zohaib-13a",
    githubApiUrl: "https://api.github.com/users/Zohaib-13a/repos?sort=updated&per_page=100",
    fiverrUsername: "zohaib13a",
    fiverrUrl: "https://www.fiverr.com/zohaib13a",
    storefrontName: "PremiumPhones.pk",
    storefrontUrl: "https://premiumphones.pk"
  },

  location: {
    eyebrow: "Based in Pakistan · Serving Clients Globally",
    title: "Liaquatpur, Punjab",
    label: "Liaquatpur, Punjab, Pakistan · Remote Worldwide",
    subtitle: "Operating remotely for clients across the US, UK, UAE, Europe & Pakistan",
    lat: 28.9394,
    lon: 70.9487,
    coordsDisplay: "28.9394° N, 70.9487° E",
    countryLabel: "PAKISTAN",
    regionLabel: "PUNJAB",
    cityLabel: "LIAQUATPUR",
    towerBanner: "DEARZOHAIB",
    towerSubtitle: "LIAQUATPUR · REMOTE WORLDWIDE",
    studioBadge: "DZ STUDIO",
    studioNote: "Remote Worldwide"
  },

  studio: {
    liveBanner: "Clean code. Liquid glass. Real growth.",
    availabilityNote: "Open for Select Client Work"
  },

  briefOptions: {
    services: [
      "Native Android App",
      "React Native App",
      "Android Automation",
      "Social Growth"
    ],
    timelines: [
      "Urgent (1–2 wks)",
      "Standard (3–4 wks)",
      "Flexible"
    ]
  },

  services: [
    {
      index: "01",
      tag: "Native",
      title: "Native Android Apps (Kotlin & Jetpack Compose)",
      sign: "Liquid Glass Android UI & Shizuku",
      description:
        "High-craft Android utilities and system apps featuring Liquid Glass interfaces, morphing pill animations, and Shizuku integration — including VolumeMixBar, MyPhone, MyMusic, TermuxBar, AppLens, and HaloSearch."
    },
    {
      index: "02",
      tag: "Cross-Platform",
      title: "React Native & Expo Apps",
      sign: "Expo Router · Appwrite · Firebase",
      description:
        "End-to-end mobile applications engineered with React Native, Expo Router, Appwrite, and Firebase — powering real-world builds like KinSync (coparent-hub) and Asaan Loan App."
    },
    {
      index: "03",
      tag: "Automate",
      title: "Non-Rooted Android Workflows",
      sign: "Shizuku · Termux · Tasker · ADB",
      description:
        "Smart device automation, custom triggers, and ADB-level control built with Shizuku, Termux, Tasker, and AutoInput — completely non-rooted and safe."
    },
    {
      index: "04",
      tag: "Grow",
      title: "Organic Social Media Marketing",
      sign: "Password-Free Multi-Platform Growth",
      description:
        "Multi-platform follower, subscriber, view, and engagement growth across Instagram, TikTok, YouTube, X, Facebook, LinkedIn, and Pinterest via Fiverr (zohaib13a) — strictly password-free, profile link only."
    }
  ],

  projects: [
    {
      repo: "TermuxBar",
      name: "TermuxBar",
      category: "android",
      featured: true,
      stack: "Kotlin · Android · Termux",
      tags: ["Kotlin", "Android Overlay", "Termux", "Non-Rooted"],
      language: "Kotlin",
      description: "Floating Android utility bar bridging quick Termux shell workflows and system triggers without root.",
      highlights: [
        "Instant floating launcher bar for frequently used Termux scripts and terminal tasks.",
        "Works cleanly on stock non-rooted Android devices with low memory footprint.",
        "Open-source Kotlin codebase publicly available on GitHub."
      ],
      isPrivate: false,
      url: "https://github.com/Zohaib-13a/TermuxBar",
      updatedAt: "2026-12-07"
    },
    {
      repo: "VolumeMixBar",
      name: "VolumeMixBar",
      category: "android",
      featured: true,
      stack: "Kotlin · Jetpack Compose · Shizuku",
      tags: ["Kotlin", "Jetpack Compose", "Shizuku", "Liquid Glass"],
      language: "Kotlin",
      description: "Floating Liquid Glass per-channel Android audio mixer with morphing pill controls powered by Shizuku.",
      highlights: [
        "Per-app and per-channel volume sliders (Media, Call, Ring, Alarm) in a frosted overlay.",
        "Fluid morphing pill-to-mixer transitions engineered at 120Hz in Jetpack Compose.",
        "Uses Shizuku Binder APIs for system-grade audio control without root."
      ],
      isPrivate: true,
      url: "https://github.com/Zohaib-13a/VolumeMixBar",
      updatedAt: "2026-11-19"
    },
    {
      repo: "thumbdial",
      name: "MyPhone (thumbdial)",
      category: "android",
      featured: true,
      stack: "Kotlin · Jetpack Compose · AGSL",
      tags: ["Kotlin", "Jetpack Compose", "AGSL Shader", "Telecom API"],
      language: "Kotlin",
      description: "Flagship Liquid Glass custom Android dialer with 10 color palettes, calling cards, reminders & 18 scroll animations.",
      highlights: [
        "Full default Phone replacement with custom InCallService, CallStyle notifications & call screening.",
        "Real AGSL Liquid Glass refractive tab bar + 10 dual Dark/Light full-app color palettes.",
        "18 draw-phase scrolling animations (Simple default + 5 Classic + 12 Pro 3D effects)."
      ],
      isPrivate: true,
      url: "https://github.com/Zohaib-13a/thumbdial",
      updatedAt: "2026-12-07"
    },
    {
      repo: "MyMusic",
      name: "MyMusic",
      category: "android",
      featured: false,
      stack: "Kotlin · Jetpack Compose",
      tags: ["Kotlin", "Jetpack Compose", "Media3", "Dark UI"],
      language: "Kotlin",
      description: "Custom native Android music player crafted with monochrome dark aesthetics and smooth playback transitions.",
      highlights: [
        "Responsive local library indexing with clean dark-mode album presentation.",
        "Fluid transport gestures, lock-screen media controls, and zero-bloat playback engine.",
        "Engineered purely in Kotlin & Jetpack Compose."
      ],
      isPrivate: true,
      url: "https://github.com/Zohaib-13a/MyMusic",
      updatedAt: "2026-12-07"
    },
    {
      repo: "MyVideo",
      name: "MyVideo",
      category: "android",
      featured: false,
      stack: "Kotlin · Jetpack Compose",
      tags: ["Kotlin", "Jetpack Compose", "ExoPlayer", "Gestures"],
      language: "Kotlin",
      description: "Native Android video player engineered for responsive gesture controls and crisp full-screen playback.",
      highlights: [
        "Smooth swipe gestures for brightness, volume, and precision scrubbing.",
        "Hardware-accelerated playback with minimal translucent HUD controls.",
        "Built for zero stutter across modern high-refresh-rate Android screens."
      ],
      isPrivate: true,
      url: "https://github.com/Zohaib-13a/MyVideo",
      updatedAt: "2026-12-05"
    },
    {
      repo: "AppLens",
      name: "AppLens",
      category: "android",
      featured: false,
      stack: "Kotlin · Android Utility",
      tags: ["Kotlin", "PackageManager", "Android Utility"],
      language: "Kotlin",
      description: "Lightweight Android inspection and system utility app built for power users and streamlined workflows.",
      highlights: [
        "Inspect installed packages, permissions, and app metadata with clean filtering.",
        "Designed for fast developer & power-user diagnostics directly on device.",
        "Native Kotlin architecture with crisp dark surface hierarchy."
      ],
      isPrivate: true,
      url: "https://github.com/Zohaib-13a/AppLens",
      updatedAt: "2026-11-29"
    },
    {
      repo: "HaloSearch",
      name: "HaloSearch",
      category: "android",
      featured: false,
      stack: "Kotlin · Android Overlay",
      tags: ["Kotlin", "Screen Overlay", "Visual Search"],
      language: "Kotlin",
      description: "Visual on-screen search overlay utility for instant gesture-triggered screen selection and lookup.",
      highlights: [
        "Quick-invoke glowing halo overlay lets users circle or select content anywhere on screen.",
        "Smooth Compose canvas feedback with low-latency gesture recognition.",
        "Runs cleanly without root access on modern Android versions."
      ],
      isPrivate: true,
      url: "https://github.com/Zohaib-13a/HaloSearch",
      updatedAt: "2026-11-24"
    },
    {
      repo: "VolumeBarMix",
      name: "VolumeBarMix",
      category: "android",
      featured: false,
      stack: "Kotlin · Jetpack Compose",
      tags: ["Kotlin", "Jetpack Compose", "Audio UI"],
      language: "Kotlin",
      description: "Companion floating Android volume control bar exploring compact edge gestures and haptic curves.",
      highlights: [
        "Edge-anchored slim audio bar designed for effortless one-handed thumb reach.",
        "Tactile haptic detents paired with smooth Compose spring interpolation.",
        "Experimental companion architecture to VolumeMixBar."
      ],
      isPrivate: true,
      url: "https://github.com/Zohaib-13a/VolumeBarMix",
      updatedAt: "2026-11-20"
    },
    {
      repo: "coparent-hub",
      name: "KinSync (coparent-hub)",
      category: "react-native",
      featured: true,
      stack: "TypeScript · React Native · Expo · Appwrite",
      tags: ["TypeScript", "React Native", "Expo Router", "Appwrite"],
      language: "TypeScript",
      description: "Cross-platform co-parenting hub built with Expo Router and Appwrite for schedules, sync, and messaging.",
      highlights: [
        "Shared calendars, handoff tracking, and organized family communication in one app.",
        "Powered by Expo Router file-based navigation and real-time Appwrite backend.",
        "Single TypeScript codebase shipping cleanly to Android and iOS."
      ],
      isPrivate: true,
      url: "https://github.com/Zohaib-13a/coparent-hub",
      updatedAt: "2026-11-22"
    },
    {
      repo: "asaan-loan-app",
      name: "Asaan Loan App",
      category: "react-native",
      featured: false,
      stack: "React Native · Expo · Fintech UI",
      tags: ["React Native", "Expo", "Fintech", "Mobile UX"],
      language: "TypeScript",
      description: "Clean mobile fintech and loan onboarding experience built with React Native and Expo.",
      highlights: [
        "Guided multi-step loan eligibility and repayment calculator flows.",
        "Trust-focused mobile fintech design optimized for low-friction onboarding.",
        "Built with modular React Native components for rapid backend integration."
      ],
      isPrivate: true,
      url: "",
      updatedAt: "2026-11-18"
    },
    {
      repo: "PremiumPhones.pk",
      name: "PremiumPhones.pk",
      category: "ventures",
      featured: true,
      stack: "E-Commerce · Mobile Storefront",
      tags: ["E-Commerce", "Mobile Tech", "Direct Storefront"],
      language: "Venture",
      description: "Direct-to-consumer electronics and flagship mobile reselling storefront operated in Pakistan.",
      highlights: [
        "Curated flagship smartphones and premium mobile accessories.",
        "End-to-end digital storefront, customer acquisition, and fulfillment workflow.",
        "Live independent tech commerce venture operated alongside DearZohaib."
      ],
      isPrivate: false,
      isVenture: true,
      url: "https://premiumphones.pk",
      ctaLabel: "Visit Storefront",
      updatedAt: "2026-12-07"
    }
  ]
};
