(() => {
  'use strict';

  const CFG = window.SITE_CONFIG || {};
  const CONTACT = CFG.contact || {};
  const LOC = CFG.location || {};
  const STUDIO = CFG.studio || {};
  const PALETTES = Array.isArray(CFG.palettes) ? CFG.palettes : [];

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => [...document.querySelectorAll(sel)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (t) => t * t * (3 - 2 * t);
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (cls, html) => {
    const d = document.createElement('div');
    d.className = cls;
    if (html) d.innerHTML = html;
    return d;
  };

  const waBase = CONTACT.whatsappUrl || 'https://wa.me/923220237600';
  const waPrefill =
    CONTACT.whatsappPrefill ||
    "Hi Zohaib, I'd like to discuss a mobile app, automation workflow, or organic growth project.";
  const waHrefWithMsg = (msg) => `${waBase}?text=${encodeURIComponent(msg)}`;

  /* ========================================================================
     0. Dual Dark/Light Palette Studio + Mobile Nav Drawer
     ======================================================================== */
  let currentPaletteId = CFG.defaultPalette || 'obsidian-mono';
  let currentMode = CFG.defaultMode || 'dark';
  try {
    const savedPal = localStorage.getItem('dz_palette');
    const savedMode = localStorage.getItem('dz_mode');
    if (savedPal && PALETTES.some((p) => p.id === savedPal)) currentPaletteId = savedPal;
    if (savedMode === 'dark' || savedMode === 'light') currentMode = savedMode;
  } catch (_) {}

  function getActivePaletteObj() {
    return PALETTES.find((p) => p.id === currentPaletteId) || PALETTES[0];
  }

  function getActiveCanvasTheme() {
    const pal = getActivePaletteObj();
    if (pal && pal.canvas && pal.canvas[currentMode]) {
      return pal.canvas[currentMode];
    }
    return {
      bg: '#070709', globeTop: '#25252e', globeBot: '#0d0d12', atmo: 'rgba(255,255,255,.22)',
      stroke: 'rgba(255,255,255,.30)', halo: 'rgba(255,255,255,.30)', dotBase: '#a1a1b0', dotHot: '#ffffff',
      marker: '#ffffff', label: '#f4f4f6', padFill: 'rgba(255,255,255,.14)',
      podium: ['#353540', '#454552', '#525260'], tower: ['#22222a', '#2c2c36', '#383844'],
      cap: ['#25252e', '#32323d', '#484856'], winLit: '#e4e4ec', winDim: '#1b1b22',
      signBg: '#f4f4f6', signText: '#09090b', signGlow: '#ffffff', doorAccent: '#d4d4dc',
      citySideA: '#121217', citySideB: '#1a1a22', cityTop: '#21212a', cityLot: 'rgba(255,255,255,.06)',
      cityStroke: 'rgba(255,255,255,.20)', pinFill: '#ffffff', pinHole: '#09090b', noteSub: '#d4d4dc'
    };
  }

  const themeToggle = $('#themeToggle');
  const themePopover = $('#themePopover');
  const themeClose = $('#themeClose');
  const paletteGrid = $('#paletteGrid');
  const modeQuickToggle = $('#modeQuickToggle');
  const modeDarkBtn = $('#modeDarkBtn');
  const modeLightBtn = $('#modeLightBtn');
  const activePaletteLabel = $('#activePaletteLabel');

  const menuToggle = $('#menuToggle');
  const mobileMenu = $('#mobileMenu');

  function renderPaletteCards() {
    if (!paletteGrid) return;
    paletteGrid.innerHTML = '';
    PALETTES.forEach((pal) => {
      const selected = pal.id === currentPaletteId;
      const sw = (pal.swatches && pal.swatches[currentMode]) || ['#09090c', '#ffffff'];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pal-card' + (selected ? ' is-active' : '');
      btn.setAttribute('aria-pressed', String(selected));
      btn.innerHTML =
        `<div class="pal-swatches">` +
        `<span class="pal-sw" style="background:${sw[0]}"></span>` +
        `<span class="pal-sw" style="background:${sw[1]}"></span>` +
        (selected ? '<span class="pal-check">✓</span>' : '') +
        `</div>` +
        `<span class="pal-name">${pal.name}</span>` +
        `<span class="pal-tag">${pal.tagline}</span>`;
      btn.addEventListener('click', () => {
        applyTheme(pal.id, currentMode);
      });
      paletteGrid.append(btn);
    });
  }

  function applyTheme(paletteId, mode) {
    currentPaletteId = paletteId;
    currentMode = mode === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-palette', currentPaletteId);
    document.documentElement.setAttribute('data-mode', currentMode);
    try {
      localStorage.setItem('dz_palette', currentPaletteId);
      localStorage.setItem('dz_mode', currentMode);
    } catch (_) {}

    const pal = getActivePaletteObj();
    if (activePaletteLabel && pal) {
      activePaletteLabel.textContent = pal.name.split(' ')[0];
    }
    const metaTheme = $('#metaThemeColor');
    if (metaTheme && pal && pal.swatches && pal.swatches[currentMode]) {
      metaTheme.setAttribute('content', pal.swatches[currentMode][0]);
    }
    if (modeDarkBtn) modeDarkBtn.classList.toggle('is-active', currentMode === 'dark');
    if (modeLightBtn) modeLightBtn.classList.toggle('is-active', currentMode === 'light');
    renderPaletteCards();
  }

  function setPopoverOpen(open) {
    if (!themePopover || !themeToggle) return;
    themePopover.hidden = !open;
    themeToggle.setAttribute('aria-expanded', String(open));
    if (open) setMobileMenuOpen(false);
  }

  function setMobileMenuOpen(open) {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
    if (open) setPopoverOpen(false);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      setPopoverOpen(themePopover.hidden);
    });
  }
  if (themeClose) {
    themeClose.addEventListener('click', () => setPopoverOpen(false));
  }
  if (modeQuickToggle) {
    modeQuickToggle.addEventListener('click', () => {
      applyTheme(currentPaletteId, currentMode === 'dark' ? 'light' : 'dark');
    });
  }
  if (modeDarkBtn) modeDarkBtn.addEventListener('click', () => applyTheme(currentPaletteId, 'dark'));
  if (modeLightBtn) modeLightBtn.addEventListener('click', () => applyTheme(currentPaletteId, 'light'));

  if (menuToggle) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      setMobileMenuOpen(mobileMenu.hidden);
    });
  }
  if (mobileMenu) {
    mobileMenu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setMobileMenuOpen(false));
    });
  }

  document.addEventListener('click', (e) => {
    if (themePopover && !themePopover.hidden && !themePopover.contains(e.target) && e.target !== themeToggle) {
      setPopoverOpen(false);
    }
    if (mobileMenu && !mobileMenu.hidden && !mobileMenu.contains(e.target) && e.target !== menuToggle) {
      setMobileMenuOpen(false);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setPopoverOpen(false);
      setMobileMenuOpen(false);
    }
  });

  applyTheme(currentPaletteId, currentMode);

  /* ========================================================================
     1. Hydrate Brand, Links, Icon Contact Cards & Footer from SITE_CONFIG
     ======================================================================== */
  (function hydrateConfig() {
    const brandName = CFG.brandName || 'DearZohaib';
    const monogram = CFG.monogram || 'DZ';
    const founder = CFG.founderName || 'Muhammad Zohaib';
    const domainDisplay = CFG.domainDisplay || 'DearZohaib.com';
    const tagline = CFG.tagline || 'Design. Build. Grow.';
    const ghUrl = CONTACT.githubUrl || 'https://github.com/Zohaib-13a';
    const fiverrUrl = CONTACT.fiverrUrl || 'https://www.fiverr.com/zohaib13a';
    const storeUrl = CONTACT.storefrontUrl || 'https://premiumphones.pk';
    const storeName = CONTACT.storefrontName || 'PremiumPhones.pk';
    const phoneDisplay = CONTACT.whatsappDisplay || '+92 322 0237600';
    const telUrl = CONTACT.telUrl || 'tel:+923220237600';
    const email = CONTACT.email || 'M.zohaibmughal13a@gmail.com';
    const emailUrl = CONTACT.emailUrl || `mailto:${email}`;

    document.title = `${brandName} — Mobile Apps, Android Systems & Digital Growth`;
    $$('[data-brand-name]').forEach((n) => (n.textContent = brandName));
    $$('[data-brand-monogram]').forEach((n) => (n.textContent = monogram));
    $$('[data-brand-eyebrow]').forEach((n) => (n.textContent = CFG.eyebrow || `${founder} · ${domainDisplay}`));
    $$('[data-brand-tagline]').forEach((n) => (n.textContent = tagline));
    $$('[data-wa-link]').forEach((a) => (a.href = waHrefWithMsg(waPrefill)));
    $$('[data-github-link]').forEach((a) => (a.href = ghUrl));
    $$('[data-fiverr-link]').forEach((a) => (a.href = fiverrUrl));
    $$('[data-storefront-link]').forEach((a) => (a.href = storeUrl));

    const marqEl = $('#marq');
    if (marqEl) marqEl.innerHTML = Array(4).fill(tagline).join(' &nbsp; ');

    if ($('#studioManifesto') && STUDIO.liveBanner) $('#studioManifesto').textContent = STUDIO.liveBanner;
    if ($('#earthTopLabel') && LOC.eyebrow) $('#earthTopLabel').textContent = LOC.eyebrow;
    if ($('#locEyebrow') && LOC.eyebrow) $('#locEyebrow').textContent = LOC.eyebrow;
    if ($('#locSubLabel') && LOC.label) $('#locSubLabel').textContent = LOC.label;
    if ($('#locSubtitle') && LOC.subtitle) $('#locSubtitle').textContent = LOC.subtitle;
    if ($('#locCoords') && LOC.coordsDisplay) $('#locCoords').textContent = LOC.coordsDisplay;

    if ($('#wa')) $('#wa').href = waHrefWithMsg(waPrefill);
    if ($('#waPhoneDisplay')) $('#waPhoneDisplay').textContent = phoneDisplay;
    if ($('#footerTelLink')) {
      $('#footerTelLink').href = telUrl;
      $('#footerTelLink').textContent = phoneDisplay;
    }
    if ($('#footerEmailLink')) {
      $('#footerEmailLink').href = emailUrl;
      $('#footerEmailLink').textContent = email;
    }
    if ($('#copyrightLine')) {
      $('#copyrightLine').textContent = `© ${CFG.copyrightYear || '2026'} ${founder} · ${domainDisplay}. All rights reserved.`;
    }

    // 5 Balanced Direct Action Cards (2 Featured + 3 Secondary) with Inline SVG Icons
    const actionGrid = $('#actionGrid');
    if (actionGrid) {
      const ICONS = {
        wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.6-1.2A9 9 0 1 0 12 3z"/></svg>',
        fiverr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
        github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
        email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
        store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>'
      };

      const actions = [
        { kicker: 'WhatsApp · Direct', label: `Message on WhatsApp · ${phoneDisplay}`, href: waHrefWithMsg(waPrefill), external: true, featured: true, icon: ICONS.wa },
        { kicker: 'Fiverr · Verified Orders', label: `Hire on Fiverr · ${CONTACT.fiverrUsername || 'zohaib13a'}`, href: fiverrUrl, external: true, featured: true, icon: ICONS.fiverr },
        { kicker: 'GitHub', label: `GitHub · ${CONTACT.githubUsername || 'Zohaib-13a'}`, href: ghUrl, external: true, featured: false, icon: ICONS.github },
        { kicker: 'Email', label: email, href: emailUrl, external: false, featured: false, icon: ICONS.email },
        { kicker: 'Storefront', label: storeName, href: storeUrl, external: true, featured: false, icon: ICONS.store }
      ];

      actionGrid.innerHTML = '';
      actions.forEach((item) => {
        const a = document.createElement('a');
        a.className = 'action-card' + (item.featured ? ' is-featured' : '');
        a.href = item.href;
        if (item.external) {
          a.target = '_blank';
          a.rel = 'noopener';
        }
        a.innerHTML =
          `<div class="action-top">` +
          `<span class="action-icon" aria-hidden="true">${item.icon}</span>` +
          `<span class="action-kicker">${item.kicker}</span>` +
          `</div>` +
          `<span class="action-main"><span>${item.label}</span><span class="action-arrow" aria-hidden="true">→</span></span>`;
        actionGrid.append(a);
      });
    }
  })();

  /* ========================================================================
     2. Smooth Scroll-Reveal Observer
     ======================================================================== */
  (function initReveals() {
    const nodes = $$('.reveal');
    if (still || typeof IntersectionObserver === 'undefined') {
      nodes.forEach((n) => n.classList.add('is-shown'));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-shown');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    nodes.forEach((n) => obs.observe(n));
  })();

  /* ========================================================================
     3. CSS-3D Primitives (Theme-Reactive Laptop + 4 Liquid Glass Devices)
     ======================================================================== */
  function face(w, h, cls, tf) {
    const d = el('f ' + cls);
    d.style.cssText = `width:${w}px;height:${h}px;left:${-w / 2}px;top:${-h / 2}px;transform:${tf}`;
    return d;
  }

  function box(w, h, d, cls) {
    const g = el('box ' + cls);
    g.append(
      face(w, h, 'ft', `translateZ(${d / 2}px)`),
      face(w, h, 'bk', `rotateY(180deg) translateZ(${d / 2}px)`),
      face(d, h, 'rt', `rotateY(90deg) translateZ(${w / 2}px)`),
      face(d, h, 'lf', `rotateY(-90deg) translateZ(${w / 2}px)`),
      face(w, d, 'tp', `rotateX(90deg) translateZ(${h / 2}px)`),
      face(w, d, 'bt', `rotateX(-90deg) translateZ(${h / 2}px)`)
    );
    return g;
  }

  function createDevice3D(spec) {
    const g = el('device3d');
    const shell = box(spec.w, spec.h, spec.d, 'dev-shell');
    shell.querySelector('.ft').innerHTML =
      `<div class="dev-notch"></div>` +
      `<div>` +
      `<div class="dev-tag">${spec.tag}</div>` +
      `<div class="dev-title">${spec.title}</div>` +
      `<div class="dev-bars">` +
      spec.bars.map((pct) => `<span><i style="width:${pct}%"></i></span>`).join('') +
      `</div>` +
      `</div>` +
      `<div class="dev-pill">${spec.pill}</div>`;
    shell.querySelector('.bk').textContent = CFG.monogram || 'DZ';
    g.append(shell);
    return g;
  }

  const monogram = CFG.monogram || 'DZ';
  const rig = $('#rig');
  const base = box(440, 14, 300, 'lp-base');
  base.querySelector('.tp').innerHTML = '<div class="kb"></div><div class="pad"></div><div class="spill"></div>';
  base.querySelector('.ft').innerHTML = '<i class="led"></i>';

  const lidPivot = el('lidpivot');
  const lid = box(440, 290, 8, 'lp-lid');
  lid.style.transform = 'translate3d(0,-145px,-5px)';
  lid.querySelector('.ft').innerHTML =
    '<div class="screen"><div class="lit"></div><div class="ui">' +
    '<div class="bar"><i></i><i></i><i></i>Delivery Pipeline<span>Worldwide</span></div>' +
    '<ul>' +
    '<li>Brief<b>IDEA</b></li>' +
    '<li>Design<b>LIQUID GLASS UI</b></li>' +
    '<li>Build<b>CODE &amp; AUTOMATE</b></li>' +
    '<li>Scale<b>LAUNCH &amp; GROW</b></li>' +
    '</ul>' +
    `<div class="dz-badge"><strong>${monogram}</strong><small>REMOTE WORLDWIDE</small></div>` +
    `</div><div class="bootline"></div><div class="bootlogo">${monogram}</div></div>`;
  lid.querySelector('.bk').innerHTML = `<i>${monogram}</i>`;

  const beam = el('beam');
  lidPivot.append(lid, beam);
  rig.append(base, lidPivot);

  const devicesEl = $('#devices');
  const deviceSpecs = [
    { w: 94, h: 158, d: 14, tag: '01 · NATIVE', title: 'Kotlin & Compose', bars: [84, 62, 92], pill: 'LIQUID GLASS' },
    { w: 98, h: 156, d: 14, tag: '02 · CROSS-APP', title: 'React Native & Expo', bars: [76, 88, 70], pill: 'APPWRITE · FB' },
    { w: 122, h: 126, d: 14, tag: '03 · AUTOMATE', title: 'Shizuku & Termux', bars: [95, 78, 86], pill: 'ZERO ROOT' },
    { w: 98, h: 158, d: 14, tag: '04 · GROWTH', title: 'Organic Social', bars: [68, 94, 82], pill: 'NO PASSWORD' }
  ];
  const devices = deviceSpecs.map((spec) => {
    const d = createDevice3D(spec);
    d.style.opacity = 0;
    devicesEl.append(d);
    return d;
  });

  /* ========================================================================
     4. Hero Scroll Choreography (Split Curtain + 6-Dot Rail + Laptop + Devices)
     ======================================================================== */
  const hero = $('#top');
  const world = $('#world');
  const tilt = $('#tilt');
  const scene = $('#scene');
  const shadow = $('#shadow');
  const panels = $$('.hero .panel');
  const heroDots = $$('#heroDots button');
  const heroBg = $('.hero-bg');
  const heroProg = $('#heroProg');
  const globalProg = $('#globalProg');
  const quickDock = $('#quickDock');
  const backToTopBtn = $('#backToTopBtn');
  const pulse = $('#pulse');
  const curtain = $('#curtain');
  const curtainLeft = $('#curtainLeft');
  const curtainRight = $('#curtainRight');
  const curtainSeam = $('#curtainSeam');
  const scrollHint = $('#scrollhint');
  const SEG = [0, 0.08, 0.32, 0.48, 0.64, 0.80, 1.001];

  // Clickable 6-step Hero Dots -> smooth scroll to exact showcase step
  heroDots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      const vh = scene.clientHeight || innerHeight;
      const totalScroll = Math.max(1, hero.offsetHeight - vh);
      const mid = i === 0 ? 0 : i === panels.length - 1 ? 0.94 : (SEG[i] + SEG[i + 1]) * 0.5;
      window.scrollTo({ top: hero.offsetTop + totalScroll * mid, behavior: still ? 'auto' : 'smooth' });
    });
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
    });
  }

  // Subtle 3D Pointer Tilt on Desktop (disabled on touch / reduced motion)
  let ptrX = 0;
  let ptrY = 0;
  let ptrXS = 0;
  let ptrYS = 0;
  if (!still && matchMedia('(pointer: fine)').matches) {
    window.addEventListener(
      'pointermove',
      (e) => {
        ptrX = ((e.clientX / Math.max(1, innerWidth)) - 0.5) * 2;
        ptrY = ((e.clientY / Math.max(1, innerHeight)) - 0.5) * 2;
      },
      { passive: true }
    );
  }

  // Active Navbar Section Spy
  (function initNavSpy() {
    const navLinks = $$('.nav nav a');
    const sections = navLinks
      .map((a) => ({ a, el: $(a.getAttribute('href')) }))
      .filter((item) => item.el);
    if (!sections.length || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = '#' + entry.target.id;
            navLinks.forEach((link) => link.classList.toggle('is-current', link.getAttribute('href') === id));
          }
        });
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0.01 }
    );
    sections.forEach((s) => obs.observe(s.el));
  })();

  let hp = 0;
  let hpS = 0;
  const t0 = performance.now();

  function heroFrame(now) {
    const vw = innerWidth;
    const vh = scene.clientHeight || innerHeight;
    const mobile = vw <= 860;
    const r = hero.getBoundingClientRect();

    // Global 2px scroll hairline + Floating Glass Quick Dock visibility
    const docMax = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    if (globalProg) globalProg.style.transform = `scaleX(${clamp(scrollY / docMax)})`;
    if (quickDock) quickDock.classList.toggle('is-visible', scrollY > innerHeight * 0.75);

    hp = clamp(-r.top / Math.max(1, r.height - vh));
    hpS = still ? hp : hpS + (hp - hpS) * 0.14;
    ptrXS += (ptrX - ptrXS) * 0.08;
    ptrYS += (ptrY - ptrYS) * 0.08;
    const p = hpS;
    const t = still ? 0 : (now - t0) / 1000;

    // Faster, crisper Split-Curtain Monogram Reveal (DZ | DZ)
    const curtainOpen = ease(clamp(p / 0.055));
    if (curtain && curtainLeft && curtainRight && curtainSeam) {
      const shift = curtainOpen * 106;
      curtainLeft.style.transform = `translate3d(${-shift}%,0,0)`;
      curtainRight.style.transform = `translate3d(${shift}%,0,0)`;
      curtain.style.opacity = 1 - clamp((curtainOpen - 0.5) / 0.5);
      curtainSeam.style.opacity = 1 - clamp(curtainOpen * 2.6);
    }
    if (scrollHint) scrollHint.style.opacity = 1 - clamp(p / 0.05);

    // Choreographed copy panels + 6-dot progress rail
    const fade = 0.028;
    let activeStepIdx = 0;
    panels.forEach((pn, i) => {
      const a = SEG[i];
      const b = SEG[i + 1];
      const op =
        (i === 0 ? 1 : clamp((p - a) / fade)) *
        (i === panels.length - 1 ? 1 : clamp((b - p) / fade));
      pn.style.opacity = op;
      pn.style.transform = `translate3d(0,${(1 - op) * (p < (a + b) / 2 ? 24 : -24)}px,0)`;
      pn.classList.toggle('is-on', op > 0.5);
      if (op > 0.5) activeStepIdx = i;
    });
    heroDots.forEach((dot, i) => dot.classList.toggle('is-on', i === activeStepIdx));
    heroProg.style.transform = `scaleX(${p})`;

    const sc = mobile
      ? clamp(vw / 760, 0.45, 0.60)
      : clamp(Math.min(vw / 1500, vh / 880), 0.55, 1.06);
    const wx = mobile ? vw * 0.5 : vw * 0.72;
    const wy = mobile ? vh * 0.34 : vh * 0.60;
    scene.style.perspectiveOrigin = `${wx}px ${wy}px`;
    heroBg.style.setProperty('--gx', (wx / vw) * 100 + '%');
    heroBg.style.setProperty('--gy', (wy / vh) * 100 + '%');

    const bob = Math.sin(t * 1.3) * 11;
    world.style.transform = `translate3d(${wx}px,${wy}px,0) scale(${sc})`;
    tilt.style.transform = `rotateX(${-18 - ptrYS * 4.5}deg) rotateY(${ptrXS * 5.5}deg)`;

    const spin = ease(clamp((p - 0.21) / 0.11));
    const sway = p > SEG[2] ? Math.sin(((p - SEG[2]) / (1 - SEG[2])) * Math.PI * 3) * 24 : 0;
    const yaw = -28 + spin * 360 + sway + Math.sin(t * 0.7) * 4;
    const open = ease(clamp((p - 0.045) / 0.09));
    const on = clamp((p - 0.145) / 0.055);
    const lit = clamp((on - 0.35) * 2);
    const lidA = lerp(-90, 12, open) + (open > 0.99 ? Math.sin(t * 0.9) * 1.5 : 0);

    rig.style.setProperty('--on', lit);
    rig.style.setProperty('--ui', clamp((on - 0.7) / 0.3));
    rig.style.setProperty('--bl', clamp(on * 3));
    rig.style.setProperty('--blo', on > 0 ? 1 - clamp((on - 0.45) * 4) : 0);
    rig.style.setProperty('--lg', clamp((on - 0.25) * 5) * (1 - clamp((on - 0.62) * 5)));

    pulse.style.opacity = Math.sin(on * Math.PI) * 0.85;
    pulse.style.transform = `translateY(30px) rotateX(90deg) scale(${0.2 + on * 1.6})`;
    heroBg.style.setProperty('--ga', 0.06 + 0.14 * lit);

    rig.style.transform = `translate3d(0,${bob}px,0) rotateY(${yaw}deg) rotateZ(${Math.sin(t * 0.8) * 1.4}deg)`;
    lidPivot.style.transform = `translate3d(0,-7px,-150px) rotateX(${lidA}deg)`;
    shadow.style.opacity = 0.72 - bob / 60;

    const ya = (yaw * Math.PI) / 180;
    const S = [-150 * Math.sin(ya), -150 + bob, -150 * Math.cos(ya)];
    const feat = mobile ? [0, -200, 165] : [-280, -210, 150];
    let glow = 0;

    devices.forEach((dev, i) => {
      const a = SEG[i + 2];
      const len = SEG[i + 3] - a;
      const lt = (p - a) / len;
      const e = easeOut(clamp(lt / 0.5));
      const k = ease(clamp((lt - 0.86) / 0.34));
      const park = [(-1.5 + i) * 145, -365, -200];
      const pos = [0, 1, 2].map((j) => lerp(lerp(S[j], feat[j], e), park[j], k));
      const arc = Math.sin(e * Math.PI) * -68 * (1 - k);
      const s = lerp(lerp(0.08, mobile ? 1.02 : 1.16, e), 0.64, k);
      const fl = Math.sin(t * 1.15 + i * 1.7) * 6 * e;

      dev.style.opacity = clamp(lt * 14);
      dev.style.transform = `translate3d(${pos[0]}px,${pos[1] + arc + fl}px,${pos[2]}px) scale(${s}) rotateY(${-26 + e * 380 + Math.sin(t * 0.9 + i) * 14}deg)`;
      if (lt > 0 && lt < 0.5) glow = Math.max(glow, Math.sin(clamp(lt / 0.5) * Math.PI));
    });

    beam.style.opacity = glow * 0.85;
  }

  /* ========================================================================
     5. About Section (Kinetic Marquee + 4-Column Metrics Deck)
     ======================================================================== */
  const about = $('#about');
  const deck = $('#deck');
  const marq = $('#marq');

  function aboutFrame() {
    const r = about.getBoundingClientRect();
    const vh = innerHeight;
    if (r.bottom < 0 || r.top > vh) return;
    marq.style.transform = `translate3d(${-(vh - r.top) * 0.32}px,0,0)`;
    const d = deck.getBoundingClientRect();
    deck.style.setProperty('--q', still ? 0 : 1 - ease(clamp((vh * 0.95 - d.top) / (vh * 0.55))));
  }

  function countUp() {
    if (still) return;
    $$('[data-count]').forEach((b) => {
      const n = +b.dataset.count;
      const pad = +(b.dataset.pad || 0);
      const suf = b.dataset.suffix || '';
      const start = performance.now();
      (function tick(now) {
        const k = easeOut(clamp((now - start) / 1400));
        b.textContent = String(Math.round(n * k)).padStart(pad, '0') + suf;
        if (k < 1) requestAnimationFrame(tick);
      })(start);
    });
  }

  new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          about.classList.add('in');
          countUp();
          obs.disconnect();
        }
      });
    },
    { threshold: 0.25 }
  ).observe(about);

  /* ========================================================================
     6. Interactive 4-Module Services Stage (Hover + Tap + Quick-Tabs + Auto-Cycle)
     ======================================================================== */
  const servicesSec = $('#services');
  const mods = $$('.mod');
  const svcTabs = $$('#serviceTabs .svc-tab');
  const modList = $('#mods');
  const routeFill = $('#routeFill');
  const scenes = $$('.cscene');
  const serviceMeta = Array.isArray(CFG.services) && CFG.services.length === 4
    ? CFG.services
    : [
        { sign: 'Liquid Glass Android UI & Shizuku' },
        { sign: 'Expo Router · Appwrite · Firebase' },
        { sign: 'Shizuku · Termux · Tasker · ADB' },
        { sign: 'Password-Free Multi-Platform Growth' }
      ];

  let activeService = -1;
  let hoverIdx = -1;
  let manualIdx = -1;
  let userInteracted = false;
  let autoIdx = 0;
  let lastAutoSwitch = performance.now();

  function applyService(idx) {
    if (idx === activeService) return;
    activeService = idx;
    scenes.forEach((s, i) => s.classList.toggle('on', i === idx));
    mods.forEach((m, i) => {
      m.classList.toggle('is-active', i === idx);
      m.classList.toggle('is-done', i < idx);
    });
    svcTabs.forEach((tab, i) => {
      const on = i === idx;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', String(on));
    });
    if ($('#signText')) $('#signText').textContent = serviceMeta[idx].sign;
    if ($('#signStep')) $('#signStep').textContent = `Service 0${idx + 1} of 04`;
  }

  mods.forEach((m, i) => {
    m.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') {
        userInteracted = true;
        hoverIdx = i;
        applyService(i);
      }
    });
    m.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse') hoverIdx = -1;
    });
    m.addEventListener('click', () => {
      userInteracted = true;
      manualIdx = i;
      applyService(i);
    });
    m.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        userInteracted = true;
        manualIdx = i;
        applyService(i);
      }
    });
  });

  svcTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.svc || 0);
      userInteracted = true;
      manualIdx = idx;
      applyService(idx);
    });
  });

  function courseFrame(now) {
    const sr = servicesSec.getBoundingClientRect();
    const inView = sr.bottom > 0 && sr.top < innerHeight;
    const line = innerHeight * 0.56;
    const lr = modList.getBoundingClientRect();
    routeFill.style.transform = `scaleY(${clamp((line - lr.top) / Math.max(1, lr.height))})`;

    if (!inView) return;

    if (!userInteracted && !still && now - lastAutoSwitch > 4200) {
      autoIdx = (autoIdx + 1) % mods.length;
      lastAutoSwitch = now;
    }

    if (hoverIdx >= 0) {
      applyService(hoverIdx);
    } else if (manualIdx >= 0) {
      applyService(manualIdx);
    } else if (!userInteracted && !still) {
      applyService(autoIdx);
    } else {
      let best = 0;
      let bd = 1e9;
      mods.forEach((m, i) => {
        const r = m.getBoundingClientRect();
        const d = Math.abs((r.top + r.bottom) / 2 - line);
        if (d < bd) {
          bd = d;
          best = i;
        }
      });
      applyService(best);
    }
  }

  /* ========================================================================
     7. Inside the Studio · Search + Filters + Deep-Dive Modal + GitHub Sync
     ======================================================================== */
  const repoGrid = $('#repoGrid');
  const studioStatus = $('#studioStatus');
  const filterButtons = $$('#studioFilters .filter-pill');
  const repoSearchInput = $('#repoSearch');
  const repoSearchClear = $('#repoSearchClear');
  let activeFilter = 'all';
  let searchQuery = '';
  let allProjects = Array.isArray(CFG.projects) ? CFG.projects.map((p) => ({ ...p })) : [];

  // Copy Toast Utility
  const copyToast = $('#copyToast');
  let toastTimer = null;
  function showToast(msg) {
    if (!copyToast) return;
    copyToast.textContent = msg;
    copyToast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      copyToast.hidden = true;
    }, 2200);
  }

  async function copyText(text, label) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.append(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(`${label} copied ✓`);
    } catch (_) {
      showToast(text);
    }
  }

  if ($('#copyPhoneBtn')) {
    $('#copyPhoneBtn').addEventListener('click', () => copyText(CONTACT.whatsappDisplay || '+92 322 0237600', 'Phone'));
  }
  if ($('#copyEmailBtn')) {
    $('#copyEmailBtn').addEventListener('click', () => copyText(CONTACT.email || 'M.zohaibmughal13a@gmail.com', 'Email'));
  }

  // Project Detail Glass Modal
  const projectModal = $('#projectModal');
  const pmClose = $('#pmClose');
  const pmBadges = $('#pmBadges');
  const pmTitle = $('#pmTitle');
  const pmStack = $('#pmStack');
  const pmDesc = $('#pmDesc');
  const pmHighlights = $('#pmHighlights');
  const pmTags = $('#pmTags');
  const pmPrimaryCta = $('#pmPrimaryCta');
  const pmCopyBtn = $('#pmCopyBtn');
  let activeModalProj = null;

  function resolveProjectMeta(proj) {
    if (proj.isVenture) {
      return {
        badgeClass: 'repo-badge is-venture',
        badgeText: 'Live Storefront',
        ctaHref: proj.url,
        ctaText: `${proj.ctaLabel || 'Visit Storefront'} →`
      };
    }
    if (!proj.isPrivate && proj.url) {
      return {
        badgeClass: 'repo-badge is-public',
        badgeText: 'Public Repo',
        ctaHref: proj.url,
        ctaText: 'View on GitHub →'
      };
    }
    return {
      badgeClass: 'repo-badge',
      badgeText: 'Private Repo',
      ctaHref: waHrefWithMsg(
        `Hi Zohaib, I saw ${proj.name} on DearZohaib.com and would like to request a demo or discuss a similar build.`
      ),
      ctaText: 'Request Demo →'
    };
  }

  function formatMonthYear(iso) {
    if (!iso || iso.length < 7) return '';
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const parts = iso.split('-');
    const m = parseInt(parts[1], 10) - 1;
    return months[m] ? `${months[m]} ${parts[0]}` : iso;
  }

  function openProjectModal(proj) {
    if (!projectModal) return;
    activeModalProj = proj;
    const meta = resolveProjectMeta(proj);
    pmBadges.innerHTML =
      (proj.featured ? '<span class="repo-flagship">Flagship</span>' : '') +
      `<span class="${meta.badgeClass}">${meta.badgeText}</span>`;
    pmTitle.textContent = proj.name;
    pmStack.textContent = proj.stack || proj.language || 'Software Engineering';
    pmDesc.textContent = proj.description || 'Engineered directly by Muhammad Zohaib.';

    const bullets = Array.isArray(proj.highlights) && proj.highlights.length
      ? proj.highlights
      : [
          `Engineered with ${proj.stack || proj.language || 'modern mobile tooling'} for smooth daily use.`,
          'Built directly by Muhammad Zohaib (DearZohaib.com) with clean dark/light UI polish.'
        ];
    pmHighlights.innerHTML = bullets.map((b) => `<li>${b}</li>`).join('');

    const tags = Array.isArray(proj.tags) && proj.tags.length
      ? proj.tags
      : (proj.stack || proj.language || 'Code').split('·').map((s) => s.trim()).filter(Boolean);
    pmTags.innerHTML = tags.map((t) => `<span>${t}</span>`).join('');

    pmPrimaryCta.href = meta.ctaHref;
    pmPrimaryCta.textContent = meta.ctaText;
    projectModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!projectModal || projectModal.hidden) return;
    projectModal.hidden = true;
    document.body.style.overflow = '';
    activeModalProj = null;
  }

  if (pmClose) pmClose.addEventListener('click', closeProjectModal);
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeProjectModal();
    });
  }
  if (pmCopyBtn) {
    pmCopyBtn.addEventListener('click', () => {
      if (!activeModalProj) return;
      const summary = `${activeModalProj.name} (${activeModalProj.stack}) — ${activeModalProj.description} | ${activeModalProj.url || CFG.domain}`;
      copyText(summary, activeModalProj.name);
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });

  const LANG_COLORS = {
    kotlin: '#a78bfa',
    typescript: '#38bdf8',
    javascript: '#facc15',
    venture: '#34d399'
  };

  function inferCategory(repo) {
    const lang = (repo.language || '').toLowerCase();
    const name = (repo.name || '').toLowerCase();
    if (name.includes('coparent') || name.includes('loan') || lang === 'typescript' || lang === 'javascript') {
      return 'react-native';
    }
    if (lang === 'kotlin' || lang === 'java') return 'android';
    return 'ventures';
  }

  function updateFilterCounts() {
    const counts = {
      all: allProjects.length,
      android: allProjects.filter((p) => p.category === 'android').length,
      'react-native': allProjects.filter((p) => p.category === 'react-native').length,
      ventures: allProjects.filter((p) => p.category === 'ventures').length
    };
    $$('[data-count-for]').forEach((elCount) => {
      const key = elCount.dataset.countFor;
      if (key in counts) elCount.textContent = String(counts[key]);
    });
  }

  function renderProjects() {
    if (!repoGrid) return;
    updateFilterCounts();

    const q = searchQuery.trim().toLowerCase();
    const visible = allProjects.filter((p) => {
      if (activeFilter !== 'all' && p.category !== activeFilter) return false;
      if (!q) return true;
      const hay = `${p.name} ${p.repo || ''} ${p.stack || ''} ${p.language || ''} ${p.description || ''} ${(p.tags || []).join(' ')}`.toLowerCase();
      return hay.includes(q);
    });

    repoGrid.innerHTML = '';
    if (!visible.length) {
      repoGrid.innerHTML = `<div class="repo-empty">No projects matching "${searchQuery}". Try searching Kotlin, Shizuku, Expo, or clear the filter.</div>`;
      return;
    }

    visible.forEach((proj) => {
      const card = document.createElement('article');
      card.className = 'repo-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Inspect ${proj.name} project details`);

      const meta = resolveProjectMeta(proj);
      const langKey = (proj.language || '').toLowerCase();
      const dotColor = LANG_COLORS[langKey] || 'var(--accent)';
      const dateStr = formatMonthYear(proj.updatedAt);

      card.innerHTML =
        `<div class="repo-top">` +
        `<h3 class="repo-name">${proj.name}</h3>` +
        `<div class="repo-badges-wrap">` +
        (proj.featured ? '<span class="repo-flagship">Flagship</span>' : '') +
        `<span class="${meta.badgeClass}">${meta.badgeText}</span>` +
        `</div>` +
        `</div>` +
        `<div class="repo-stack"><span class="lang-dot" style="background:${dotColor}"></span><span>${proj.stack || proj.language || 'Software'}</span></div>` +
        `<p class="repo-desc">${proj.description || 'Engineered directly by Muhammad Zohaib.'}</p>` +
        `<div class="repo-bottom">` +
        `<a class="repo-cta" href="${meta.ctaHref}" target="_blank" rel="noopener">${meta.ctaText}</a>` +
        (dateStr ? `<span class="repo-updated">${dateStr}</span>` : '') +
        `</div>`;

      const ctaLink = card.querySelector('.repo-cta');
      if (ctaLink) ctaLink.addEventListener('click', (e) => e.stopPropagation());

      card.addEventListener('click', () => openProjectModal(proj));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openProjectModal(proj);
        }
      });

      repoGrid.append(card);
    });

    if (studioStatus) {
      const note = STUDIO.availabilityNote || 'Open for Select Client Work';
      studioStatus.textContent = `${allProjects.length} Active Projects & Repos · ${note}`;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      filterButtons.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      renderProjects();
    });
  });

  if (repoSearchInput) {
    repoSearchInput.addEventListener('input', () => {
      searchQuery = repoSearchInput.value;
      if (repoSearchClear) repoSearchClear.hidden = !searchQuery;
      renderProjects();
    });
  }
  if (repoSearchClear) {
    repoSearchClear.addEventListener('click', () => {
      searchQuery = '';
      if (repoSearchInput) {
        repoSearchInput.value = '';
        repoSearchInput.focus();
      }
      repoSearchClear.hidden = true;
      renderProjects();
    });
  }

  renderProjects();

  (async function syncGitHubRepos() {
    const apiUrl = CONTACT.githubApiUrl;
    if (!apiUrl || typeof fetch !== 'function') return;
    try {
      const res = await fetch(apiUrl, { headers: { Accept: 'application/vnd.github+json' } });
      if (!res.ok) return;
      const liveRepos = await res.json();
      if (!Array.isArray(liveRepos)) return;

      let changed = false;
      liveRepos.forEach((r) => {
        if (!r || !r.name || r.fork) return;
        const key = r.name.toLowerCase();
        const existing = allProjects.find(
          (p) => (p.repo || '').toLowerCase() === key || (p.name || '').toLowerCase() === key
        );
        if (existing) {
          if (existing.isPrivate && !r.private) {
            existing.isPrivate = false;
            existing.url = r.html_url || existing.url;
            changed = true;
          }
          if (!existing.description && r.description) {
            existing.description = r.description;
            changed = true;
          }
        } else {
          allProjects.unshift({
            repo: r.name,
            name: r.name,
            category: inferCategory(r),
            stack: r.language ? `${r.language} · GitHub Repository` : 'GitHub Repository',
            language: r.language || 'Code',
            description: r.description || `Open-source repository maintained by ${CONTACT.githubUsername || 'Zohaib-13a'}.`,
            isPrivate: Boolean(r.private),
            url: r.html_url,
            updatedAt: (r.updated_at || '').slice(0, 10)
          });
          changed = true;
        }
      });

      if (changed) renderProjects();
    } catch (_) {}
  })();

  /* ========================================================================
     8. Contact Section (Interactive Quick Brief Builder + Live WhatsApp Bubble)
     ======================================================================== */
  const typed = $('#typed');
  const waBtn = $('#wa');
  const briefServicesEl = $('#briefServices');
  const briefTimelinesEl = $('#briefTimelines');
  const briefNoteInput = $('#briefNote');
  const briefCfg = CFG.briefOptions || {};
  const briefServicesList = briefCfg.services || ['Native Android App', 'React Native App', 'Android Automation', 'Social Growth'];
  const briefTimelinesList = briefCfg.timelines || ['Urgent (1–2 wks)', 'Standard (3–4 wks)', 'Flexible'];

  let selectedBriefService = briefServicesList[0];
  let selectedBriefTimeline = briefTimelinesList[1] || briefTimelinesList[0];
  let customBriefNote = '';
  let briefCustomized = false;
  let activeWaMsg = waPrefill;
  let ty = 0;
  let tyNext = 0;

  function buildBriefMessage() {
    if (!briefCustomized) return waPrefill;
    const base = `Hi Zohaib! I'm interested in ${selectedBriefService} (Timeline: ${selectedBriefTimeline}).`;
    return customBriefNote.trim() ? `${base} Note: ${customBriefNote.trim()}` : `${base} Please share next steps.`;
  }

  function syncBriefToWhatsApp() {
    activeWaMsg = buildBriefMessage();
    if (waBtn) waBtn.href = waHrefWithMsg(activeWaMsg);
    if (typed) {
      typed.textContent = activeWaMsg;
      ty = activeWaMsg.length;
      tyNext = performance.now() + 2600;
    }
  }

  function renderBriefPills(container, items, getCurrent, onPick) {
    if (!container) return;
    container.innerHTML = '';
    items.forEach((label) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'brief-pill' + (getCurrent() === label ? ' is-active' : '');
      b.textContent = label;
      b.addEventListener('click', () => {
        briefCustomized = true;
        onPick(label);
        renderBriefPills(container, items, getCurrent, onPick);
        syncBriefToWhatsApp();
      });
      container.append(b);
    });
  }

  renderBriefPills(briefServicesEl, briefServicesList, () => selectedBriefService, (v) => (selectedBriefService = v));
  renderBriefPills(briefTimelinesEl, briefTimelinesList, () => selectedBriefTimeline, (v) => (selectedBriefTimeline = v));
  if (briefNoteInput) {
    briefNoteInput.addEventListener('input', () => {
      briefCustomized = true;
      customBriefNote = briefNoteInput.value;
      syncBriefToWhatsApp();
    });
  }

  function typeFrame(now) {
    if (!typed) return;
    if (still || briefCustomized) {
      if (typed.textContent !== activeWaMsg) typed.textContent = activeWaMsg;
      return;
    }
    const r = typed.parentNode.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight || now < tyNext) return;
    if (ty > activeWaMsg.length) {
      ty = 0;
      typed.textContent = '';
      tyNext = now + 500;
      return;
    }
    typed.textContent = activeWaMsg.slice(0, ty++);
    tyNext = now + (ty > activeWaMsg.length ? 3200 : 32);
  }

  /* ========================================================================
     9. Palette-Synced 3D Globe -> Liaquatpur, Punjab Studio Zoom (Dark & Light)
     ======================================================================== */
  const LAND = [
    [[-168,66],[-162,70],[-150,71],[-130,70],[-115,69],[-100,68],[-95,72],[-82,73],[-80,68],[-90,64],[-93,58],[-82,54],[-79,52],[-78,58],[-72,62],[-65,60],[-60,55],[-56,52],[-60,47],[-65,45],[-70,43],[-74,40],[-76,35],[-81,31],[-80,26],[-82,29],[-85,30],[-90,29],[-94,29],[-97,26],[-97,20],[-94,18],[-90,21],[-87,21],[-88,16],[-83,15],[-83,10],[-78,9],[-80,7],[-85,10],[-92,15],[-97,16],[-105,20],[-108,25],[-112,30],[-117,33],[-121,35],[-124,40],[-124,47],[-128,51],[-134,57],[-140,60],[-148,60],[-153,58],[-160,55],[-165,60],[-166,64]],
    [[-55,60],[-45,60],[-40,65],[-22,70],[-18,76],[-25,82],[-45,83],[-62,81],[-70,77],[-58,72],[-54,66]],
    [[-78,9],[-72,12],[-62,11],[-52,5],[-50,0],[-40,-3],[-35,-7],[-38,-14],[-40,-22],[-48,-27],[-54,-34],[-58,-38],[-63,-41],[-66,-46],[-68,-52],[-72,-53],[-75,-48],[-73,-40],[-71,-30],[-70,-18],[-76,-14],[-81,-5],[-80,0],[-78,3]],
    [[-17,21],[-16,28],[-10,32],[-6,36],[3,37],[10,37],[11,33],[20,32],[25,32],[32,31],[34,28],[37,22],[39,16],[43,12],[51,12],[48,5],[42,-2],[39,-8],[40,-15],[35,-20],[35,-25],[32,-29],[27,-34],[20,-35],[18,-32],[15,-25],[12,-17],[13,-10],[12,-5],[9,-1],[9,4],[5,6],[-4,5],[-8,4],[-13,8],[-17,13]],
    [[44,-16],[49,-13],[50,-17],[47,-25],[44,-24]],
    [[-9,37],[-9,43],[-2,44],[-4,48],[2,51],[5,53],[9,54],[9,57],[11,56],[13,54],[19,54],[21,57],[24,59],[29,60],[24,60],[21,61],[22,65],[24,66],[21,65],[17,61],[18,59],[16,56],[13,55],[11,59],[5,59],[5,62],[11,65],[15,69],[25,71],[31,70],[41,67],[44,68],[55,69],[68,69],[73,73],[80,73],[100,77],[112,74],[130,72],[142,73],[160,70],[170,70],[180,69],[180,66],[178,64],[172,61],[163,60],[162,56],[156,51],[156,57],[152,59],[142,59],[137,54],[141,53],[140,48],[133,43],[129,41],[128,36],[126,34],[126,37],[122,40],[118,39],[122,37],[119,34],[122,30],[120,26],[114,22],[109,21],[106,19],[109,13],[106,9],[103,13],[100,13],[100,7],[104,1],[101,3],[98,8],[98,16],[94,16],[91,22],[87,21],[80,15],[80,10],[77,8],[73,16],[72,21],[68,24],[62,25],[57,26],[54,27],[50,30],[48,30],[51,26],[56,24],[59,22],[55,17],[45,13],[43,13],[39,21],[35,28],[36,36],[30,36],[27,37],[26,40],[23,40],[23,37],[21,38],[19,41],[14,45],[12,44],[18,40],[16,38],[15,40],[12,42],[9,44],[3,43],[0,39],[-2,37],[-5,36]],
    [[-5,50],[1,51],[0,53],[-2,56],[-3,58],[-6,57],[-4,54],[-5,52]],
    [[-10,52],[-6,52],[-6,55],[-10,54]],
    [[130,31],[132,34],[136,34],[140,35],[141,38],[141,41],[140,41],[139,38],[136,36],[131,34]],
    [[140,42],[145,43],[144,45],[141,45]],
    [[95,5],[98,4],[104,-2],[106,-6],[102,-4],[97,2]],
    [[105,-6],[114,-7],[114,-8],[106,-7]],
    [[109,1],[113,3],[117,7],[119,5],[118,1],[116,-4],[110,-3]],
    [[131,-1],[138,-2],[145,-5],[150,-10],[143,-9],[138,-8],[132,-4]],
    [[120,18],[122,18],[124,13],[126,7],[122,7],[121,13]],
    [[114,-22],[122,-18],[129,-15],[131,-12],[136,-12],[136,-15],[141,-17],[142,-11],[146,-19],[153,-26],[153,-31],[150,-37],[146,-39],[140,-38],[136,-35],[131,-32],[124,-33],[116,-35],[115,-31],[113,-25]],
    [[173,-35],[178,-38],[175,-41],[173,-39]],
    [[172,-41],[174,-42],[170,-46],[167,-46]],
    [[80,9],[82,7],[81,6],[80,7]],
    [[-24,65],[-18,66],[-14,65],[-18,63],[-22,64]],
    [[-84,22],[-80,23],[-75,20],[-78,20]]
  ];

  const PK = [
    [61,25.2],[61.6,29.5],[60.9,29.9],[62.5,29.4],[66.3,29.9],[66.4,31],[69.3,31.9],[69.5,33],
    [70.3,33.4],[70,34],[71.1,34.4],[71.6,36.4],[73,36.9],[74.5,37],[75.9,36],[77.8,35.5],
    [77,34.9],[74.3,34.7],[73.9,33.2],[74.6,32.7],[75.3,32.3],[74.6,31.1],[73.9,30],[72.9,29],
    [71.9,27.9],[70.6,28],[69.5,26.8],[70.2,25.7],[71.1,24.4],[68.8,24.3],[68.2,23.7],[67.4,24.7],
    [66.7,25],[64.5,25.2]
  ];

  const inPoly = (x, y, poly) => {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const a = poly[i];
      const b = poly[j];
      if ((a[1] > y) !== (b[1] > y) && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) {
        inside = !inside;
      }
    }
    return inside;
  };
  const isLand = (lon, lat) => lat < -72 || LAND.some((p) => inPoly(lon, lat, p));
  const D2R = Math.PI / 180;
  const vec = (lon, lat) => {
    const c = Math.cos(lat * D2R);
    return [c * Math.sin(lon * D2R), Math.sin(lat * D2R), c * Math.cos(lon * D2R)];
  };

  const HOME = { lon: LOC.lon ?? 70.9487, lat: LOC.lat ?? 28.9394 };
  const L0 = [];
  const L1 = [];
  const L2 = [];

  (function buildGlobeLOD() {
    const N = 15000;
    const ga = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (2 * (i + 0.5)) / N;
      const lat = Math.asin(y) / D2R;
      let lon = ((i * ga) / D2R) % 360;
      if (lon > 180) lon -= 360;
      if (isLand(lon, lat) && !inPoly(lon, lat, PK)) L0.push(vec(lon, lat));
    }
    for (let lat = 6; lat <= 46; lat += 0.75) {
      for (let lon = 54; lon <= 100; lon += 0.75) {
        const x = lon + (Math.round(lat / 0.75) % 2) * 0.37;
        const pk = inPoly(x, lat, PK);
        if (pk || isLand(x, lat)) {
          const v = vec(x, lat);
          v.push(pk ? 1 : 0);
          L1.push(v);
        }
      }
    }
    for (let lat = 24; lat <= 34; lat += 0.16) {
      for (let lon = 66; lon <= 76; lon += 0.16) {
        const x = lon + (Math.round(lat / 0.16) % 2) * 0.08;
        const v = vec(x, lat);
        v.push(inPoly(x, lat, PK) ? 1 : 0);
        L2.push(v);
      }
    }
  })();

  const earth = $('#location');
  const cv = $('#globe');
  const ctx = cv.getContext('2d');
  const altEl = $('#alt');
  const earthCopy = $('#earthCopy');
  const earthTop = $('.earth-top');

  let ep = 0;
  let epS = 0;
  let cw = 0;
  let ch = 0;
  let dpr = 1;
  let orbit = 0;
  let lastT = 0;

  function sizeCanvas() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    cw = cv.clientWidth;
    ch = cv.clientHeight;
    cv.width = Math.round(cw * dpr);
    cv.height = Math.round(ch * dpr);
  }

  const hash = (i, j) => {
    const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };

  const fmtAlt = (km) =>
    km >= 10
      ? Math.round(km).toLocaleString('en-US') + ' km'
      : km >= 1
      ? km.toFixed(1) + ' km'
      : Math.round(km * 100) * 10 + ' m';

  function earthFrame(now) {
    const r = earth.getBoundingClientRect();
    if (r.bottom < -50 || r.top > innerHeight + 50) return;
    if (cv.clientWidth !== cw || cv.clientHeight !== ch) sizeCanvas();

    const CT = getActiveCanvasTheme();

    ep = clamp(-r.top / Math.max(1, r.height - ch));
    epS = still ? ep : epS + (ep - epS) * 0.14;
    const p = epS;
    const t = still ? 0 : now / 1000;
    const mobile = cw <= 860;

    const settle = ease(clamp(p / 0.14));
    const zt = ease(clamp((p - 0.08) / 0.46));
    const gt = clamp((p - 0.48) / 0.36);
    const fin = ease(clamp((p - 0.84) / 0.12));

    const dt = Math.min(0.05, Math.max(0, (now - lastT) / 1000));
    lastT = now;
    if (!still) orbit += dt * 0.26 * fin;

    const cx = cw * (mobile ? 0.5 : lerp(0.5, 0.66, fin)) * dpr;
    const cy = ch * (mobile ? lerp(0.46, 0.5, gt) : lerp(0.52, 0.64, gt)) * dpr;
    const R0 = Math.min(cw * (mobile ? 0.42 : 0.3), ch * (mobile ? 0.3 : 0.37)) * dpr;
    const zoom = Math.exp(zt * Math.log(90));
    const R = R0 * zoom;

    const lon0 = lerp(54 + Math.sin(t * 0.25) * 9, HOME.lon, settle);
    const lat0 = lerp(16, HOME.lat, settle);
    const cl = Math.cos(lon0 * D2R);
    const sl = Math.sin(lon0 * D2R);
    const cp = Math.cos(lat0 * D2R);
    const sp = Math.sin(lat0 * D2R);
    const proj = (v) => {
      const x = v[0] * cl - v[2] * sl;
      const z1 = v[0] * sl + v[2] * cl;
      return [x, v[1] * cp - z1 * sp, v[1] * sp + z1 * cp];
    };

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = CT.bg;
    ctx.fillRect(0, 0, cv.width, cv.height);

    const globeA = 1 - clamp((zoom - 30) / 50);

    if (globeA > 0) {
      ctx.globalAlpha = globeA;
      let g = ctx.createRadialGradient(cx, cy, R * 0.96, cx, cy, R * 1.22);
      g.addColorStop(0, CT.atmo);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.22, 0, Math.PI * 2);
      ctx.fill();

      g = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
      g.addColorStop(0, CT.globeTop);
      g.addColorStop(1, CT.globeBot);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = CT.stroke;
      ctx.lineWidth = dpr;
      ctx.stroke();

      const hq = proj(vec(HOME.lon - 2.0, HOME.lat + 0.5));
      const ha = (1 - clamp((zoom - 2.5) / 5)) * clamp(hq[2] * 3);
      if (ha > 0) {
        const hx = cx + hq[0] * R;
        const hy = cy - hq[1] * R;
        g = ctx.createRadialGradient(hx, hy, 0, hx, hy, R * 0.3);
        g.addColorStop(0, CT.halo);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = globeA * ha;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(hx, hy, R * 0.3, 0, Math.PI * 2);
        ctx.fill();
      }

      const pad = 20 * dpr;
      const W = cv.width;
      const H = cv.height;
      const drawDots = (set, size, alpha, hotAlpha) => {
        for (let i = 0; i < set.length; i++) {
          const hot = set[i][3];
          const a = hot ? hotAlpha : alpha;
          if (a <= 0) continue;
          const q = proj(set[i]);
          if (q[2] <= 0) continue;
          const x = cx + q[0] * R;
          const y = cy - q[1] * R;
          if (x < -pad || y < -pad || x > W + pad || y > H + pad) continue;
          ctx.fillStyle = hot ? CT.dotHot : CT.dotBase;
          ctx.globalAlpha = globeA * a * (hot ? 1 : 0.28 + 0.52 * q[2]);
          const s = size * (hot ? 1.2 : 1);
          ctx.fillRect(x - s / 2, y - s / 2, s, s);
        }
      };

      const lz = Math.log(zoom);
      drawDots(L0, dpr * (1.5 + 0.5 * lz), 1 - clamp((zoom - 5) / 6) * 0.7, 0);
      drawDots(
        L1,
        dpr * (1.5 + 0.45 * lz),
        clamp((zoom - 2.2) / 3) * (1 - clamp((zoom - 22) / 20) * 0.6),
        1 - clamp((zoom - 14) / 12)
      );
      drawDots(L2, dpr * (1 + 0.4 * lz), clamp((zoom - 12) / 10) * 0.8, clamp((zoom - 12) / 10));

      const q = proj(vec(HOME.lon, HOME.lat));
      if (q[2] > 0.05) {
        const x = cx + q[0] * R;
        const y = cy - q[1] * R;
        const pRing = (t * 0.8) % 1;
        ctx.globalAlpha = globeA * (1 - pRing);
        ctx.strokeStyle = CT.marker;
        ctx.lineWidth = 1.5 * dpr;
        ctx.beginPath();
        ctx.arc(x, y, (6 + pRing * 24) * dpr, 0, Math.PI * 2);
        ctx.stroke();

        ctx.globalAlpha = globeA;
        ctx.fillStyle = CT.marker;
        ctx.beginPath();
        ctx.arc(x, y, 4.5 * dpr, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = `800 ${12 * dpr}px Manrope, sans-serif`;
        ctx.fillStyle = CT.label;
        ctx.textBaseline = 'middle';
        const markerTxt =
          zoom < 5
            ? LOC.countryLabel || 'PAKISTAN'
            : zoom < 35
            ? LOC.regionLabel || 'PUNJAB'
            : LOC.cityLabel || 'LIAQUATPUR';
        ctx.fillText(markerTxt, x + 16 * dpr, y);
      }
      ctx.globalAlpha = 1;
    }

    if (gt > 0) {
      const a = clamp(gt / 0.35);
      const sc = lerp(0.22, mobile ? 0.8 : 1.25, easeOut(gt)) * dpr;
      const ang = -0.6 + (1 - gt) * 0.5 + orbit;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const CELL = 118;
      const B = 46;
      const SQ = 0.58;

      const G = (x, y, h) => {
        const xr = x * ca - y * sa;
        const yr = x * sa + y * ca;
        return [cx + xr * sc, cy + yr * sc * SQ - h * sc, yr];
      };
      const rise = easeOut(clamp((gt - 0.15) / 0.6));
      const poly = (pts) => {
        ctx.beginPath();
        pts.forEach((q, k) => (k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
        ctx.closePath();
      };

      const drawIsoBox = (hx, hy, z0, z1, cols, paint) => {
        const corners = [[-hx, -hy], [hx, -hy], [hx, hy], [-hx, hy]];
        const bs = corners.map((q) => G(q[0], q[1], z0));
        const tp = corners.map((q) => G(q[0], q[1], z1));
        const faces = [0, 1, 2, 3]
          .map((k) => ({ k, n: (k + 1) % 4, d: (bs[k][2] + bs[(k + 1) % 4][2]) / 2 }))
          .sort((u, v) => u.d - v.d);

        faces.forEach((f, idx) => {
          ctx.fillStyle = cols[idx % 2];
          poly([bs[f.k], bs[f.n], tp[f.n], tp[f.k]]);
          ctx.fill();
          if (paint && f.d > 0) {
            let A = tp[f.k];
            let Bp = tp[f.n];
            if (Bp[0] < A[0]) [A, Bp] = [Bp, A];
            const L = 2 * (f.k % 2 ? hy : hx);
            ctx.save();
            ctx.setTransform((Bp[0] - A[0]) / L, (Bp[1] - A[1]) / L, 0, sc * rise, A[0], A[1]);
            paint(L, (z1 - z0) / rise, idx);
            ctx.restore();
          }
        });
        ctx.fillStyle = cols[2];
        poly(tp);
        ctx.fill();
        ctx.strokeStyle = CT.stroke;
        ctx.lineWidth = dpr;
        ctx.stroke();
      };

      const towerPaint = (L, Hh, idx) => {
        const floors = Math.round(Hh / 24);
        const cols = Math.max(2, Math.floor((L - 10) / 15));
        const pw = (L - 10) / cols;
        for (let f = 0; f < floors; f++) {
          for (let c = 0; c < cols; c++) {
            ctx.fillStyle = hash(c + idx * 7, f) > 0.42 ? CT.winLit : CT.winDim;
            ctx.fillRect(5 + c * pw + 2, f * 24 + 6, pw - 4, 13);
          }
        }
      };

      const podiumPaint = (L) => {
        ctx.shadowColor = CT.signGlow;
        ctx.shadowBlur = 14 * dpr;
        ctx.fillStyle = CT.signBg;
        ctx.fillRect(3, 3, L - 6, 18);
        ctx.shadowBlur = 0;

        const T = LOC.towerBanner || 'DEARZOHAIB';
        ctx.font = '800 9px Manrope, sans-serif';
        const fs = Math.min(9, (9 * (L - 14)) / Math.max(1, ctx.measureText(T).width));
        ctx.font = `800 ${fs}px Manrope, sans-serif`;
        ctx.fillStyle = CT.signText;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(T, L / 2, 12.5);

        const n = 3;
        const w = (L - 12) / n;
        for (let i = 0; i < n; i++) {
          ctx.fillStyle = i === 1 ? CT.doorAccent : CT.winDim;
          ctx.fillRect(6 + i * w + 3, 28, w - 6, 20);
        }
      };

      const cells = [];
      for (let i = -8; i <= 8; i++) {
        for (let j = -8; j <= 8; j++) {
          cells.push([i, j, G(i * CELL, j * CELL, 0)[2]]);
        }
      }
      cells.sort((u, v) => u[2] - v[2]);
      ctx.lineJoin = 'round';

      for (const [i, j] of cells) {
        if (i === 0 && j === 0) {
          ctx.globalAlpha = a;
          poly([G(-56, -56, 0), G(56, -56, 0), G(56, 56, 0), G(-56, 56, 0)]);
          ctx.fillStyle = CT.padFill;
          ctx.fill();
          if (rise > 0.02) {
            drawIsoBox(52, 44, 0, 48 * rise, CT.podium, podiumPaint);
            drawIsoBox(44, 36, 48 * rise, 236 * rise, CT.tower, towerPaint);
            drawIsoBox(14, 12, 236 * rise, 250 * rise, CT.cap);
          }
          continue;
        }
        const hv = hash(i, j);
        const openLot = hv < 0.14;
        const fade = a * clamp(1.5 - Math.hypot(i, j) / 7);
        if (fade <= 0) continue;
        const h = (openLot ? 0 : 8 + hv * 36) * rise;
        const x0 = i * CELL - B;
        const x1 = i * CELL + B;
        const y0 = j * CELL - B;
        const y1 = j * CELL + B;
        const bs = [G(x0, y0, 0), G(x1, y0, 0), G(x1, y1, 0), G(x0, y1, 0)];
        const tp = [G(x0, y0, h), G(x1, y0, h), G(x1, y1, h), G(x0, y1, h)];

        ctx.globalAlpha = fade;
        if (h > 0) {
          for (let k = 0; k < 4; k++) {
            const n = (k + 1) % 4;
            ctx.fillStyle = k % 2 ? CT.citySideA : CT.citySideB;
            poly([bs[k], bs[n], tp[n], tp[k]]);
            ctx.fill();
          }
        }
        ctx.fillStyle = openLot ? CT.cityLot : CT.cityTop;
        ctx.strokeStyle = CT.cityStroke;
        ctx.lineWidth = dpr;
        poly(tp);
        ctx.fill();
        ctx.stroke();
      }

      const drop = easeOut(clamp((gt - 0.5) / 0.35));
      if (drop > 0) {
        const top = G(0, 0, 250 * rise);
        const s = dpr * (mobile ? 0.75 : 1.05);
        const pyL = top[1] - 6 * dpr;
        const py =
          top[1] -
          (lerp(240, 6, drop) + Math.abs(Math.sin(t * 3.2)) * 18 * clamp((gt - 0.85) / 0.1)) * dpr;

        ctx.globalAlpha = drop;
        ctx.fillStyle = CT.pinFill;
        ctx.beginPath();
        ctx.moveTo(top[0], py);
        ctx.bezierCurveTo(top[0] - 26 * s, py - 30 * s, top[0] - 20 * s, py - 62 * s, top[0], py - 62 * s);
        ctx.bezierCurveTo(top[0] + 20 * s, py - 62 * s, top[0] + 26 * s, py - 30 * s, top[0], py);
        ctx.fill();
        ctx.fillStyle = CT.pinHole;
        ctx.beginPath();
        ctx.arc(top[0], py - 40 * s, 8 * s, 0, Math.PI * 2);
        ctx.fill();

        const la = clamp((gt - 0.8) / 0.18);
        if (la > 0) {
          ctx.globalAlpha = la;
          if (!mobile) {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'alphabetic';
            ctx.font = `600 ${24 * dpr}px Fraunces, Georgia, serif`;
            ctx.fillStyle = CT.label;
            ctx.fillText(CFG.brandName || 'DearZohaib', top[0], pyL - 96 * s);
            ctx.font = `700 ${10.5 * dpr}px Manrope, sans-serif`;
            ctx.fillStyle = CT.marker;
            ctx.fillText(LOC.towerSubtitle || 'LIAQUATPUR · REMOTE WORLDWIDE', top[0], pyL - 78 * s);
          }

          const cs = [[-52, -44], [52, -44], [52, 44], [-52, 44]].map((q) => G(q[0], q[1], 36 * rise));
          const P = cs.reduce((m, q) => ((mobile ? q[0] > m[0] : q[0] < m[0]) ? q : m));
          const dir = mobile ? 1 : -1;
          const ex = P[0] + dir * (mobile ? 18 : 60) * dpr;

          ctx.strokeStyle = CT.marker;
          ctx.lineWidth = 1.5 * dpr;
          ctx.beginPath();
          ctx.moveTo(P[0], P[1]);
          ctx.lineTo(ex, P[1]);
          ctx.stroke();

          ctx.fillStyle = CT.marker;
          ctx.beginPath();
          ctx.arc(P[0], P[1], 3.5 * dpr, 0, Math.PI * 2);
          ctx.fill();

          ctx.textAlign = mobile ? 'left' : 'right';
          ctx.textBaseline = 'middle';
          ctx.font = `800 ${10.5 * dpr}px Manrope, sans-serif`;
          ctx.fillText(LOC.studioBadge || 'DZ STUDIO', ex + dir * 8 * dpr, P[1] - (mobile ? 0 : 9 * dpr));
          if (!mobile) {
            ctx.font = `600 ${15 * dpr}px Fraunces, Georgia, serif`;
            ctx.fillStyle = CT.noteSub;
            ctx.fillText(LOC.studioNote || 'Remote Worldwide', ex - 8 * dpr, P[1] + 9 * dpr);
          }
        }
        ctx.textAlign = 'start';
      }
      ctx.globalAlpha = 1;
    }

    altEl.textContent = fmtAlt(12000 * Math.exp(-10.6 * ease(clamp((p - 0.08) / 0.74))));
    earthCopy.style.opacity = fin;
    earthCopy.style.transform = mobile
      ? `translate3d(0,${(1 - fin) * 30}px,0)`
      : `translate3d(${(1 - fin) * -30}px,0,0)`;
    earthCopy.style.pointerEvents = fin > 0.5 ? 'auto' : 'none';
    earthTop.style.opacity = 1 - clamp(gt * 3);
    altEl.parentNode.parentNode.style.opacity = mobile ? 1 - fin : 1;
  }

  /* ========================================================================
     10. Main Render Loop
     ======================================================================== */
  function frame(now) {
    heroFrame(now);
    aboutFrame();
    courseFrame(now);
    typeFrame(now);
    earthFrame(now);
    requestAnimationFrame(frame);
  }

  addEventListener('resize', sizeCanvas, { passive: true });
  sizeCanvas();
  requestAnimationFrame(frame);
})();
