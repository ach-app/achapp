/**
 * ACHAPP.IT — Interactive Showcase Logic
 * Static, dependency-free, multi-account & bilingual (IT/EN) frontend
 */

(function () {
  "use strict";

  const catalog = window.ACHAPP_CATALOG || { developers: [], apps: [] };

  // UI Translations
  const UI_STRINGS = {
    it: {
      pageTitle: "ACHAPP — Vetrina Ufficiale App Android & Mobile",
      metaDesc:
        "ACHAPP (achapp.it) è la vetrina ufficiale delle applicazioni mobile pubblicate su Google Play da Giancarlo Achler e dagli account partner.",
      "nav.apps": "Applicazioni",
      "nav.developers": "Sviluppatori",
      "nav.values": "Valori",
      "nav.contact": "Contatti",
      "hero.eyebrow": "VETRINA UFFICIALE · GOOGLE PLAY",
      "hero.title": "Applicazioni pensate per semplificare la vita reale.",
      "hero.subtitle":
        "Benvenuto su ACHAPP: il portale che raccoglie le app mobile pubblicate da Giancarlo Achler e, in futuro, dai profili sviluppatore collegati. Strumenti immediati, concreti e progettati nel pieno rispetto della tua privacy.",
      "hero.ctaPrimary": "Esplora il catalogo",
      "hero.ctaSecondary": "Google Play Store",
      "stats.apps": "App Pubblicate",
      "stats.accounts": "Account Attivi",
      "stats.privacy": "Privacy & Consenso",
      "apps.kicker": "CATALOGO UFFICIALE",
      "apps.title": "Le nostre applicazioni",
      "apps.subtitle":
        "Scarica gratuitamente le app ufficiali dal Google Play Store o apri la scheda dettagliata per esplorare funzionalità e schermate.",
      "apps.allCategories": "Tutte",
      "apps.allAccounts": "Tutti",
      "apps.filterByAccount": "Account:",
      "apps.searchPlaceholder": "Cerca app o funzionalità...",
      "apps.byDeveloper": "di",
      "aria.mainNav": "Navigazione principale",
      "aria.langSelector": "Selettore lingua",
      "aria.themeToggle": "Cambia tema chiaro o scuro",
      "aria.openMenu": "Apri menu di navigazione",
      "aria.categoryFilter": "Filtra per categoria",
      "aria.clearSearch": "Cancella ricerca",
      "aria.closeModal": "Chiudi scheda",
      "apps.downloadPlay": "Scarica su Google Play",
      "apps.viewDetails": "Dettagli & Screenshot",
      "apps.emptyTitle": "Nessuna applicazione trovata",
      "apps.emptyText": "Prova a modificare i termini di ricerca o a reimpostare i filtri selezionati.",
      "apps.resetFilters": "Mostra tutte le app",
      "devs.kicker": "PROFILI & STORE UFFICIALI",
      "devs.title": "Account Sviluppatori",
      "devs.subtitle":
        "ACHAPP nasce come vetrina unificata multi-account: oggi raccoglie le pubblicazioni ufficiali di Giancarlo Achler su Google Play ed è già strutturata per integrare nuovi profili e store.",
      "devs.publishedAppsCount": "{n} app pubblicate in vetrina",
      "devs.openPlayProfile": "Profilo Google Play",
      "devs.openAppStore": "Profilo App Store",
      "devs.privacyPolicy": "Privacy Policy",
      "devs.support": "Supporto",
      "devs.networkTitle": "Architettura pronta per più account",
      "devs.networkText":
        "Il catalogo di achapp.it è progettato per ospitare sotto un unico marchio più profili sviluppatore ufficiali e store digitali:",
      "devs.networkPoint1": "Aggregazione automatica di più account Google Play e App Store",
      "devs.networkPoint2": "Filtri dedicati per autore, categoria e ricerca rapida",
      "devs.networkPoint3": "Schede bilingue IT/EN con link diretti verificati",
      "values.kicker": "IL NOSTRO APPROCCIO",
      "values.title": "Perché scegliere le app ACHAPP",
      "values.v1Title": "Immediatezza in 1 tocco",
      "values.v1Text":
        "Interfacce pulite e pronte all'uso fin dal primo avvio, senza registrazioni forzate o menu complessi quando hai bisogno di una risposta rapida.",
      "values.v2Title": "Privacy e consenso trasparente",
      "values.v2Text":
        "Dalla memorizzazione locale sul dispositivo alla condivisione familiare basata solo su consenso reciproco attivo: i tuoi dati restano sotto il tuo controllo.",
      "values.v3Title": "Ecosistema in evoluzione",
      "values.v3Text":
        "Sviluppo indipendente italiano con aggiornamenti continui, compatibilità estesa da Android 7.0+ e nuove pubblicazioni in arrivo nel catalogo ACHAPP.",
      "footer.tagline":
        "Vetrina ufficiale delle applicazioni mobile pubblicate su Google Play e sugli store digitali dagli account della rete ACHAPP.",
      "footer.colNav": "Esplora",
      "footer.colLinks": "Link Ufficiali",
      "footer.colContact": "Supporto & Contatti",
      "footer.privacy": "Informativa sulla Privacy",
      "footer.location": "Capranica (VT), Italia",
      "footer.rights": "Tutti i diritti riservati.",
      "footer.trademark": "Google Play e il logo di Google Play sono marchi registrati di Google LLC.",
      "modal.copyLink": "Copia link",
      "modal.linkCopied": "Link diretto copiato negli appunti!",
      "modal.screenshots": "Schermate dell'applicazione",
      "modal.highlights": "Caratteristiche principali",
      "modal.about": "Descrizione completa",
      "modal.useCases": "Ideale per",
      "modal.updated": "Aggiornata:",
      "modal.privacy": "Informativa Privacy",
      "modal.developerProfile": "Vedi tutte le app di {dev}"
    },
    en: {
      pageTitle: "ACHAPP — Official Android & Mobile App Showcase",
      metaDesc:
        "ACHAPP (achapp.it) is the official showcase of mobile applications published on Google Play by Giancarlo Achler and partner developer accounts.",
      "nav.apps": "Apps",
      "nav.developers": "Developers",
      "nav.values": "Values",
      "nav.contact": "Contact",
      "hero.eyebrow": "OFFICIAL SHOWCASE · GOOGLE PLAY",
      "hero.title": "Apps crafted to simplify real life.",
      "hero.subtitle":
        "Welcome to ACHAPP: the unified home for mobile apps published by Giancarlo Achler and future connected developer accounts. Fast, practical tools built around genuine respect for your privacy.",
      "hero.ctaPrimary": "Explore the catalog",
      "hero.ctaSecondary": "Google Play Store",
      "stats.apps": "Published Apps",
      "stats.accounts": "Active Accounts",
      "stats.privacy": "Privacy & Consent",
      "apps.kicker": "OFFICIAL CATALOG",
      "apps.title": "Our applications",
      "apps.subtitle":
        "Download official apps for free on Google Play or open each app card to explore features, privacy details, and screenshots.",
      "apps.allCategories": "All",
      "apps.allAccounts": "All",
      "apps.filterByAccount": "Account:",
      "apps.searchPlaceholder": "Search apps or features...",
      "apps.byDeveloper": "by",
      "aria.mainNav": "Main navigation",
      "aria.langSelector": "Language selector",
      "aria.themeToggle": "Switch light or dark theme",
      "aria.openMenu": "Open navigation menu",
      "aria.categoryFilter": "Filter by category",
      "aria.clearSearch": "Clear search",
      "aria.closeModal": "Close dialog",
      "apps.downloadPlay": "Get it on Google Play",
      "apps.viewDetails": "Details & Screenshots",
      "apps.emptyTitle": "No matching applications",
      "apps.emptyText": "Try adjusting your search keywords or resetting the active filters.",
      "apps.resetFilters": "Show all apps",
      "devs.kicker": "OFFICIAL PROFILES & STORES",
      "devs.title": "Developer Accounts",
      "devs.subtitle":
        "ACHAPP is built as a multi-account showcase: currently featuring official Google Play releases by Giancarlo Achler and ready to host additional developer profiles.",
      "devs.publishedAppsCount": "{n} published apps in showcase",
      "devs.openPlayProfile": "Google Play Profile",
      "devs.openAppStore": "App Store Profile",
      "devs.privacyPolicy": "Privacy Policy",
      "devs.support": "Support",
      "devs.networkTitle": "Multi-account ready architecture",
      "devs.networkText":
        "The achapp.it catalog is engineered to unify multiple official publisher accounts and app stores under one hub:",
      "devs.networkPoint1": "Seamless aggregation of multiple Google Play & App Store accounts",
      "devs.networkPoint2": "Instant filtering by publisher, category, and keywords",
      "devs.networkPoint3": "Bilingual IT/EN listings with verified store links",
      "values.kicker": "OUR APPROACH",
      "values.title": "Why choose ACHAPP apps",
      "values.v1Title": "1-tap simplicity",
      "values.v1Text":
        "Clean interfaces ready right from launch—no forced sign-ups or cluttered menus when you need a quick, reliable tool.",
      "values.v2Title": "Privacy & active consent",
      "values.v2Text":
        "From 100% on-device storage to family sharing powered strictly by mutual consent: your personal data stays under your control.",
      "values.v3Title": "Growing ecosystem",
      "values.v3Text":
        "Independent Italian software craftsmanship with regular updates, broad Android 7.0+ support, and new releases on the way.",
      "footer.tagline":
        "Official showcase of mobile applications published on Google Play and digital stores by ACHAPP network accounts.",
      "footer.colNav": "Explore",
      "footer.colLinks": "Official Links",
      "footer.colContact": "Support & Contact",
      "footer.privacy": "Privacy Policy",
      "footer.location": "Capranica (VT), Italy",
      "footer.rights": "All rights reserved.",
      "footer.trademark": "Google Play and the Google Play logo are trademarks of Google LLC.",
      "modal.copyLink": "Copy link",
      "modal.linkCopied": "Direct link copied to clipboard!",
      "modal.screenshots": "Application screenshots",
      "modal.highlights": "Key features",
      "modal.about": "Full description",
      "modal.useCases": "Great for",
      "modal.updated": "Updated:",
      "modal.privacy": "Privacy Policy",
      "modal.developerProfile": "More apps by {dev}"
    }
  };

  // Inline SVG Icons for Feature Highlights
  const ICONS = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    compass:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    share:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
    shield:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    users:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    battery:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="6" width="18" height="12" rx="2"/><line x1="23" y1="13" x2="23" y2="11"/><line x1="6" y1="10" x2="6" y2="14"/><line x1="10" y1="10" x2="10" y2="14"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    radar:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    sparkles:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>',
    globe:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    playPrism:
      '<svg class="gp-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="#38bdf8" d="M3.61 1.814L13.793 12 3.61 22.186a1.96 1.96 0 0 1-.61-1.428V3.242c0-.558.23-.997.61-1.428z"/><path fill="#34d399" d="M17.304 8.489L5.263 1.563c-.64-.368-1.23-.303-1.653.251L13.793 12l3.511-3.511z"/><path fill="#fbbf24" d="M20.665 10.423l-3.361-1.934L13.793 12l3.511 3.511 3.361-1.934c.98-.564.98-1.59 0-2.154z"/><path fill="#f43f5e" d="M3.61 22.186c.423.554 1.013.619 1.653.251l12.041-6.926L13.793 12 3.61 22.186z"/></svg>',
    trash:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>'
  };

  // State
  const state = {
    lang: document.documentElement.getAttribute("lang") === "en" ? "en" : "it",
    category: "all",
    developerId: "all",
    search: "",
    activeModalAppId: null,
    lastFocusedElement: null,
    lightbox: {
      images: [],
      appTitle: "",
      index: 0
    }
  };

  // Helpers
  function t(key) {
    return (UI_STRINGS[state.lang] && UI_STRINGS[state.lang][key]) || UI_STRINGS.it[key] || key;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getActiveDevelopers() {
    return (catalog.developers || []).filter((d) => d.active !== false);
  }

  function getDeveloperById(id) {
    return getActiveDevelopers().find((d) => d.id === id) || catalog.developers[0] || null;
  }

  function getPublishedApps() {
    const activeDevIds = new Set(getActiveDevelopers().map((d) => d.id));
    return (catalog.apps || []).filter((app) => app.published === true && activeDevIds.has(app.developerId));
  }

  function getAppLocale(app) {
    return (app.i18n && app.i18n[state.lang]) || app.i18n.it;
  }

  function getPlayUrl(app) {
    if (!app.stores || !app.stores.googlePlay) return "#";
    if (typeof app.stores.googlePlay === "string") return app.stores.googlePlay;
    return app.stores.googlePlay[state.lang] || app.stores.googlePlay.it;
  }

  function formatDate(isoDate) {
    if (!isoDate) return "";
    try {
      const [y, m, d] = isoDate.split("-").map(Number);
      const date = new Date(y, m - 1, d);
      return date.toLocaleDateString(state.lang === "en" ? "en-US" : "it-IT", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });
    } catch (e) {
      return isoDate;
    }
  }

  // Static UI Translations
  function applyStaticTranslations() {
    document.documentElement.setAttribute("lang", state.lang);
    document.title = t("pageTitle");
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t("metaDesc"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      el.setAttribute("aria-label", t(key));
    });

    const modalCloseBtn = document.getElementById("modal-close-btn");
    if (modalCloseBtn) modalCloseBtn.setAttribute("aria-label", t("aria.closeModal"));

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang-btn") === state.lang;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    const heroStoreBtn = document.getElementById("hero-store-btn");
    const footerStoreLink = document.getElementById("footer-store-link");
    const primaryDev = getActiveDevelopers()[0];
    if (primaryDev && primaryDev.stores && primaryDev.stores.googlePlay) {
      const sep = primaryDev.stores.googlePlay.includes("?") ? "&" : "?";
      const localizedStoreUrl = `${primaryDev.stores.googlePlay}${sep}hl=${state.lang}`;
      if (heroStoreBtn) heroStoreBtn.href = localizedStoreUrl;
      if (footerStoreLink) footerStoreLink.href = localizedStoreUrl;
    }
  }

  // Hero Stats & Featured Stage
  function renderHero() {
    const publishedApps = getPublishedApps();
    const activeDevs = getActiveDevelopers();

    const appsCountEl = document.getElementById("stat-apps-count");
    const devsCountEl = document.getElementById("stat-devs-count");
    if (appsCountEl) appsCountEl.textContent = String(publishedApps.length);
    if (devsCountEl) devsCountEl.textContent = String(activeDevs.length);

    const stageEl = document.getElementById("hero-showcase-cards");
    if (!stageEl) return;

    const featured = publishedApps.filter((a) => a.featured).slice(0, 3);
    const list = featured.length > 0 ? featured : publishedApps.slice(0, 3);

    stageEl.innerHTML = list
      .map((app) => {
        const loc = getAppLocale(app);
        const dev = getDeveloperById(app.developerId);
        return `
          <button type="button" class="spotlight-card" data-open-app="${escapeHtml(app.id)}">
            <img
              class="spotlight-icon"
              src="${escapeHtml(app.icon)}"
              alt=""
              width="64"
              height="64"
              referrerpolicy="no-referrer"
            >
            <div class="spotlight-info">
              <div class="spotlight-meta">
                <span>${escapeHtml(loc.category)}</span>
                <span aria-hidden="true">•</span>
                <span>${escapeHtml(dev ? dev.name : "")}</span>
              </div>
              <div class="spotlight-title">${escapeHtml(loc.name)}</div>
              <div class="spotlight-tagline">${escapeHtml(loc.tagline)}</div>
            </div>
            <span class="spotlight-arrow" aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 10h10M11 6l4 4-4 4"/>
              </svg>
            </span>
          </button>
        `;
      })
      .join("");
  }

  // Category & Multi-Account Filter Bars
  function renderFilters() {
    const publishedApps = getPublishedApps();
    const catContainer = document.getElementById("category-filters");
    if (catContainer) {
      const categoriesMap = new Map();
      publishedApps.forEach((app) => {
        const loc = getAppLocale(app);
        if (loc.categoryKey && !categoriesMap.has(loc.categoryKey)) {
          categoriesMap.set(loc.categoryKey, loc.category);
        }
      });

      const pills = [
        `<button type="button" class="filter-pill ${state.category === "all" ? "is-active" : ""}" aria-pressed="${
          state.category === "all"
        }" data-cat="all">${escapeHtml(t("apps.allCategories"))}</button>`
      ];

      categoriesMap.forEach((label, key) => {
        pills.push(
          `<button type="button" class="filter-pill ${state.category === key ? "is-active" : ""}" aria-pressed="${
            state.category === key
          }" data-cat="${escapeHtml(key)}">${escapeHtml(label)}</button>`
        );
      });

      catContainer.innerHTML = pills.join("");
    }

    // Developer filter bar automatically appears when 2+ active developer accounts exist
    const devBar = document.getElementById("developer-filters");
    const devPillsEl = document.getElementById("developer-filter-pills");
    const activeDevs = getActiveDevelopers();

    if (devBar && devPillsEl) {
      if (activeDevs.length > 1) {
        devBar.hidden = false;
        const devPills = [
          `<button type="button" class="filter-pill ${state.developerId === "all" ? "is-active" : ""}" data-dev="all">${escapeHtml(
            t("apps.allAccounts")
          )}</button>`
        ];
        activeDevs.forEach((dev) => {
          devPills.push(
            `<button type="button" class="filter-pill ${state.developerId === dev.id ? "is-active" : ""}" data-dev="${escapeHtml(
              dev.id
            )}">${escapeHtml(dev.name)}</button>`
          );
        });
        devPillsEl.innerHTML = devPills.join("");
      } else {
        devBar.hidden = true;
      }
    }
  }

  // Apps Grid
  function renderApps() {
    const gridEl = document.getElementById("apps-grid");
    const emptyEl = document.getElementById("empty-state");
    if (!gridEl || !emptyEl) return;

    const query = state.search.trim().toLowerCase();
    const filtered = getPublishedApps().filter((app) => {
      const loc = getAppLocale(app);
      const dev = getDeveloperById(app.developerId);

      if (state.category !== "all" && loc.categoryKey !== state.category) {
        return false;
      }
      if (state.developerId !== "all" && app.developerId !== state.developerId) {
        return false;
      }
      if (query) {
        const haystack = [
          loc.name,
          loc.tagline,
          loc.category,
          ...(loc.tags || []),
          ...(loc.description || []),
          dev ? dev.name : "",
          app.id
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      gridEl.innerHTML = "";
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    gridEl.innerHTML = filtered
      .map((app) => {
        const loc = getAppLocale(app);
        const dev = getDeveloperById(app.developerId);
        const playUrl = getPlayUrl(app);
        const devPlayUrl =
          dev && dev.stores && dev.stores.googlePlay
            ? `${dev.stores.googlePlay}${dev.stores.googlePlay.includes("?") ? "&" : "?"}hl=${state.lang}`
            : "#developers";

        const tagsHtml = (loc.tags || [])
          .map((tag) => `<span class="tag-pill">${escapeHtml(tag)}</span>`)
          .join("");

        const highlightsHtml = (loc.highlights || [])
          .slice(0, 4)
          .map(
            (h) => `
            <div class="mini-highlight">
              <div class="mini-highlight-title">
                ${ICONS[h.icon] || ICONS.sparkles}
                <span>${escapeHtml(h.title)}</span>
              </div>
              <p class="mini-highlight-text">${escapeHtml(h.text)}</p>
            </div>
          `
          )
          .join("");

        const screenshotsHtml = (app.screenshots || [])
          .map(
            (src, idx) => `
            <button
              type="button"
              class="screenshot-thumb-btn"
              data-lightbox-app="${escapeHtml(app.id)}"
              data-lightbox-idx="${idx}"
              aria-label="${escapeHtml(loc.name)} screenshot ${idx + 1}"
            >
              <img src="${escapeHtml(src)}" alt="" width="278" height="592" loading="lazy" referrerpolicy="no-referrer">
            </button>
          `
          )
          .join("");

        return `
          <article class="app-card" id="card-${escapeHtml(app.slug)}">
            <div class="app-card-banner">
              ${
                app.featureGraphic
                  ? `<img src="${escapeHtml(app.featureGraphic)}" alt="" width="832" height="470" loading="lazy" referrerpolicy="no-referrer">`
                  : ""
              }
              <div class="app-card-badges">
                <span class="badge-chip">${escapeHtml(loc.category)}</span>
                <span class="badge-chip badge-chip--price">${escapeHtml(loc.price)}</span>
              </div>
            </div>

            <div class="app-card-body">
              <div class="app-card-header">
                <img
                  class="app-icon"
                  src="${escapeHtml(app.icon)}"
                  alt="${escapeHtml(loc.name)}"
                  width="78"
                  height="78"
                  loading="lazy"
                  referrerpolicy="no-referrer"
                >
                <div class="app-heading-group">
                  <h3 class="app-title">${escapeHtml(loc.name)}</h3>
                  <div class="app-dev-row">
                    <span>${escapeHtml(t("apps.byDeveloper"))} <a class="app-dev-link" href="${escapeHtml(
          devPlayUrl
        )}" target="_blank" rel="noopener noreferrer">${escapeHtml(dev ? dev.name : "")}</a></span>
                    <span class="mono-meta">v${escapeHtml(app.version)}</span>
                    <span class="mono-meta">Android ${escapeHtml(app.androidMin)}</span>
                  </div>
                </div>
              </div>

              <p class="app-tagline">${escapeHtml(loc.tagline)}</p>

              <div class="app-tags">${tagsHtml}</div>

              <div class="app-highlights-mini">${highlightsHtml}</div>

              ${screenshotsHtml ? `<div class="card-screenshots">${screenshotsHtml}</div>` : ""}

              <div class="app-card-actions">
                <a
                  href="${escapeHtml(playUrl)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-primary"
                >
                  ${ICONS.playPrism}
                  <span>${escapeHtml(t("apps.downloadPlay"))}</span>
                </a>
                <button
                  type="button"
                  class="btn btn-secondary"
                  data-open-app="${escapeHtml(app.id)}"
                >
                  <span>${escapeHtml(t("apps.viewDetails"))}</span>
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Developers Section
  function renderDevelopers() {
    const gridEl = document.getElementById("developers-grid");
    if (!gridEl) return;

    const activeDevs = getActiveDevelopers();
    const publishedApps = getPublishedApps();
    gridEl.classList.toggle("is-multi", activeDevs.length > 1);

    const devCardsHtml = activeDevs
      .map((dev) => {
        const devApps = publishedApps.filter((a) => a.developerId === dev.id);
        const role = (dev.role && dev.role[state.lang]) || (dev.role && dev.role.it) || "";
        const location = (dev.location && dev.location[state.lang]) || (dev.location && dev.location.it) || "";
        const bio = (dev.bio && dev.bio[state.lang]) || (dev.bio && dev.bio.it) || "";
        const gpUrl =
          dev.stores && dev.stores.googlePlay
            ? `${dev.stores.googlePlay}${dev.stores.googlePlay.includes("?") ? "&" : "?"}hl=${state.lang}`
            : null;
        const iosUrl = dev.stores && dev.stores.appStore ? dev.stores.appStore : null;

        const miniAppsHtml = devApps
          .map((app) => {
            const loc = getAppLocale(app);
            return `
              <button type="button" class="dev-app-pill" data-open-app="${escapeHtml(app.id)}">
                <img src="${escapeHtml(app.icon)}" alt="" width="24" height="24" loading="lazy" referrerpolicy="no-referrer">
                <span>${escapeHtml(loc.name)}</span>
              </button>
            `;
          })
          .join("");

        return `
          <article class="dev-card">
            <div class="dev-card-top">
              <div class="dev-avatar" style="background: linear-gradient(135deg, ${escapeHtml(
                dev.accent || "#38bdf8"
              )}, #10b981);">
                ${escapeHtml(dev.initials || dev.name.slice(0, 2).toUpperCase())}
              </div>
              <div>
                <span class="dev-role-badge">${escapeHtml(role)}</span>
                <h3 class="dev-name">${escapeHtml(dev.name)}</h3>
                <div class="dev-location">${escapeHtml(location)} · ${escapeHtml(
          t("devs.publishedAppsCount").replace("{n}", String(devApps.length))
        )}</div>
              </div>
            </div>

            <p class="dev-bio">${escapeHtml(bio)}</p>

            ${miniAppsHtml ? `<div class="dev-apps-row">${miniAppsHtml}</div>` : ""}

            <div class="dev-links">
              ${
                gpUrl
                  ? `<a href="${escapeHtml(gpUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                      ${ICONS.playPrism}
                      <span>${escapeHtml(t("devs.openPlayProfile"))}</span>
                    </a>`
                  : ""
              }
              ${
                iosUrl
                  ? `<a href="${escapeHtml(iosUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
                      <span>${escapeHtml(t("devs.openAppStore"))}</span>
                    </a>`
                  : ""
              }
              ${
                dev.privacyPolicyUrl
                  ? `<a href="${escapeHtml(
                      dev.privacyPolicyUrl
                    )}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
                      <span>${escapeHtml(t("devs.privacyPolicy"))}</span>
                    </a>`
                  : ""
              }
              ${
                dev.supportEmail
                  ? `<a href="mailto:${escapeHtml(dev.supportEmail)}" class="btn btn-secondary">
                      <span>${escapeHtml(t("devs.support"))}</span>
                    </a>`
                  : ""
              }
            </div>
          </article>
        `;
      })
      .join("");

    // When only 1 developer account is active right now, show the multi-account hub card next to it
    const multiHubHtml =
      activeDevs.length === 1
        ? `
        <aside class="dev-network-card">
          <div>
            <div class="dev-network-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="5" r="3"/>
                <circle cx="5" cy="19" r="3"/>
                <circle cx="19" cy="19" r="3"/>
                <path d="M10.5 7.5L6.5 16.5M13.5 7.5l4 9"/>
              </svg>
            </div>
            <h3 style="margin-top: 1rem; margin-bottom: 0.5rem;">${escapeHtml(t("devs.networkTitle"))}</h3>
            <p>${escapeHtml(t("devs.networkText"))}</p>
          </div>
          <ul class="dev-network-list">
            <li>${escapeHtml(t("devs.networkPoint1"))}</li>
            <li>${escapeHtml(t("devs.networkPoint2"))}</li>
            <li>${escapeHtml(t("devs.networkPoint3"))}</li>
          </ul>
        </aside>
      `
        : "";

    gridEl.innerHTML = devCardsHtml + multiHubHtml;
  }

  // Update JSON-LD Structured Data dynamically with published apps
  function updateStructuredData() {
    const schemaEl = document.getElementById("jsonld-schema");
    if (!schemaEl) return;

    const publishedApps = getPublishedApps();
    const data = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: t("pageTitle"),
      url: "https://achapp.it/",
      inLanguage: state.lang,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: publishedApps.map((app, index) => {
          const loc = getAppLocale(app);
          const dev = getDeveloperById(app.developerId);
          return {
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "SoftwareApplication",
              name: loc.name,
              operatingSystem: `Android ${app.androidMin}`,
              applicationCategory: loc.category,
              softwareVersion: app.version,
              url: getPlayUrl(app),
              image: app.icon,
              description: loc.tagline,
              author: {
                "@type": "Person",
                name: dev ? dev.name : "Giancarlo Achler"
              },
              offers: {
                "@type": "Offer",
                price: loc.price === "Gratis" || loc.price === "Free" ? "0" : loc.price.replace(/[^0-9.,]/g, "").replace(",", "."),
                priceCurrency: "EUR"
              }
            }
          };
        })
      }
    };
    schemaEl.textContent = JSON.stringify(data);
  }

  // Modal Detail View
  function openAppModal(appIdOrSlug, updateHash = true) {
    const app = getPublishedApps().find((a) => a.id === appIdOrSlug || a.slug === appIdOrSlug);
    if (!app) return;

    state.activeModalAppId = app.id;
    const loc = getAppLocale(app);
    const dev = getDeveloperById(app.developerId);
    const playUrl = getPlayUrl(app);
    const devPlayUrl =
      dev && dev.stores && dev.stores.googlePlay
        ? `${dev.stores.googlePlay}${dev.stores.googlePlay.includes("?") ? "&" : "?"}hl=${state.lang}`
        : null;

    const modalEl = document.getElementById("app-modal");
    const crumbEl = document.getElementById("modal-dev-crumb");
    const bodyEl = document.getElementById("modal-body");
    if (!modalEl || !bodyEl) return;

    if (crumbEl) {
      crumbEl.textContent = `${dev ? dev.name : "ACHAPP"} · ${app.id}`;
    }

    const screenshotsHtml = (app.screenshots || [])
      .map(
        (src, idx) => `
        <button
          type="button"
          class="modal-screenshot-btn"
          data-lightbox-app="${escapeHtml(app.id)}"
          data-lightbox-idx="${idx}"
        >
          <img src="${escapeHtml(src)}" alt="${escapeHtml(loc.name)} screenshot ${idx + 1}" referrerpolicy="no-referrer">
        </button>
      `
      )
      .join("");

    const highlightsHtml = (loc.highlights || [])
      .map(
        (h) => `
        <div class="mini-highlight">
          <div class="mini-highlight-title">
            ${ICONS[h.icon] || ICONS.sparkles}
            <span>${escapeHtml(h.title)}</span>
          </div>
          <p class="mini-highlight-text">${escapeHtml(h.text)}</p>
        </div>
      `
      )
      .join("");

    const descHtml = (loc.description || []).map((p) => `<p>${escapeHtml(p)}</p>`).join("");

    const useCasesHtml = (loc.useCases || []).map((u) => `<li>${escapeHtml(u)}</li>`).join("");

    bodyEl.innerHTML = `
      <div class="modal-hero">
        <img class="modal-icon" src="${escapeHtml(app.icon)}" alt="${escapeHtml(loc.name)}" referrerpolicy="no-referrer">
        <div class="modal-hero-main">
          <h2 id="modal-app-title">${escapeHtml(loc.name)}</h2>
          <p class="modal-tagline">${escapeHtml(loc.tagline)}</p>
          <div class="modal-meta-chips">
            <span class="tag-pill">${escapeHtml(loc.category)}</span>
            <span class="tag-pill">${escapeHtml(loc.price)} · ${escapeHtml(loc.monetization)}</span>
            <span class="tag-pill">v${escapeHtml(app.version)}</span>
            <span class="tag-pill">Android ${escapeHtml(app.androidMin)}</span>
            <span class="tag-pill">${escapeHtml(app.ageRating)}</span>
            ${
              app.updatedAt
                ? `<span class="tag-pill">${escapeHtml(t("modal.updated"))} ${escapeHtml(formatDate(app.updatedAt))}</span>`
                : ""
            }
          </div>
        </div>
      </div>

      <div class="modal-cta-bar">
        <a href="${escapeHtml(playUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          ${ICONS.playPrism}
          <span>${escapeHtml(t("apps.downloadPlay"))}</span>
        </a>
        ${
          devPlayUrl
            ? `<a href="${escapeHtml(devPlayUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
                <span>${escapeHtml(t("modal.developerProfile").replace("{dev}", dev.name))}</span>
              </a>`
            : ""
        }
        ${
          app.privacyPolicyUrl
            ? `<a href="${escapeHtml(app.privacyPolicyUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
                <span>${escapeHtml(t("modal.privacy"))}</span>
              </a>`
            : ""
        }
      </div>

      ${
        screenshotsHtml
          ? `<div class="modal-section">
              <h3>${escapeHtml(t("modal.screenshots"))}</h3>
              <div class="modal-screenshots">${screenshotsHtml}</div>
            </div>`
          : ""
      }

      ${
        highlightsHtml
          ? `<div class="modal-section">
              <h3>${escapeHtml(t("modal.highlights"))}</h3>
              <div class="modal-highlights-grid">${highlightsHtml}</div>
            </div>`
          : ""
      }

      ${
        descHtml
          ? `<div class="modal-section">
              <h3>${escapeHtml(t("modal.about"))}</h3>
              <div class="modal-description">${descHtml}</div>
            </div>`
          : ""
      }

      ${
        useCasesHtml
          ? `<div class="modal-section">
              <h3>${escapeHtml(t("modal.useCases"))}</h3>
              <ul class="modal-usecases">${useCasesHtml}</ul>
            </div>`
          : ""
      }
    `;

    const wasAlreadyOpen = !modalEl.hidden;
    if (!wasAlreadyOpen && document.activeElement instanceof HTMLElement) {
      state.lastFocusedElement = document.activeElement;
    }

    modalEl.hidden = false;
    modalEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (!wasAlreadyOpen) {
      const closeBtn = document.getElementById("modal-close-btn");
      if (closeBtn) closeBtn.focus();
    }

    if (updateHash) {
      history.replaceState(null, "", `#app=${encodeURIComponent(app.slug)}`);
    }
  }

  function closeAppModal() {
    const modalEl = document.getElementById("app-modal");
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    modalEl.setAttribute("aria-hidden", "true");
    state.activeModalAppId = null;
    document.body.style.overflow = "";
    if (window.location.hash.startsWith("#app=")) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
      state.lastFocusedElement = null;
    }
  }

  // Fullscreen Lightbox
  function openLightbox(appId, index) {
    const app = getPublishedApps().find((a) => a.id === appId);
    if (!app || !app.screenshots || !app.screenshots.length) return;
    const loc = getAppLocale(app);

    state.lightbox.images = app.screenshots;
    state.lightbox.appTitle = loc.name;
    state.lightbox.index = Math.max(0, Math.min(index, app.screenshots.length - 1));

    updateLightboxImage();
    const lb = document.getElementById("lightbox");
    if (lb) {
      lb.hidden = false;
      lb.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
  }

  function updateLightboxImage() {
    const imgEl = document.getElementById("lightbox-img");
    const capEl = document.getElementById("lightbox-caption");
    const { images, appTitle, index } = state.lightbox;
    if (!imgEl || !images.length) return;
    imgEl.src = images[index];
    imgEl.alt = `${appTitle} — Screenshot ${index + 1}`;
    if (capEl) {
      capEl.textContent = `${appTitle} · ${index + 1} / ${images.length}`;
    }
  }

  function stepLightbox(delta) {
    const len = state.lightbox.images.length;
    if (!len) return;
    state.lightbox.index = (state.lightbox.index + delta + len) % len;
    updateLightboxImage();
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    lb.setAttribute("aria-hidden", "true");
    if (!state.activeModalAppId) {
      document.body.style.overflow = "";
    }
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    const toastEl = document.getElementById("toast");
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  // Render All
  function renderAll() {
    applyStaticTranslations();
    renderHero();
    renderFilters();
    renderApps();
    renderDevelopers();
    updateStructuredData();

    if (state.activeModalAppId) {
      openAppModal(state.activeModalAppId, false);
    }
  }

  // Event Listeners
  function bindEvents() {
    // Language Switch
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-lang-btn");
        if (nextLang !== "it" && nextLang !== "en") return;
        state.lang = nextLang;
        try {
          localStorage.setItem("achapp_lang", nextLang);
        } catch (e) {}
        renderAll();
      });
    });

    // Theme Switch
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem("achapp_theme", next);
        } catch (e) {}
      });
    }

    // Mobile Menu
    const menuBtn = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        const isOpen = !drawer.hidden;
        drawer.hidden = isOpen;
        menuBtn.setAttribute("aria-expanded", String(!isOpen));
      });

      drawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          drawer.hidden = true;
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Search
    const searchInput = document.getElementById("app-search");
    const searchClear = document.getElementById("search-clear");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.search = searchInput.value;
        if (searchClear) searchClear.hidden = !state.search;
        renderApps();
      });
    }
    if (searchClear && searchInput) {
      searchClear.addEventListener("click", () => {
        state.search = "";
        searchInput.value = "";
        searchClear.hidden = true;
        renderApps();
        searchInput.focus();
      });
    }

    // Reset Filters
    const resetBtn = document.getElementById("reset-filters-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.category = "all";
        state.developerId = "all";
        state.search = "";
        if (searchInput) searchInput.value = "";
        if (searchClear) searchClear.hidden = true;
        renderFilters();
        renderApps();
      });
    }

    // Delegated Clicks (Category, Developer, Open Modal, Lightbox)
    document.addEventListener("click", (e) => {
      const catBtn = e.target.closest("[data-cat]");
      if (catBtn) {
        state.category = catBtn.getAttribute("data-cat") || "all";
        renderFilters();
        renderApps();
        return;
      }

      const devBtn = e.target.closest("[data-dev]");
      if (devBtn) {
        state.developerId = devBtn.getAttribute("data-dev") || "all";
        renderFilters();
        renderApps();
        return;
      }

      const lbBtn = e.target.closest("[data-lightbox-app]");
      if (lbBtn) {
        const appId = lbBtn.getAttribute("data-lightbox-app");
        const idx = Number(lbBtn.getAttribute("data-lightbox-idx") || "0");
        openLightbox(appId, idx);
        return;
      }

      const openAppBtn = e.target.closest("[data-open-app]");
      if (openAppBtn) {
        openAppModal(openAppBtn.getAttribute("data-open-app"));
        return;
      }
    });

    // Modal controls
    const modalBackdrop = document.getElementById("app-modal");
    const modalCloseBtn = document.getElementById("modal-close-btn");
    const modalShareBtn = document.getElementById("modal-share-btn");

    if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeAppModal);
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", (e) => {
        if (e.target === modalBackdrop) closeAppModal();
      });
    }

    if (modalShareBtn) {
      modalShareBtn.addEventListener("click", async () => {
        const url = window.location.href;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(url);
          }
          showToast(t("modal.linkCopied"));
        } catch (err) {
          showToast(url);
        }
      });
    }

    // Lightbox controls
    const lb = document.getElementById("lightbox");
    const lbClose = document.getElementById("lightbox-close");
    const lbPrev = document.getElementById("lightbox-prev");
    const lbNext = document.getElementById("lightbox-next");

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", () => stepLightbox(-1));
    if (lbNext) lbNext.addEventListener("click", () => stepLightbox(1));
    if (lb) {
      lb.addEventListener("click", (e) => {
        if (e.target === lb) closeLightbox();
      });
    }

    // Keyboard navigation
    document.addEventListener("keydown", (e) => {
      const lbOpen = lb && !lb.hidden;
      if (lbOpen) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") stepLightbox(-1);
        if (e.key === "ArrowRight") stepLightbox(1);
        return;
      }
      if (e.key === "Escape" && state.activeModalAppId) {
        closeAppModal();
      }
    });

    // Hash routing (#app=slug)
    window.addEventListener("hashchange", checkUrlHash);
  }

  function checkUrlHash() {
    const hash = window.location.hash || "";
    if (hash.startsWith("#app=")) {
      const target = decodeURIComponent(hash.slice(5));
      openAppModal(target, false);
    }
  }

  // Init
  const footerYear = document.getElementById("footer-year");
  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }

  renderAll();
  bindEvents();
  checkUrlHash();
})();
