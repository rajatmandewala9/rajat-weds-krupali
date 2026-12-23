/**
 * SHUBH VIVAH — Interactive Royal Wedding Invitation Engine
 */
(function () {
  "use strict";

  const cfg = window.WEDDING_CONFIG;
  if (!cfg) return;

  /* ------------------------------------------------------------------
     SVG Ornamental Library (Garlands, Bells, Lotus, Royal Avatars)
     ------------------------------------------------------------------ */
  const SVG = {
    lotus: `<svg viewBox="0 0 36 26" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
      <path d="M18 3c3 4.8 3.6 9 0 14.5C14.4 12 15 7.8 18 3Z" fill="currentColor" fill-opacity="0.26"/>
      <path d="M18 17.5c5.2-1.5 9-5 10.2-10.2-5 1.2-8.4 4.2-10.2 10.2Z" fill="currentColor" fill-opacity="0.18"/>
      <path d="M18 17.5c-5.2-1.5-9-5-10.2-10.2 5 1.2 8.4 4.2 10.2 10.2Z" fill="currentColor" fill-opacity="0.18"/>
      <path d="M6 21c4 .4 7.8-.6 12-2.2 4.2 1.6 8 2.6 12 2.2" stroke-linecap="round"/>
      <circle cx="18" cy="23.2" r="1.7" fill="currentColor"/>
    </svg>`,

    heart: `<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
      <path d="M12 21s-7.4-4.5-9.6-9C.6 8.3 2.8 4.6 6.7 4.6c2.2 0 3.9 1.2 5.3 2.9 1.4-1.7 3.1-2.9 5.3-2.9 3.9 0 6.1 3.7 4.3 7.4-2.2 4.5-9.6 9-9.6 9Z"/>
    </svg>`,

    brassBell: `<svg viewBox="0 0 30 46" fill="none" aria-hidden="true">
      <line x1="15" y1="0" x2="15" y2="9" stroke="#9A6D21" stroke-width="2"/>
      <circle cx="15" cy="10" r="3" fill="#E6B85C" stroke="#7A5218" stroke-width="1"/>
      <path d="M15 12 C9 13, 7 21, 5 32 L25 32 C23 21, 21 13, 15 12Z" fill="#D4A24C" stroke="#7A5218" stroke-width="1"/>
      <ellipse cx="15" cy="32" rx="10.5" ry="3" fill="#B27F2B" stroke="#6E4914" stroke-width="1"/>
      <circle cx="15" cy="36" r="2.8" fill="#F4D78C" stroke="#7A5218" stroke-width="1"/>
    </svg>`,

    archGarland: `<svg viewBox="0 0 340 106" fill="none" preserveAspectRatio="none" aria-hidden="true">
      <path d="M10 98 Q170 -6 330 98" stroke="#2D5720" stroke-width="13" stroke-linecap="round"/>
      ${buildArcGarland(340, 17, 14, 96, 15)}
      <circle cx="170" cy="17" r="10" fill="#E87893" stroke="#9C2C4B" stroke-width="1"/>
      <circle cx="170" cy="17" r="4" fill="#FFD4DF"/>
      <circle cx="104" cy="34" r="8" fill="#F492AA" stroke="#9C2C4B" stroke-width="0.9"/>
      <circle cx="236" cy="34" r="8" fill="#F492AA" stroke="#9C2C4B" stroke-width="0.9"/>
    </svg>`,

    plaqueGarland: `<svg viewBox="0 0 360 52" fill="none" preserveAspectRatio="none" aria-hidden="true">
      <path d="M10 10 Q90 46 180 14 Q270 46 350 10" stroke="#2C5620" stroke-width="8" stroke-linecap="round"/>
      ${buildWaveGarland(360, 17)}
      <circle cx="180" cy="16" r="8.5" fill="#E87893" stroke="#9C2C4B" stroke-width="1"/>
      <circle cx="180" cy="16" r="3.4" fill="#FFE0E8"/>
    </svg>`,

    sideFlora: `<svg viewBox="0 0 84 128" fill="none" aria-hidden="true">
      <path d="M48 64 C18 42, 8 24, 12 14 C28 22, 46 42, 54 60Z" fill="#315E23"/>
      <path d="M50 68 C14 62, 4 50, 6 38 C22 40, 42 52, 52 64Z" fill="#3D702B"/>
      <path d="M48 72 C18 88, 10 108, 15 118 C30 108, 44 88, 52 74Z" fill="#274C1B"/>
      <g transform="translate(33, 80) scale(0.7)">
        <line x1="15" y1="0" x2="15" y2="9" stroke="#9A6D21" stroke-width="2"/>
        <path d="M15 11 C9 12, 7 20, 5 30 L25 30 C23 20, 21 12, 15 11Z" fill="#D4A24C" stroke="#7A5218" stroke-width="1.2"/>
        <circle cx="15" cy="34" r="3" fill="#F2D487"/>
      </g>
      <circle cx="44" cy="44" r="12.5" fill="#EE6B10"/><circle cx="44" cy="44" r="8.5" fill="#FFB332"/>
      <circle cx="58" cy="64" r="14" fill="#E35F09"/><circle cx="58" cy="64" r="9.5" fill="#F7A21E"/>
      <circle cx="40" cy="78" r="11" fill="#EE6B10"/><circle cx="40" cy="78" r="7" fill="#FFBD44"/>
      <circle cx="32" cy="58" r="8.5" fill="#E87893"/><circle cx="32" cy="58" r="3.6" fill="#FFE0E8"/>
    </svg>`,

    mandalaNode: (color) => `<svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="12" fill="${color}" fill-opacity="0.22" stroke="${color}" stroke-width="1.4"/>
      <path d="M16 4c2.4 4.2 2.4 7.8 0 12-2.4-4.2-2.4-7.8 0-12Z" fill="${color}"/>
      <path d="M16 28c2.4-4.2 2.4-7.8 0-12-2.4 4.2-2.4 7.8 0 12Z" fill="${color}"/>
      <path d="M4 16c4.2-2.4 7.8-2.4 12 0-4.2 2.4-7.8 2.4-12 0Z" fill="${color}"/>
      <path d="M28 16c-4.2-2.4-7.8-2.4-12 0 4.2 2.4 7.8 2.4 12 0Z" fill="${color}"/>
      <circle cx="16" cy="16" r="3.6" fill="#F2D487" stroke="#5E111B" stroke-width="1"/>
    </svg>`,

    avatarMale: `<svg viewBox="0 0 160 170" fill="none" aria-hidden="true">
      <!-- Royal Sherwani & Maroon Stole -->
      <path d="M22 170 C24 128, 48 112, 80 112 C112 112, 136 128, 138 170Z" fill="#F6E8C8" stroke="#C59842" stroke-width="2"/>
      <path d="M80 112 L80 170" stroke="#C59842" stroke-width="2"/>
      <path d="M42 120 C50 138, 52 152, 54 170 L34 170 C34 150, 36 134, 42 120Z" fill="#8E1C28" stroke="#D4A948" stroke-width="1.4"/>
      <path d="M118 120 C110 138, 108 152, 106 170 L126 170 C126 150, 124 134, 118 120Z" fill="#8E1C28" stroke="#D4A948" stroke-width="1.4"/>
      <!-- Pearl Necklace -->
      <path d="M62 116 Q80 142 98 116" stroke="#FFF4DE" stroke-width="4" stroke-dasharray="3 3.5" stroke-linecap="round"/>
      <!-- Neck & Face -->
      <rect x="70" y="96" width="20" height="22" rx="8" fill="#E3B18A"/>
      <ellipse cx="80" cy="79" rx="23" ry="26" fill="#E8BA94"/>
      <!-- Dignified Mustache -->
      <path d="M68 88 Q80 82 92 88 Q84 91 80 87 Q76 91 68 88Z" fill="#2A1812"/>
      <!-- Rajasthani Safa Turban & Kalgi -->
      <path d="M51 64 C50 38, 72 28, 92 32 C108 35, 114 48, 109 66 C94 60, 68 60, 51 64Z" fill="#F2E2BD" stroke="#C9993E" stroke-width="2"/>
      <path d="M55 56 C72 44, 92 44, 107 58" stroke="#9B2330" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M60 44 C76 36, 94 38, 104 48" stroke="#D4A948" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M98 34 L106 16 L110 34Z" fill="#D4A948" stroke="#7A5218" stroke-width="1"/>
      <circle cx="99" cy="40" r="4.5" fill="#9B2330" stroke="#F2D487" stroke-width="1.3"/>
    </svg>`,

    avatarFemale: `<svg viewBox="0 0 160 170" fill="none" aria-hidden="true">
      <!-- Emerald Blouse & Red Gold Saree -->
      <path d="M22 170 C24 128, 48 112, 80 112 C112 112, 136 128, 138 170Z" fill="#1C6344" stroke="#D4A948" stroke-width="1.8"/>
      <path d="M36 170 C44 134, 72 120, 126 118 L138 170Z" fill="#991E2B" stroke="#E8BC5C" stroke-width="2"/>
      <path d="M54 118 C48 136, 42 154, 40 170" stroke="#F2D487" stroke-width="2.5" stroke-dasharray="5 3"/>
      <!-- Jewelry Necklace -->
      <path d="M60 116 Q80 138 100 116" stroke="#F2D487" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="80" cy="129" r="4" fill="#991E2B" stroke="#F2D487" stroke-width="1.2"/>
      <!-- Neck, Hair Bun with Gajra & Face -->
      <circle cx="80" cy="46" r="24" fill="#281612"/>
      <path d="M58 58 Q80 34 102 58" stroke="#FFF6E6" stroke-width="5" stroke-dasharray="4 4" stroke-linecap="round"/>
      <rect x="71" y="96" width="18" height="22" rx="7" fill="#E6B691"/>
      <ellipse cx="80" cy="79" rx="21.5" ry="24.5" fill="#EBC09D"/>
      <!-- Hair Parting & Maang Tikka -->
      <path d="M59 73 C60 54, 72 48, 80 54 C88 48, 100 54, 101 73 C94 64, 86 60, 80 60 C74 60, 66 64, 59 73Z" fill="#281612"/>
      <line x1="80" y1="53" x2="80" y2="66" stroke="#F2D487" stroke-width="1.6"/>
      <circle cx="80" cy="67" r="3" fill="#F2D487" stroke="#991E2B" stroke-width="0.9"/>
      <!-- Bindi & Earrings -->
      <circle cx="80" cy="75" r="2" fill="#991E2B"/>
      <circle cx="58" cy="86" r="3.5" fill="#F2D487"/>
      <circle cx="102" cy="86" r="3.5" fill="#F2D487"/>
    </svg>`,

    icons: {
      calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="3"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
      clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>`,
      pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
      shirt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/></svg>`,
      note: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
      sun: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>`,
      leaf: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 5c-9 0-14 5-14 14 9 0 14-5 14-14Z"/><path d="M5 19l7-7"/></svg>`,
      music: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
      ring: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="14" r="6"/><path d="M9 6l3-3 3 3-3 2-3-2Z"/></svg>`,
      cheers: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 22h8M12 15v7M7 3h10l-1 7a4 4 0 0 1-8 0L7 3Z"/></svg>`,
      utensils: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,
      phone: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
      whatsapp: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20.5 3.5A11.8 11.8 0 0 0 12 0C5.4 0 0 5.4 0 12c0 2.1.5 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.5-8.4ZM12 21.8c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.7 9.7 0 0 1 2.2 12C2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9 1.9 1.8 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8Zm5.4-7.3c-.3-.2-1.8-.9-2-.9-.3-.1-.5-.2-.7.1-.2.3-.8 1-.9 1.1-.2.2-.3.2-.6.1-1.7-.9-2.8-1.5-3.9-3.4-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.8s1.2 3.3 1.4 3.5c.2.2 2.4 3.6 5.8 5.1 2.1.9 3 .9 4 .8.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3Z"/></svg>`
    }
  };

  function buildArcGarland(w, count, startX, yEnd, yApex) {
    let out = "";
    const endX = w - startX;
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const x = (1 - t) * (1 - t) * startX + 2 * (1 - t) * t * (w / 2) + t * t * endX;
      const y = (1 - t) * (1 - t) * yEnd + 2 * (1 - t) * t * yApex + t * t * yEnd;
      const alt = i % 2 === 0;
      const r = alt ? 9 : 8;
      out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${alt ? "#EE6B10" : "#F59B1D"}"/>`;
      out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * 0.55).toFixed(1)}" fill="${alt ? "#FFB732" : "#FFD973"}"/>`;
    }
    return out;
  }

  function buildWaveGarland(w, count) {
    let out = "";
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const x = 14 + t * (w - 28);
      const half = t <= 0.5 ? t * 2 : (1 - t) * 2;
      const y = 12 + Math.sin(half * Math.PI) * 18;
      const alt = i % 2 === 0;
      out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${alt ? 7.6 : 6.8}" fill="${alt ? "#EE6B10" : "#F59B1D"}"/>`;
      out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${alt ? 4.2 : 3.7}" fill="${alt ? "#FFB732" : "#FFE082"}"/>`;
    }
    return out;
  }

  const DIAMOND_DIVIDER_HTML = `
    <div class="diamond-divider" aria-hidden="true">
      <div class="diamond-divider__cluster">
        <span class="diamond-divider__dot"></span>
        <span class="diamond-divider__grid"><span></span><span></span><span></span><span></span></span>
        <span class="diamond-divider__dot"></span>
      </div>
    </div>`;

  const setText = (id, v) => {
    const el = document.getElementById(id);
    if (el && v !== undefined) el.textContent = v;
  };
  const setSrc = (id, v) => {
    const el = document.getElementById(id);
    if (el && v) el.src = v;
  };

  /* ------------------------------------------------------------------
     Hydrate Sections from WEDDING_CONFIG
     ------------------------------------------------------------------ */
  function hydrate() {
    document.title = `${cfg.brandTitle} — ${cfg.couple.displayTitle}`;
    setText("top-bar-text", cfg.previewBanner);
    setText("music-label", cfg.music.label || "Music");

    // Gateway
    setSrc("gate-img-left", cfg.couple.gatewayImage);
    setSrc("gate-img-right", cfg.couple.gatewayImage);
    setText("gate-kicker", cfg.couple.tagline);
    setText("gate-names", cfg.couple.displayTitle);

    // Personalized Guest Greeting (?guest=Amit+Uncle+%26+Family) + silent D1 view log
    const guestParam = (new URLSearchParams(window.location.search).get("guest") || "").trim();
    const guestWrap = document.getElementById("gate-guest-welcome");
    const guestNameEl = document.getElementById("gate-guest-name");
    if (guestParam && guestWrap && guestNameEl) {
      const cleanGuest = guestParam.slice(0, 80);
      guestNameEl.textContent = cleanGuest;
      guestWrap.hidden = false;

      // Silent, non-blocking open log (records a new entry with device/location details on every invite open)
      if (cfg.trackerApiUrl && !window.__svTracked) {
        window.__svTracked = true;
        let screenSize = "";
        try { screenSize = `${window.screen.width}x${window.screen.height}`; } catch (_e) {}
        let tz = "";
        try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (_e) {}
        let ref = "";
        try { ref = document.referrer || "Direct / WhatsApp"; } catch (_e) {}
        fetch(`${cfg.trackerApiUrl.replace(/\/$/, "")}/api/track`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            guest: cleanGuest,
            screen: screenSize,
            language: navigator.language || "",
            timezone: tz,
            referrer: ref
          }),
          keepalive: true
        }).catch(() => {});
      }
    }

    // Hero
    setSrc("hero-img", cfg.couple.heroImage);
    setText("hero-invocation", cfg.invocation);
    setText("hero-groom", cfg.couple.groomFirst);
    setText("hero-bride", cfg.couple.brideFirst);

    // Date plaque
    setText("plaque-date", cfg.weddingDate.bannerDate);
    setText("plaque-venue", cfg.weddingDate.bannerVenue);

    // Save the Date card (already revealed)
    setText("scratch-title", cfg.scratchCard.title);
    setText("scratch-sub", cfg.scratchCard.subtitle);
    setText("scratch-headline", cfg.scratchCard.headline);
    setText("scratch-date", cfg.scratchCard.date);
    setText("scratch-time", cfg.scratchCard.time);
    setText("scratch-note", cfg.scratchCard.note);

    // Meet the Couple
    setText("couple-lead", cfg.couple.blessingsLead);
    setText("couple-title", cfg.couple.sectionTitle);
    const coupleRow = document.getElementById("couple-row");
    if (coupleRow) {
      const renderCoupleCard = (p, cls) => `
        <article class="couple-card reveal ${cls}">
          <div class="jharokha-wrap">
            <div class="jharokha-garland">${SVG.archGarland}</div>
            <div class="jharokha-bell jharokha-bell--l">${SVG.brassBell}</div>
            <div class="jharokha-bell jharokha-bell--r">${SVG.brassBell}</div>
            <div class="jharokha-arch">
              <div class="jharokha-arch__inner">
                <img src="${p.photo}" alt="${p.role}, ${p.fullName}" decoding="async" />
              </div>
            </div>
          </div>
          <p class="couple-card__role">${p.role}</p>
          <h3 class="couple-card__name">${p.fullName}</h3>
          <div class="couple-card__rule"></div>
          <p class="couple-card__parents">${p.parents}</p>
        </article>`;
      coupleRow.innerHTML =
        renderCoupleCard(cfg.couple.groom, "delay-1") +
        `<div class="couple-heart reveal" aria-hidden="true">${SVG.heart}</div>` +
        renderCoupleCard(cfg.couple.bride, "delay-2");
    }

    // Our Family
    setText("family-lead", cfg.family.lead);
    setText("family-title", cfg.family.title);
    const famContainer = document.getElementById("family-container");
    if (famContainer) {
      const renderGroup = (heading, members) => `
        <div class="family-group reveal">
          <div class="family-group__heading"><span>${heading}</span></div>
          <div class="family-grid">
            ${members
              .map(
                (m) => `
                <article class="family-card">
                  <div class="family-arch">
                    <div class="family-arch__inner${m.photo ? " family-arch__inner--photo" : ""}">
                      ${m.photo
                        ? `<img src="${m.photo}" alt="${m.role}, ${m.name}" decoding="async" />`
                        : m.gender === "female" ? SVG.avatarFemale : SVG.avatarMale}
                    </div>
                  </div>
                  <div class="family-nameplate">
                    <p class="family-nameplate__role">${m.role}</p>
                    <h4 class="family-nameplate__name">${m.name}</h4>
                  </div>
                </article>`
              )
              .join("")}
          </div>
        </div>`;
      famContainer.innerHTML =
        renderGroup(cfg.family.groomSideTitle, cfg.family.groomSide) +
        renderGroup(cfg.family.brideSideTitle, cfg.family.brideSide);
    }

    // Wedding Events & Festivities (Alternating Vertical Timeline)
    setText("events-lead", cfg.eventsSection.lead);
    setText("events-title", cfg.eventsSection.title);
    const evTimeline = document.getElementById("events-timeline");
    if (evTimeline) {
      evTimeline.innerHTML = cfg.eventsSection.events
        .map((ev, idx) => {
          const isLeft = idx % 2 === 0;
          const slats = [
            { icon: SVG.icons.calendar, text: ev.dateShort },
            { icon: SVG.icons.clock, text: `${ev.timeLabel} ${ev.time}` },
            { icon: SVG.icons.pin, text: ev.venueName }
          ];
          if (ev.dressCode) slats.push({ icon: SVG.icons.shirt, text: `DRESS: ${ev.dressCode}` });
          if (ev.note) slats.push({ icon: SVG.icons.note, text: ev.note });

          return `
            <article class="event-row ${isLeft ? "event-row--plaque-left" : "event-row--plaque-right"} reveal" style="--ev-accent:${ev.accent};--ev-tint:${ev.tint};">
              <div class="event-plaque-col">
                <div class="wooden-hanging">
                  <div class="wooden-crossbar" aria-hidden="true"></div>
                  <div class="wooden-chains" aria-hidden="true"><span></span><span></span></div>
                  <div class="wooden-swing">
                    <div class="wooden-plaque">
                      <div class="wooden-plaque__garland">${SVG.plaqueGarland}</div>
                      <h3 class="wooden-plaque__title">${ev.plaqueTitle}</h3>
                      <p class="wooden-plaque__sub">${ev.plaqueSubtitle}</p>
                    </div>
                    <div class="wooden-slats">
                      ${slats
                        .map(
                          (s) => `
                          <div class="wooden-slat">
                            <span class="wooden-slat__icon">${s.icon}</span>
                            <span class="wooden-slat__text">${s.text}</span>
                          </div>`
                        )
                        .join("")}
                    </div>
                  </div>
                </div>
              </div>

              <div class="event-node" aria-hidden="true">${SVG.mandalaNode(ev.accent)}</div>

              <div class="event-info-col">
                <span class="event-badge">${ev.badge}</span>
                <h3 class="event-info__title">
                  <span>${ev.title}</span>
                  <span class="event-info__title-icon">${SVG.icons[ev.icon] || ""}</span>
                </h3>
                <div class="event-info__rule"></div>
                <ul class="event-meta-list">
                  <li>${SVG.icons.calendar}<span>${ev.dateFull}</span></li>
                  <li>${SVG.icons.clock}<span>${ev.timeLabel === "MUHURAT:" ? "Muhurat: " : ""}${ev.time}</span></li>
                  <li>${SVG.icons.pin}<span><a href="${ev.mapsUrl}" target="_blank" rel="noopener">${ev.venueName}</a>, ${ev.venueAddress}</span></li>
                  ${ev.dressCode ? `<li>${SVG.icons.shirt}<span>Dress Code: <strong>${ev.dressCode}</strong></span></li>` : ""}
                  ${ev.note ? `<li>${SVG.icons.note}<span class="event-meta-note">Note for guests: ${ev.note}</span></li>` : ""}
                </ul>
              </div>
            </article>`;
        })
        .join("");
    }

    // Venue
    setText("venue-lead", cfg.venue.lead);
    setText("venue-title", cfg.venue.title);
    setText("venue-join-lead", cfg.venue.joinLead);
    setText("venue-name", cfg.venue.name);
    setText("venue-address", cfg.venue.address);
    setText("venue-date", cfg.venue.date);
    setText("venue-time", cfg.venue.time);
    const dir = document.getElementById("venue-directions");
    if (dir) {
      dir.href = cfg.venue.directionsUrl;
      dir.textContent = `${cfg.venue.directionsLabel} ›`;
    }
    const mapFrame = document.getElementById("venue-map");
    if (mapFrame && cfg.venue.mapEmbedUrl && !mapFrame.src) mapFrame.src = cfg.venue.mapEmbedUrl;
    const setIcon = (id, html) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = html;
    };
    setIcon("icon-venue-pin", SVG.icons.pin);
    setIcon("icon-venue-cal", SVG.icons.calendar);
    setIcon("icon-venue-clock", SVG.icons.clock);

    // Footer
    setText("footer-blessing", cfg.footer.blessing);
    setText("footer-names", cfg.couple.displayTitle);
    setText("footer-date", cfg.weddingDate.bannerDate);
    setText("footer-hashtag", cfg.footer.hashtag);
    setText("footer-credit", cfg.footer.credit);

    // Populate shared SVG ornaments
    document.querySelectorAll(".js-lotus").forEach((el) => (el.innerHTML = SVG.lotus));
    document.querySelectorAll(".js-side-flora").forEach((el) => (el.innerHTML = SVG.sideFlora));
    document.querySelectorAll(".js-diamond-divider").forEach((el) => (el.innerHTML = DIAMOND_DIVIDER_HTML));

    // Per-letter reveal animation on main headings
    document.querySelectorAll(".js-split-title").forEach((h) => {
      const txt = h.textContent.trim();
      h.innerHTML = [...txt]
        .map((ch, i) =>
          ch === " "
            ? `<span style="display:inline-block;width:0.34em;"> </span>`
            : `<span class="char" style="transition-delay:${Math.min(i * 32, 620)}ms">${ch}</span>`
        )
        .join("");
    });
  }

  /* ------------------------------------------------------------------
     Ambient Royal Instrumental Music (Custom MP3 or Web Audio Synth)
     ------------------------------------------------------------------ */
  const Music = {
    playing: false,
    ctx: null,
    audio: null,
    gain: null,
    oscs: [],
    timer: null,

    toggle() {
      this.playing ? this.stop() : this.start();
    },

    start() {
      if (this.playing) return;
      const btn = document.getElementById("music-btn");
      if (cfg.music && cfg.music.src) {
        if (!this.audio) {
          this.audio = new Audio(cfg.music.src);
          this.audio.loop = true;
          this.audio.volume = 0.5;
          this.audio.addEventListener("error", () => {
            this.audio = null;
            this.playing = false;
            this.startSynth(btn);
          }, { once: true });
        }
        this.audio.play()
          .then(() => {
            this.playing = true;
            if (btn) btn.classList.add("is-playing");
          })
          .catch(() => {
            this.startSynth(btn);
          });
        return;
      }
      this.startSynth(btn);
    },

    startSynth(btn) {
      if (this.playing) return;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!this.ctx) this.ctx = new AC();
        if (this.ctx.state === "suspended") this.ctx.resume();

        this.gain = this.ctx.createGain();
        this.gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
        this.gain.gain.linearRampToValueAtTime(0.09, this.ctx.currentTime + 2);
        this.gain.connect(this.ctx.destination);

        const lp = this.ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = 500;
        lp.connect(this.gain);

        [146.83, 220.0, 293.66].forEach((f, i) => {
          const o = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          o.type = i === 0 ? "triangle" : "sine";
          o.frequency.value = f;
          g.gain.value = i === 0 ? 0.14 : 0.07;
          o.connect(g);
          g.connect(lp);
          o.start();
          this.oscs.push(o);
        });

        const scale = [293.66, 329.63, 369.99, 440, 493.88, 587.33];
        const chime = () => {
          if (!this.playing || !this.ctx) return;
          const now = this.ctx.currentTime;
          const o = this.ctx.createOscillator();
          const e = this.ctx.createGain();
          o.type = "sine";
          o.frequency.value = scale[Math.floor(Math.random() * scale.length)];
          e.gain.setValueAtTime(0.001, now);
          e.gain.exponentialRampToValueAtTime(0.12, now + 0.05);
          e.gain.exponentialRampToValueAtTime(0.0008, now + 3.1);
          o.connect(e);
          e.connect(this.gain);
          o.start(now);
          o.stop(now + 3.2);
          this.timer = setTimeout(chime, 1400 + Math.random() * 1700);
        };

        this.playing = true;
        if (btn) btn.classList.add("is-playing");
        chime();
      } catch (_err) {}
    },

    stop() {
      const btn = document.getElementById("music-btn");
      this.playing = false;
      if (btn) btn.classList.remove("is-playing");
      if (this.timer) clearTimeout(this.timer);
      if (this.audio) this.audio.pause();
      if (this.gain && this.ctx) {
        this.gain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.gain.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.45);
      }
      setTimeout(() => {
        this.oscs.forEach((o) => { try { o.stop(); } catch (_e) {} });
        this.oscs = [];
      }, 500);
    }
  };

  /* ------------------------------------------------------------------
     Floating Flower Blossoms & Golden Bokeh Canvas
     ------------------------------------------------------------------ */
  const Particles = {
    bursts: [],
    init() {
      const canvas = document.getElementById("blossoms-canvas");
      if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const ctx = canvas.getContext("2d");
      let w = 0, h = 0;
      const resize = () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      };
      resize();
      window.addEventListener("resize", resize);

      const palette = ["#EE6B10", "#F7A21E", "#E87893", "#F2D487", "#FFBF4D"];
      const mk = (ry) => ({
        x: Math.random() * w,
        y: ry ? Math.random() * h : -20,
        r: 3.2 + Math.random() * 4.8,
        vx: -0.3 + Math.random() * 0.6,
        vy: 0.4 + Math.random() * 0.75,
        rot: Math.random() * Math.PI * 2,
        vr: -0.02 + Math.random() * 0.04,
        sway: Math.random() * Math.PI * 2,
        c: palette[Math.floor(Math.random() * palette.length)],
        a: 0.35 + Math.random() * 0.38
      });
      const petals = Array.from({ length: Math.min(24, Math.max(12, Math.floor(window.innerWidth / 62))) }, () => mk(true));

      const loop = () => {
        ctx.clearRect(0, 0, w, h);
        const onGate = !document.body.classList.contains("gate-opened");
        for (const p of petals) {
          p.sway += 0.015;
          p.x += p.vx + Math.sin(p.sway) * 0.4;
          p.y += p.vy;
          p.rot += p.vr;
          if (p.y > h + 20 || p.x < -30 || p.x > w + 30) Object.assign(p, mk(false));
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = onGate ? p.a * 0.85 : p.a;
          ctx.fillStyle = onGate ? "#F7DC94" : p.c;
          ctx.beginPath();
          if (onGate) ctx.arc(0, 0, p.r * 0.7, 0, Math.PI * 2);
          else ctx.ellipse(0, 0, p.r, p.r * 0.54, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        // Celebratory bursts
        for (let i = this.bursts.length - 1; i >= 0; i--) {
          const b = this.bursts[i];
          b.x += b.vx;
          b.y += b.vy;
          b.vy += 0.16;
          b.life -= 0.018;
          if (b.life <= 0) {
            this.bursts.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.globalAlpha = b.life;
          ctx.fillStyle = b.c;
          ctx.beginPath();
          ctx.ellipse(b.x, b.y, b.r, b.r * 0.55, b.x * 0.05, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    },
    celebrate(originX, originY, count = 48) {
      const cx = originX ?? window.innerWidth / 2;
      const cy = originY ?? window.innerHeight * 0.48;
      const cols = ["#EE6B10", "#FFB732", "#F2D487", "#E87893", "#D93E58", "#F9C2D1"];
      for (let i = 0; i < count; i++) {
        this.bursts.push({
          x: cx + (Math.random() - 0.5) * 60,
          y: cy + (Math.random() - 0.5) * 30,
          vx: (Math.random() - 0.5) * 11,
          vy: -2.8 - Math.random() * 8.2,
          r: 4 + Math.random() * 5.8,
          c: cols[i % cols.length],
          life: 1
        });
      }
    }
  };

  /* Warm resonant antique brass temple bell chime (pure Web Audio API) */
  function playTempleBell() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!playTempleBell._ctx) playTempleBell._ctx = new AC();
      const ctx = playTempleBell._ctx;
      if (ctx.state === "suspended") ctx.resume();
      const now = ctx.currentTime;
      // Rich harmonic partials for an authentic brass temple ghanti bell
      [
        { freq: 880, gain: 0.14, decay: 2.3 },
        { freq: 1760, gain: 0.08, decay: 1.5 },
        { freq: 2637, gain: 0.05, decay: 1.1 },
        { freq: 440, gain: 0.07, decay: 2.8 }
      ].forEach((p) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(p.freq, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(p.gain, now + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + p.decay + 0.05);
      });
    } catch (_err) {}
  }

  /* ------------------------------------------------------------------
     Gateway, Wax Seal Break, Scroll Parallax & Observers
     ------------------------------------------------------------------ */
  function initGateway() {
    const gate = document.getElementById("gateway");
    const btn = document.getElementById("open-invite-btn");
    const seal = document.getElementById("wax-seal-btn");
    if (!gate || !btn) return;
    let opened = false;

    const triggerOpen = () => {
      if (opened) return;
      opened = true;
      btn.blur();
      seal?.blur();
      playTempleBell();
      if (seal) seal.classList.add("is-cracking");
      Particles.celebrate(window.innerWidth / 2, window.innerHeight * 0.52, 56);

      // Pause briefly to let the wax seal crack & shimmer before swinging doors
      setTimeout(() => {
        gate.classList.add("is-opening");
        Music.start();
      }, 310);

      setTimeout(() => {
        document.body.classList.remove("gate-locked");
        document.body.classList.add("gate-opened");
      }, 940);

      setTimeout(() => {
        gate.classList.add("is-opened");
        gate.inert = true;
        gate.setAttribute("aria-hidden", "true");
      }, 2080);
    };

    btn.addEventListener("click", triggerOpen);
    seal?.addEventListener("click", triggerOpen);
  }

  function initScrollAndObservers() {
    const bar = document.getElementById("scroll-progress");
    const heroImg = document.getElementById("hero-img");
    const heroSky = document.querySelector(".hero__sky-stack");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const updateProgress = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar && max > 0) bar.style.width = `${Math.min(100, (y / max) * 100)}%`;

      // Smooth cinematic depth parallax on lakeside palace Hero
      if (!reduced && y < window.innerHeight * 1.25) {
        if (heroImg) heroImg.style.setProperty("--parallax-hero", `${Math.round(y * 0.24)}px`);
        if (heroSky) heroSky.style.transform = `translate3d(0, ${Math.round(y * 0.14)}px, 0)`;
      }
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    const targets = document.querySelectorAll(".reveal, .sec-head");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("is-visible");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.14 }
      );
      window.__svObserver = io;
      targets.forEach((t) => io.observe(t));
    } else {
      targets.forEach((t) => t.classList.add("is-visible"));
    }
  }

  /* ------------------------------------------------------------------
     Live Countdown Timer
     ------------------------------------------------------------------ */
  function initCountdown() {
    const target = new Date(cfg.weddingDate.isoTarget).getTime();
    const els = {
      d: document.getElementById("cd-days"),
      h: document.getElementById("cd-hours"),
      m: document.getElementById("cd-mins"),
      s: document.getElementById("cd-secs")
    };
    const pad = (n) => String(Math.max(0, n)).padStart(2, "0");
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      els.d.textContent = pad(Math.floor(diff / 86400000));
      els.h.textContent = pad(Math.floor((diff % 86400000) / 3600000));
      els.m.textContent = pad(Math.floor((diff % 3600000) / 60000));
      els.s.textContent = pad(Math.floor((diff % 60000) / 1000));
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ------------------------------------------------------------------
     Interactive HTML5 Canvas Scratch Card
     ------------------------------------------------------------------ */
  function initScratchCard() {
    const canvas = document.getElementById("scratch-canvas");
    const hint = document.getElementById("scratch-hint");
    const fallbackBtn = document.getElementById("scratch-reveal-btn");
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    let cleared = false;
    let scratching = false;

    const paintCover = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const w = (canvas.width = Math.max(300, Math.round(rect.width)));
      const h = (canvas.height = Math.max(200, Math.round(rect.height)));

      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#7A121F");
      grad.addColorStop(0.55, "#A93B1F");
      grad.addColorStop(1, "#D9942A");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Gold dot grid foil texture
      ctx.fillStyle = "rgba(255, 236, 186, 0.28)";
      for (let y = 12; y < h; y += 18) {
        for (let x = 12; x < w; x += 18) {
          ctx.beginPath();
          ctx.arc(x, y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalCompositeOperation = "destination-out";
    };

    const revealAll = () => {
      if (cleared) return;
      cleared = true;
      canvas.classList.add("is-cleared");
      if (hint) hint.classList.add("is-hidden");
      if (fallbackBtn) fallbackBtn.classList.add("is-hidden");
      Particles.celebrate();
    };

    const scratchAt = (clientX, clientY) => {
      if (cleared) return;
      const r = canvas.getBoundingClientRect();
      const x = ((clientX - r.left) / r.width) * canvas.width;
      const y = ((clientY - r.top) / r.height) * canvas.height;
      if (hint) hint.classList.add("is-hidden");
      ctx.beginPath();
      ctx.arc(x, y, 26, 0, Math.PI * 2);
      ctx.fill();

      // Check cleared ratio coarsely
      const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let transparent = 0;
      const stride = 64;
      const total = img.length / (4 * stride);
      for (let i = 3; i < img.length; i += 4 * stride) {
        if (img[i] === 0) transparent++;
      }
      if (transparent / total > 0.38) revealAll();
    };

    paintCover();
    canvas.addEventListener("pointerdown", (e) => {
      scratching = true;
      canvas.setPointerCapture(e.pointerId);
      scratchAt(e.clientX, e.clientY);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (scratching) scratchAt(e.clientX, e.clientY);
    });
    canvas.addEventListener("pointerup", () => { scratching = false; });
    if (fallbackBtn) fallbackBtn.addEventListener("click", revealAll);
  }

  /* ------------------------------------------------------------------
     Toast, Calendar & Hashtag Copy
     ------------------------------------------------------------------ */
  function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("is-visible");
    clearTimeout(showToast._id);
    showToast._id = setTimeout(() => t.classList.remove("is-visible"), 3000);
  }

  /* ------------------------------------------------------------------
     "Save Invite as Image" (1080×1920 Royal Vertical Card PNG)
     ------------------------------------------------------------------ */
  async function generateInviteCardPNG() {
    showToast("Creating your royal invitation card...");
    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
    } catch (_e) {}

    const W = 1080;
    const H = 1920;
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const ctx = c.getContext("2d");

    // Rich handmade parchment base
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#FCF6E9");
    bg.addColorStop(0.5, "#F4E4C2");
    bg.addColorStop(1, "#ECD4A2");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle radial vignette
    const vig = ctx.createRadialGradient(W / 2, H / 2, 260, W / 2, H / 2, 1180);
    vig.addColorStop(0, "rgba(255,253,245,0.22)");
    vig.addColorStop(1, "rgba(122,42,24,0.18)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);

    // Double ornate gold border + corner diamonds
    ctx.strokeStyle = "#C4953A";
    ctx.lineWidth = 6;
    ctx.strokeRect(38, 38, W - 76, H - 76);
    ctx.strokeStyle = "rgba(122, 18, 31, 0.52)";
    ctx.lineWidth = 2;
    ctx.strokeRect(56, 56, W - 112, H - 112);

    const drawDiamond = (x, y, s, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x, y - s);
      ctx.lineTo(x + s, y);
      ctx.lineTo(x, y + s);
      ctx.lineTo(x - s, y);
      ctx.closePath();
      ctx.fill();
    };
    [[56, 56], [W - 56, 56], [56, H - 56], [W - 56, H - 56]].forEach(([x, y]) =>
      drawDiamond(x, y, 14, "#B8892B")
    );

    const drawDivider = (y, halfW = 190) => {
      ctx.strokeStyle = "#B8892B";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(W / 2 - halfW, y);
      ctx.lineTo(W / 2 - 22, y);
      ctx.moveTo(W / 2 + 22, y);
      ctx.lineTo(W / 2 + halfW, y);
      ctx.stroke();
      drawDiamond(W / 2, y, 9, "#B8892B");
    };

    const drawWrapped = (text, y, maxW, lineH) => {
      const words = text.split(/\s+/);
      let line = "";
      let cy = y;
      for (const word of words) {
        const test = line ? `${line} ${word}` : word;
        if (ctx.measureText(test).width > maxW && line) {
          ctx.fillText(line, W / 2, cy);
          line = word;
          cy += lineH;
        } else {
          line = test;
        }
      }
      if (line) ctx.fillText(line, W / 2, cy);
      return cy;
    };

    // Draw top arched hero palace vignette
    await new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(104, 154, W - 208, 490, [280, 280, 26, 26]);
        ctx.clip();
        const scale = Math.max((W - 208) / img.width, 490 / img.height);
        const rw = img.width * scale;
        const rh = img.height * scale;
        ctx.drawImage(img, (W - rw) / 2, 154 + (490 - rh) * 0.42, rw, rh);
        ctx.restore();

        ctx.strokeStyle = "#C4953A";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.roundRect(104, 154, W - 208, 490, [280, 280, 26, 26]);
        ctx.stroke();
        resolve();
      };
      img.onerror = resolve;
      img.src = cfg.couple.heroImage;
    });

    ctx.textAlign = "center";

    // Top Invocation
    ctx.fillStyle = "#5E111B";
    ctx.font = '600 32px "Noto Serif Devanagari", Georgia, serif';
    ctx.fillText(cfg.invocation, W / 2, 118);

    // Optional personal guest greeting from ?guest=
    const guestParam = (new URLSearchParams(window.location.search).get("guest") || "").trim();
    let y = 716;
    if (guestParam) {
      ctx.fillStyle = "#87601A";
      ctx.font = '600 22px "DM Sans", sans-serif';
      ctx.fillText("CORDIALLY INVITING", W / 2, y);
      y += 42;
      ctx.fillStyle = "#7A121F";
      ctx.font = 'italic 600 38px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(guestParam.slice(0, 54), W / 2, y);
      y += 58;
    }

    // THE WEDDING OF + Couple Script
    ctx.fillStyle = "#87601A";
    ctx.font = '600 26px "Cinzel", Georgia, serif';
    ctx.fillText("THE WEDDING OF", W / 2, y);

    y += 126;
    ctx.fillStyle = "#5E111B";
    ctx.font = '400 118px "Great Vibes", cursive';
    ctx.fillText(cfg.couple.displayTitle, W / 2, y);

    y += 48;
    drawDivider(y, 210);

    // Couple + Parents
    y += 64;
    ctx.fillStyle = "#5E111B";
    ctx.font = '700 34px "Cinzel", Georgia, serif';
    ctx.fillText(cfg.couple.groom.fullName.toUpperCase(), W / 2, y);
    y += 40;
    ctx.fillStyle = "#6C4D3C";
    ctx.font = 'italic 500 27px "Cormorant Garamond", Georgia, serif';
    drawWrapped(cfg.couple.groom.parents, y, 820, 34);

    y += 56;
    ctx.fillStyle = "#B8892B";
    ctx.font = 'italic 600 34px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("&", W / 2, y);

    y += 54;
    ctx.fillStyle = "#5E111B";
    ctx.font = '700 34px "Cinzel", Georgia, serif';
    ctx.fillText(cfg.couple.bride.fullName.toUpperCase(), W / 2, y);
    y += 40;
    ctx.fillStyle = "#6C4D3C";
    ctx.font = 'italic 500 27px "Cormorant Garamond", Georgia, serif';
    drawWrapped(cfg.couple.bride.parents, y, 820, 34);

    // Maroon Date Ribbon Box
    y += 66;
    ctx.fillStyle = "#6C1927";
    ctx.beginPath();
    ctx.roundRect(120, y, W - 240, 128, 22);
    ctx.fill();
    ctx.strokeStyle = "#D4A948";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = "#F2D487";
    ctx.font = '600 24px "Cinzel", Georgia, serif';
    ctx.fillText("SAVE THE DATE", W / 2, y + 48);
    ctx.fillStyle = "#FFF8EB";
    ctx.font = '700 40px "Cinzel", Georgia, serif';
    ctx.fillText(cfg.weddingDate.bannerDate, W / 2, y + 98);

    // Event Timings
    y += 188;
    const events = cfg.eventsSection.events || [];
    for (const ev of events) {
      ctx.fillStyle = "#87601A";
      ctx.font = '700 24px "Cinzel", Georgia, serif';
      ctx.fillText(`${ev.plaqueTitle} ${ev.plaqueSubtitle}`, W / 2, y);
      y += 42;
      ctx.fillStyle = "#5E111B";
      ctx.font = '600 36px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(`${ev.timeLabel === "MUHURAT:" ? "Muhurat: " : ""}${ev.time}`, W / 2, y);
      y += 58;
    }

    drawDivider(y - 12, 180);

    // Venue Address
    y += 40;
    ctx.fillStyle = "#87601A";
    ctx.font = '600 22px "DM Sans", sans-serif';
    ctx.fillText("VENUE", W / 2, y);
    y += 46;
    ctx.fillStyle = "#5E111B";
    ctx.font = '700 32px "Cinzel", Georgia, serif';
    ctx.fillText(cfg.venue.name, W / 2, y);
    y += 44;
    ctx.fillStyle = "#3C2118";
    ctx.font = '500 30px "Cormorant Garamond", Georgia, serif';
    y = drawWrapped(cfg.venue.address, y, 800, 38);

    // Footer blessing & hashtag
    ctx.fillStyle = "#B8892B";
    ctx.font = '400 50px "Great Vibes", cursive';
    ctx.fillText(cfg.footer.blessing, W / 2, H - 150);

    ctx.fillStyle = "#7A121F";
    ctx.font = '700 28px "Cinzel", Georgia, serif';
    ctx.fillText(cfg.footer.hashtag, W / 2, H - 96);

    try {
      const url = c.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = "Rajat-and-Krupali-Wedding-Invite.png";
      a.click();
      showToast("Wedding card PNG saved to your device!");
    } catch (_err) {
      showToast("Could not export PNG — please try from a browser tab.");
    }
  }

  /* ------------------------------------------------------------------
     Auto-Scroll "Cinema Mode" Tour
     ------------------------------------------------------------------ */
  const Cinema = {
    active: false,
    rafId: null,
    lastTs: 0,
    speedPxPerSec: 88,

    setUI(playing) {
      const btn = document.getElementById("cinema-btn");
      const label = document.getElementById("cinema-label");
      const icon = document.getElementById("cinema-icon");
      if (btn) {
        btn.classList.toggle("is-active-mode", playing);
        btn.setAttribute("aria-label", playing ? "Pause auto-scroll cinema tour" : "Play auto-scroll cinema tour");
        btn.setAttribute("title", playing ? "Pause Cinema Mode" : "Play Cinema Mode");
      }
      if (label) label.textContent = playing ? "Pause" : "Play";
      if (icon) {
        icon.innerHTML = playing
          ? `<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>`
          : `<polygon points="6 4 20 12 6 20 6 4"/>`;
      }
    },

    stop(silent = false) {
      if (!this.active) return;
      this.active = false;
      if (this.rafId) cancelAnimationFrame(this.rafId);
      this.setUI(false);
      if (!silent) showToast("Cinema mode paused");
    },

    start() {
      if (this.active) return;
      // If near the bottom, smoothly jump to Hero first
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= maxScroll - 24) {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
      this.active = true;
      this.lastTs = 0;
      this.setUI(true);
      Music.start();
      showToast("Cinema Mode playing — scroll anytime to pause");

      const step = (ts) => {
        if (!this.active) return;
        if (!this.lastTs) this.lastTs = ts;
        const dt = Math.min((ts - this.lastTs) / 1000, 0.08);
        this.lastTs = ts;

        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (window.scrollY >= max - 2) {
          this.active = false;
          this.setUI(false);
          Particles.celebrate(window.innerWidth / 2, window.innerHeight * 0.45, 56);
          return;
        }
        window.scrollBy({ top: this.speedPxPerSec * dt, left: 0, behavior: "instant" });
        this.rafId = requestAnimationFrame(step);
      };
      this.rafId = requestAnimationFrame(step);
    },

    toggle() {
      this.active ? this.stop() : this.start();
    }
  };

  function initUtilities() {
    document.getElementById("music-btn")?.addEventListener("click", () => Music.toggle());

    // Cinema Mode button + smart pause on manual user scroll
    document.getElementById("cinema-btn")?.addEventListener("click", () => Cinema.toggle());
    ["wheel", "touchmove", "keydown"].forEach((ev) => {
      window.addEventListener(ev, () => { if (Cinema.active) Cinema.stop(true); }, { passive: true });
    });

    // Save Invite as PNG buttons (Countdown + Footer)
    document.querySelectorAll(".js-save-card-btn").forEach((b) => {
      b.addEventListener("click", () => generateInviteCardPNG());
    });

    // Tap-to-Shower Petals & Soft Temple Bell Chime
    const showerBlessings = (e) => {
      const x = e && e.clientX ? e.clientX : window.innerWidth / 2;
      const y = e && e.clientY ? e.clientY : window.innerHeight * 0.45;
      playTempleBell();
      Particles.celebrate(x, y, 64);
      showToast("Showering blessings & marigold petals! 🌸");
    };
    document.getElementById("petal-shower-btn")?.addEventListener("click", () => showerBlessings());
    document.getElementById("couple")?.addEventListener("dblclick", (e) => showerBlessings(e));

    // Share invite
    document.getElementById("share-btn")?.addEventListener("click", async () => {
      const text = `You are cordially invited to the wedding of ${cfg.couple.displayTitle} on ${cfg.weddingDate.bannerDate}!`;
      if (navigator.share) {
        try { await navigator.share({ title: document.title, text, url: location.href }); } catch (_e) {}
      } else if (navigator.clipboard) {
        try {
          await navigator.clipboard.writeText(`${text} ${location.href}`);
          showToast("Invitation link copied!");
        } catch (_e) { showToast("Share this page URL with family & friends!"); }
      }
    });

    // Google Calendar + .ics download
    const w = cfg.weddingDate;
    const gcal = document.getElementById("gcal-link");
    if (gcal) {
      gcal.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(w.calendarTitle)}&dates=${w.calendarStartUTC}/${w.calendarEndUTC}&details=${encodeURIComponent(w.calendarDescription)}&location=${encodeURIComponent(w.calendarLocation)}`;
    }
    document.getElementById("ics-btn")?.addEventListener("click", () => {
      const ics = [
        "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Shubh Vivah//Royal Invite//EN",
        "BEGIN:VEVENT", `DTSTART:${w.calendarStartUTC}`, `DTEND:${w.calendarEndUTC}`,
        `SUMMARY:${w.calendarTitle}`, `DESCRIPTION:${w.calendarDescription}`,
        `LOCATION:${w.calendarLocation}`, "END:VEVENT", "END:VCALENDAR"
      ].join("\r\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
      a.download = "shubh-vivah-save-the-date.ics";
      a.click();
      URL.revokeObjectURL(a.href);
      showToast("Save-the-date calendar file downloaded!");
    });

    // Copy Hashtag
    document.getElementById("copy-hashtag-btn")?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(cfg.footer.hashtag);
        showToast(`Copied ${cfg.footer.hashtag}!`);
      } catch (_e) {
        showToast(cfg.footer.hashtag);
      }
    });
  }

  /* ------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    hydrate();
    Particles.init();
    initGateway();
    initCountdown();
    initUtilities();
    initScrollAndObservers();
  });
})();
