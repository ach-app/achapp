/**
 * ACHAPP.IT — Catalogo Ufficiale Applicazioni & Account Sviluppatori
 * ============================================================================
 * Come aggiornare questo file:
 * 1. ATTIVARE UN'APP IN TEST:
 *    Trova l'app nell'array `apps` qui sotto e cambia `published: false` in `published: true`.
 *
 * 2. AGGIUNGERE UN NUOVO ACCOUNT SVILUPPATORE:
 *    Aggiungi un nuovo oggetto nell'array `developers` (vedi il blocco di esempio commentato).
 *    Non appena ci saranno 2 o più account con app pubblicate, il filtro per sviluppatore
 *    comparirà automaticamente nella vetrina!
 *
 * 3. AGGIUNGERE UNA NUOVA APP:
 *    Duplica una scheda esistente in `apps`, imposta `developerId` con l'`id` dell'account
 *    corrispondente e inserisci testi IT/EN, icona, screenshot e link allo store.
 */

window.ACHAPP_CATALOG = {
  site: {
    name: "ACHAPP",
    domain: "achapp.it",
    url: "https://achapp.it",
    contactEmail: "giancarloachler7@gmail.com",
    defaultPrivacyPolicyUrl: "https://sites.google.com/site/achword/privacy"
  },

  developers: [
    {
      id: "giancarlo-achler",
      name: "Giancarlo Achler",
      legalName: "GIANCARLO ACHLER",
      initials: "GA",
      accent: "#38bdf8",
      active: true,
      location: {
        it: "Capranica (VT), Italia",
        en: "Capranica (VT), Italy"
      },
      role: {
        it: "Account Google Play Ufficiale",
        en: "Official Google Play Account"
      },
      bio: {
        it: "Progettazione e sviluppo di applicazioni Android pensate per la vita quotidiana: condivisione rapida della posizione, protezione familiare consensuale e strumenti educativi interattivi.",
        en: "Design and development of Android applications crafted for everyday life: instant location sharing, consent-based family safety, and interactive educational tools."
      },
      stores: {
        googlePlay: "https://play.google.com/store/apps/developer?id=Giancarlo+Achler"
        // appStore: "https://apps.apple.com/developer/..." // opzionale in futuro
      },
      supportEmail: "giancarloachler7@gmail.com",
      privacyPolicyUrl: "https://sites.google.com/site/achword/privacy"
    }

    /* ------------------------------------------------------------------------
     * ESEMPIO FUTURO — Secondo account sviluppatore (decommenta e compila):
     * ------------------------------------------------------------------------
    ,{
      id: "noah-achler",
      name: "Noah Achler",
      legalName: "NOAH ACHLER",
      initials: "NA",
      accent: "#34d399",
      active: true,
      location: {
        it: "Italia",
        en: "Italy"
      },
      role: {
        it: "Account Google Play / App Store",
        en: "Google Play / App Store Account"
      },
      bio: {
        it: "Descrizione del profilo sviluppatore e delle tipologie di app pubblicate.",
        en: "Description of the developer profile and published app categories."
      },
      stores: {
        googlePlay: "https://play.google.com/store/apps/developer?id=Noah+Achler",
        appStore: "https://apps.apple.com/developer/..."
      },
      supportEmail: "contatto@achapp.it",
      privacyPolicyUrl: "https://achapp.it/privacy"
    }
    ------------------------------------------------------------------------ */
  ],

  apps: [
    // ========================================================================
    // 1. IO SONO QUI — PUBBLICA SU GOOGLE PLAY
    // ========================================================================
    {
      id: "it.ach.iosonoqui",
      slug: "io-sono-qui",
      published: true,
      featured: true,
      developerId: "giancarlo-achler",
      accent: "#38bdf8",
      version: "2.1",
      releasedAt: "2026-11-22",
      updatedAt: "2026-11-23",
      androidMin: "7.0+",
      ageRating: "PEGI 3",
      icon: "https://play-lh.googleusercontent.com/uXKDcQC6PBg_XnuSkWX0vvnFtRoZa-jNAGhyWsv1QMwnZgUQeOmU7-96Pj84tnN_-fTVLMp_7br6pBA3C31Lpw=s512-rw",
      featureGraphic: "https://play-lh.googleusercontent.com/9gAjjzcuKivIyI7iZ7GvpXCObK8ay4SB7qCU99N673K1BiB-jgjZuQOa_TxCxfCCtIOMpiMm-m4-Peq1sognrL8=w832-h470-rw",
      screenshots: [
        "https://play-lh.googleusercontent.com/3kpNPy5KGNyQunl38ur2QgNXlTjZwjUN4dLSKjKeqmDmyfRWK1pMhgMsU1cm7nzZ48_rWBifWLdxqYl8tmd5KA=w1052-h592-rw",
        "https://play-lh.googleusercontent.com/RyN0X3BU3lWCJc6dYRUSOQmEce1YTvsUqhH8hlY0aszp2yZ9tayo9ktpjTbG_k0kClCqdgYCay3m2YqLKespHg=w1052-h592-rw",
        "https://play-lh.googleusercontent.com/_gX6a-r9vn8-K8dW7NR6iIIjafsy5ZoIH551ZZC_lkTYetx8pO6mmVu0Bn2STklhS0ZuGxOy7f6BpNHy6_xLgyY=w1052-h592-rw"
      ],
      stores: {
        googlePlay: {
          it: "https://play.google.com/store/apps/details?id=it.ach.iosonoqui&hl=it",
          en: "https://play.google.com/store/apps/details?id=it.ach.iosonoqui&hl=en"
        }
      },
      privacyPolicyUrl: "https://sites.google.com/site/achword/privacy",
      i18n: {
        it: {
          name: "Io Sono Qui",
          tagline: "Salva dove ti trovi in 1 tap e fatti raggiungere subito con Google Maps!",
          category: "Comunicazione",
          categoryKey: "communication",
          price: "Gratis",
          monetization: "Contiene annunci · Acquisti in-app opzionali",
          tags: ["GPS 1-Tap", "Radar & Bussola", "Google Maps", "Privacy Locale"],
          highlights: [
            {
              icon: "pin",
              title: "Salvataggio istantaneo in 1 tap",
              text: "Rileva le coordinate GPS ad alta precisione e risolve automaticamente l'indirizzo stradale."
            },
            {
              icon: "compass",
              title: "Radar e bussola in tempo reale",
              text: "Interfaccia grafica con spazzata radar e bussola integrata per seguire direzione e distanza verso il punto salvato."
            },
            {
              icon: "share",
              title: "Nessuna app richiesta agli amici",
              text: "Condividi via WhatsApp, SMS o Email un link diretto pronto per la navigazione passo-passo su Google Maps."
            },
            {
              icon: "shield",
              title: "Catalogo luoghi & 100% Privacy",
              text: "Organizza i punti per categoria (Auto, Spiaggia, Casa, Incontro). I tuoi dati restano solo sul tuo dispositivo."
            }
          ],
          description: [
            "Ti è mai capitato di non ricordare dove hai parcheggiato l'auto, di perdere l'ombrellone in una spiaggia affollata o di dover spiegare a un amico esattamente dove ti trovi?",
            "Con «Io Sono Qui» risolvi tutto con un semplice tocco: registra istantaneamente le tue coordinate GPS, assegna un nome al punto (es. «Mia Auto», «Punto Incontro», «Spiaggia #42») e condividilo subito con chi vuoi.",
            "Il destinatario non deve installare nulla: riceve un messaggio chiaro con collegamento diretto alle indicazioni stradali di Google Maps su qualsiasi smartphone. Nessun account obbligatorio e nessun tracciamento nascosto."
          ],
          useCases: [
            "🚗 Parcheggio auto in città o nei centri commerciali",
            "🏖️ Ombrellone e punto ritrovo in spiaggia",
            "🤝 Appuntamenti in piazza, parchi o concerti",
            "⛰️ Punto di partenza per escursioni e outdoor"
          ]
        },
        en: {
          name: "I Am Here",
          tagline: "Save your spot in 1 tap and let anyone reach you instantly on Google Maps!",
          category: "Communication",
          categoryKey: "communication",
          price: "Free",
          monetization: "Contains ads · Optional in-app purchases",
          tags: ["1-Tap GPS", "Radar & Compass", "Google Maps", "On-Device Privacy"],
          highlights: [
            {
              icon: "pin",
              title: "Instant 1-tap GPS capture",
              text: "Captures high-precision GPS coordinates and automatically resolves your street address."
            },
            {
              icon: "compass",
              title: "Live graphical radar & compass",
              text: "Intuitive radar sweep and built-in compass showing exact bearing and remaining distance to your saved spot."
            },
            {
              icon: "share",
              title: "No app required for friends",
              text: "Share via WhatsApp, SMS, or Email with a direct Google Maps turn-by-turn navigation link that works on any phone."
            },
            {
              icon: "shield",
              title: "My Spots catalog & 100% Privacy",
              text: "Organize saved places by category (Parking, Beach, Home, Meeting). All data stays exclusively on your device."
            }
          ],
          description: [
            "Ever forgotten where you parked your car, lost your umbrella on a crowded beach, or struggled to explain your exact location to a friend?",
            "With \"I Am Here\" (Io Sono Qui), solve it all with a single tap: capture your high-precision GPS coordinates, name your spot (e.g. \"My Car\", \"Meeting Point\", \"Beach Spot\"), and share it in seconds.",
            "Your contacts don't need to install anything—they receive a ready-to-use Google Maps link on any smartphone. Zero mandatory accounts and zero hidden tracking."
          ],
          useCases: [
            "🚗 Finding your parked car in busy streets or malls",
            "🏖️ Pinning your beach umbrella or resort spot",
            "🤝 Meeting friends at parks, squares, or events",
            "⛰️ Marking trailheads and outdoor waypoints"
          ]
        }
      }
    },

    // ========================================================================
    // 2. DOVE SONO I MIEI — PUBBLICA SU GOOGLE PLAY
    // ========================================================================
    {
      id: "it.ach.dovesonoimiei",
      slug: "dove-sono-i-miei",
      published: true,
      featured: true,
      developerId: "giancarlo-achler",
      accent: "#34d399",
      version: "3.6",
      releasedAt: "2026-11-22",
      updatedAt: "2026-11-30",
      androidMin: "7.0+",
      ageRating: "PEGI 3",
      icon: "https://play-lh.googleusercontent.com/nCz1M5PooFIrLBt_J-LGd5PRNyKKqe1U5tke4CK2eyKsAt3YpSMjuobJjbsOQS9tp1jzfJ_jD47vkjlDfIhOFUw=s512-rw",
      featureGraphic: "https://play-lh.googleusercontent.com/nRSb0UqGryIOsshQeqv1RRbOUrW8lAlu2TepOMoRXK-fKiwketX-oVS7YcnTwUQHJTLVDNOoB5vlbHNGzmJubA=w832-h470-rw",
      screenshots: [
        "https://play-lh.googleusercontent.com/Ix0BYJ5odkGIht8lJY0h0k9kRx2_S_raliLGeb_shH5HR2wpU1tM5QNfhi-9gARjjYfbJVkpNE7lqHo0M4stZA=w1052-h592-rw",
        "https://play-lh.googleusercontent.com/vPfEdIR1qHCxIMmghZv_LflPsx_GbJnNS8LRFdgu7dTRzY_IgZ9APfdPaEnUnieJt2vTjpKjEVCn2RGnMygDQ1g=w1052-h592-rw"
      ],
      stores: {
        googlePlay: {
          it: "https://play.google.com/store/apps/details?id=it.ach.dovesonoimiei&hl=it",
          en: "https://play.google.com/store/apps/details?id=it.ach.dovesonoimiei&hl=en"
        }
      },
      privacyPolicyUrl: "https://sites.google.com/site/achword/privacy",
      i18n: {
        it: {
          name: "Dove Sono i Miei",
          tagline: "Localizza i tuoi familiari sulla mappa in tempo reale per la loro sicurezza.",
          category: "Famiglia & Sicurezza",
          storeCategory: "Intrattenimento",
          categoryKey: "family",
          price: "Gratis",
          monetization: "Contiene annunci · Acquisti in-app opzionali",
          tags: ["Mappa Tempo Reale", "Consenso Esplicito", "Stato Batteria", "Bluetooth & Codice"],
          highlights: [
            {
              icon: "users",
              title: "Mappa familiare in tempo reale",
              text: "Visualizza con precisione la posizione GPS e Wi-Fi dei familiari autorizzati su una mappa chiara e immediata."
            },
            {
              icon: "shield",
              title: "Consenso reciproco esplicito",
              text: "La condivisione funziona esclusivamente con l'autorizzazione attiva e trasparente di ciascun familiare."
            },
            {
              icon: "battery",
              title: "Livello batteria e ultima posizione",
              text: "Controlla la carica residua dei dispositivi collegati e consulta l'ultima posizione nota anche quando sono offline."
            },
            {
              icon: "link",
              title: "Collegamento semplice e veloce",
              text: "Associa i tuoi cari tramite rubrica telefonica, codice di autorizzazione dedicato oppure via Bluetooth."
            }
          ],
          description: [
            "«Dove Sono i Miei» è un'applicazione progettata per consentire ai genitori e alle famiglie di monitorare la posizione geografica dei propri cari in tempo reale con la massima serenità.",
            "Trasparenza e tutela della privacy sono al centro dell'esperienza: l'app opera solo previo consenso attivo di ogni membro collegato e trasmette la posizione in modo sicuro al solo scopo di proteggere la famiglia.",
            "L'applicazione è gratuita per la gestione di un numero base di contatti e offre un singolo acquisto in-app facoltativo per estendere il numero massimo di familiari collegabili."
          ],
          useCases: [
            "👨‍👩‍👧‍👦 Serenità quotidiana per genitori e figli negli spostamenti",
            "🔋 Controllo rapido se un telefono di famiglia ha la batteria scarica",
            "📍 Ultima posizione salvata anche in assenza temporanea di rete",
            "🤝 Connessione trasparente tramite codice o Bluetooth"
          ]
        },
        en: {
          name: "Where Are My Loved Ones",
          tagline: "Locate your family members on the map in real time for their safety.",
          category: "Family & Safety",
          storeCategory: "Entertainment",
          categoryKey: "family",
          price: "Free",
          monetization: "Contains ads · Optional in-app purchases",
          tags: ["Real-Time Map", "Mutual Consent", "Battery Status", "Bluetooth & Code"],
          highlights: [
            {
              icon: "users",
              title: "Real-time family map",
              text: "View accurate GPS and Wi-Fi locations of authorized family members on an intuitive live map."
            },
            {
              icon: "shield",
              title: "Explicit mutual consent",
              text: "Location sharing works strictly with active, transparent authorization from each connected family member."
            },
            {
              icon: "battery",
              title: "Battery level & offline fallback",
              text: "Monitor battery percentages of linked phones and see their last known position whenever a device goes offline."
            },
            {
              icon: "link",
              title: "Flexible pairing options",
              text: "Connect loved ones effortlessly through your phonebook, a dedicated authorization code, or Bluetooth."
            }
          ],
          description: [
            "\"Where Are My Loved Ones\" (Dove Sono i Miei) is designed to help parents and families stay connected and monitor the real-time location of their loved ones with peace of mind.",
            "Built around transparency and privacy: the application operates strictly with each family member's active consent, transmitting location data securely for family protection.",
            "Free to use for a starter group of contacts, with a single optional in-app purchase to expand the maximum number of connected family members."
          ],
          useCases: [
            "👨‍👩‍👧‍👦 Everyday peace of mind for parents and children on the go",
            "🔋 Checking if a loved one's phone battery is running low",
            "📍 Viewing last known coordinates during signal drops",
            "🤝 Simple pairing via invite code, contacts, or Bluetooth"
          ]
        }
      }
    },

    // ========================================================================
    // 3. DOVE SONO I MIEI PLUS — PRECONFIGURATA (attualmente nascosta: published: false)
    //    Imposta `published: true` non appena la scheda Google Play è pubblica!
    // ========================================================================
    {
      id: "it.ach.dovesonoimieiplus",
      slug: "dove-sono-i-miei-plus",
      published: false,
      featured: false,
      developerId: "giancarlo-achler",
      accent: "#a78bfa",
      version: "1.3",
      releasedAt: "2026-11-29",
      updatedAt: "2026-11-29",
      androidMin: "7.0+",
      ageRating: "PEGI 3",
      icon: "https://play-lh.googleusercontent.com/pcsb/AEecphYKLTimLbggY9T8jFW4PZvD2f72gN61NYUNNCGQkb2IW-_7cgmxmh202yuU-nY8bwQcz9eX3C0kRK7Bp0AeuiuFqdH79w=w480-h960-rw",
      featureGraphic: "https://play-lh.googleusercontent.com/pcsb/AEecphZGAurFeWzC4vuDL6n-11P6hRLmrZg-KEbzaYPri2VD-8PbXBTbj96AsY3xL7JP5E8vWIM-gUYWBaMNcbh2thakSAAx3A8C=w832-h470-rw",
      screenshots: [
        "https://play-lh.googleusercontent.com/pcsb/AEecphaSv6ScGUe-OcgeQ9jAR6gPQpSrKX0fJU1NYWezn8qG4aBOS_GqXBq5pEo4Y1Yo_m4o7R2s-Oq40Q7utkCFKfjsVb4ZOri4=w1052-h592-rw",
        "https://play-lh.googleusercontent.com/pcsb/AEecphaCdNtdEATHtn2qONsdjK7wqNyWMqXas6_V8DnZx1Xcfn_CVlWPJOBrn6gSjddsRzYHPW0Ete_P55IvY4DtL8DUPWbj1sU=w1052-h592-rw",
        "https://play-lh.googleusercontent.com/pcsb/AEecphbNHUkkv6TRm1D0VhTFS_0aDViqVCfx_lrBgKro3cvTWCbuZIAh3XKpfU3mv-dbzdM41fzgkKN09Ov1azj4QrOqBX_Uhvk6=w1052-h592-rw"
      ],
      stores: {
        googlePlay: {
          it: "https://play.google.com/store/apps/details?id=it.ach.dovesonoimieiplus&hl=it",
          en: "https://play.google.com/store/apps/details?id=it.ach.dovesonoimieiplus&hl=en"
        }
      },
      privacyPolicyUrl: "https://sites.google.com/site/achword/privacy",
      i18n: {
        it: {
          name: "Dove Sono i Miei plus",
          tagline: "Proteggi anziani e bambini con il Perimetro Sicuro, 100% senza pubblicità.",
          category: "Genitori & Famiglia",
          storeCategory: "Genitori",
          categoryKey: "family",
          price: "4,89 €",
          monetization: "Versione Premium · 100% priva di pubblicità",
          tags: ["Perimetro Geofence", "Allarme Prioritario", "Zero Pubblicità", "Anziani & Bambini"],
          highlights: [
            {
              icon: "radar",
              title: "Perimetro Sicuro (Geofence 100–500 m)",
              text: "Imposta un raggio di protezione personalizzato da 100 a 500 metri intorno al familiare protetto."
            },
            {
              icon: "bell",
              title: "Notifica d'allarme ad alta priorità",
              text: "Ricevi un avviso immediato sullo smartphone se la persona supera il perimetro stabilito."
            },
            {
              icon: "sparkles",
              title: "Esperienza 100% senza pubblicità",
              text: "Interfaccia pulita, immediata e priva di inserzioni per la massima affidabilità in ogni momento."
            },
            {
              icon: "users",
              title: "Pensata per anziani e bambini",
              text: "Ideale per tutelare un nonno disorientato o un bambino al parco con la massima tempestività."
            }
          ],
          description: [
            "«Dove Sono i Miei Plus» è l'applicazione di localizzazione familiare progettata per offrire la massima serenità e sicurezza ai tuoi cari, in particolare anziani e bambini, garantendo un'esperienza 100% priva di pubblicità.",
            "Grazie al sistema avanzato di Perimetro Sicuro (Geofence), puoi impostare un raggio di protezione da 100 a 500 metri intorno al familiare. Se la persona protetta si allontana oltre il recinto stabilito, riceverai immediatamente una notifica d'allarme ad alta priorità sul tuo smartphone."
          ],
          useCases: [
            "👴 Tutela di anziani fragili o soggetti a disorientamento",
            "🧒 Protezione attiva dei bambini al parco o all'aperto",
            "🔔 Avvisi istantanei ad alta priorità sull'uscita dal raggio sicuro"
          ]
        },
        en: {
          name: "Dove Sono i Miei plus",
          tagline: "Protect the elderly and children with Safe Perimeter alerts—100% ad-free.",
          category: "Parenting & Family",
          storeCategory: "Parenting",
          categoryKey: "family",
          price: "€4.89",
          monetization: "Premium Edition · 100% Ad-Free",
          tags: ["Safe Geofence", "High-Priority Alert", "100% Ad-Free", "Elderly & Kids"],
          highlights: [
            {
              icon: "radar",
              title: "Safe Perimeter (100–500m Geofence)",
              text: "Set a customizable protection radius from 100 to 500 meters around your loved one."
            },
            {
              icon: "bell",
              title: "High-priority boundary alarms",
              text: "Receive an immediate high-priority alert if the protected family member steps outside the safe zone."
            },
            {
              icon: "sparkles",
              title: "100% ad-free experience",
              text: "Distraction-free premium interface engineered for maximum reliability."
            },
            {
              icon: "users",
              title: "Tailored for seniors & children",
              text: "Extra peace of mind for caring after a disoriented grandparent or a child at the park."
            }
          ],
          description: [
            "\"Dove Sono i Miei Plus\" is the family locator app designed to offer maximum peace of mind and security to your loved ones, especially the elderly and children, ensuring a 100% ad-free experience.",
            "Thanks to the advanced Safe Perimeter (Geofence) system, you can set a protection radius from 100 to 500 meters around your family member. If they wander beyond the established boundary, you immediately receive a high-priority alarm notification on your smartphone."
          ],
          useCases: [
            "👴 Assisting seniors prone to wandering or disorientation",
            "🧒 Keeping children safe at parks and family outings",
            "🔔 Instant high-priority alerts when crossing safety zones"
          ]
        }
      }
    },

    // ========================================================================
    // 4. EASYREAD IT-ING — PRECONFIGURATA (attualmente nascosta: published: false)
    //    Imposta `published: true` non appena la scheda Google Play è pubblica!
    // ========================================================================
    {
      id: "it.ach.easyread",
      slug: "easyread-it-ing",
      published: false,
      featured: false,
      developerId: "giancarlo-achler",
      accent: "#fbbf24",
      version: "3.6",
      releasedAt: "2026-11-17",
      updatedAt: "2026-11-17",
      androidMin: "7.0+",
      ageRating: "PEGI 3",
      icon: "https://play-lh.googleusercontent.com/rac2nsJoLnHs1zKny5aJ06ZpOxE9cn5n0xj2ExXSOBK_aSZMTiTOQ_2pzsBmmyBsKyPKeR4rZiwEI0YJ5-d0Rw=s512-rw",
      featureGraphic: "https://play-lh.googleusercontent.com/pnaQPWmqbASFrmOdYtDQgoPbf5f8MNYL0HU1_-gUgmAjRyEn2ULrnqB7V3hixnBAwzbryaDdu4qiogXVEXoJ0Q=w832-h470-rw",
      screenshots: [
        "https://play-lh.googleusercontent.com/2mYlypu2LKZZfDu-gIjpqBZCrgBnbaOKmEiUka1kmpHVe0zfyqZSlqpNp5Vi-AMYpF-YWO_EkBdv9dInNGQD3Q=w1052-h592-rw",
        "https://play-lh.googleusercontent.com/HIUrC-foixVJkH0ljfZ_cuS2tMZZvi2sJ7OhC67S1xgvmQhySmM34irFmtuaIjargh3rrxvnKHuK0ecAK7dlsw=w1052-h592-rw",
        "https://play-lh.googleusercontent.com/znRMYobGKDAZiWhLruEpzUBTiShCM7RNsE4p1O8_ImfiFXW0QpANELpNB5woVq9sSFksjZ39b8z3iOTbMR_SpOI=w1052-h592-rw"
      ],
      stores: {
        googlePlay: {
          it: "https://play.google.com/store/apps/details?id=it.ach.easyread&hl=it",
          en: "https://play.google.com/store/apps/details?id=it.ach.easyread&hl=en"
        }
      },
      privacyPolicyUrl: "https://sites.google.com/site/achword/privacy",
      i18n: {
        it: {
          name: "EasyRead it-ing",
          tagline: "Impara a leggere giocando in Italiano e Inglese con riconoscimento vocale!",
          category: "Educazione & Bambini",
          storeCategory: "Intrattenimento",
          categoryKey: "education",
          price: "Gratis",
          monetization: "Contiene annunci",
          tags: ["4–8 Anni", "Riconoscimento Vocale", "Italiano & Inglese", "Gufo Gigi"],
          highlights: [
            {
              icon: "mic",
              title: "Riconoscimento vocale interattivo",
              text: "Ascolta il bambino leggere ad alta voce parola per parola, offrendo 3 tentativi guidati e la pronuncia corretta."
            },
            {
              icon: "globe",
              title: "Bilinguismo naturale IT / EN",
              text: "Passa dall'Italiano all'Inglese con un tocco sulla bandierina per sviluppare pronuncia e vocabolario fin da piccoli."
            },
            {
              icon: "sparkles",
              title: "Sottolineatura magica & Gufo Gigi",
              text: "Ogni parola si illumina per guidare la concentrazione visiva, accompagnata dai premi e dai trofei di Gufo Gigi."
            },
            {
              icon: "book",
              title: "Storie progressive per 4–8 anni",
              text: "Catalogo di racconti illustrati a difficoltà crescente con font ad alta leggibilità e colori pastello."
            }
          ],
          description: [
            "«EasyRead» accompagna i bambini dai 4 agli 8 anni nei primi passi della lettura e nella scoperta precoce dell'Inglese combinando gioco, ascolto e riconoscimento vocale.",
            "Mentre il bambino legge ad alta voce, l'app illumina le parole una alla volta e lo incoraggia senza ansia né giudizi: in caso di difficoltà, concede 3 tentativi prima di suggerire con dolcezza la pronuncia esatta insieme alla mascotte Gufo Gigi.",
            "Include storie ricche e coinvolgenti divise per livello, schermo sempre attivo durante la lettura e pausa automatica intelligente."
          ],
          useCases: [
            "🦉 Primi passi nella lettura ad alta voce (4–8 anni)",
            "🇬🇧🇮🇹 Avvicinamento naturale alla pronuncia inglese",
            "🏆 Apprendimento gamificato senza stress con stelle e trofei"
          ]
        },
        en: {
          name: "EasyRead it-ing",
          tagline: "Learn to read through play in Italian & English with interactive voice recognition!",
          category: "Education & Kids",
          storeCategory: "Entertainment",
          categoryKey: "education",
          price: "Free",
          monetization: "Contains ads",
          tags: ["Ages 4–8", "Voice Recognition", "Italian & English", "Gigi the Owl"],
          highlights: [
            {
              icon: "mic",
              title: "Interactive voice recognition",
              text: "Listens as your child reads aloud in real time, offering 3 gentle attempts before modeling the pronunciation."
            },
            {
              icon: "globe",
              title: "Natural IT / EN bilingual switch",
              text: "Tap the flag to switch between Italian and English stories and build native pronunciation early."
            },
            {
              icon: "sparkles",
              title: "Word-by-word magic highlighting",
              text: "Words light up as the microphone listens, keeping visual focus effortless alongside Gigi the Owl's trophies."
            },
            {
              icon: "book",
              title: "Progressive stories for ages 4–8",
              text: "High-legibility fonts, pastel colors, and leveled stories from first syllables to full adventures."
            }
          ],
          description: [
            "\"EasyRead\" guides children aged 4 to 8 through their first steps in reading and early English learning by combining play, listening, and smart voice recognition.",
            "As children read aloud, each word lights up in sequence with stress-free encouragement from Gigi the Owl—giving three guided tries on tricky words before speaking the exact pronunciation.",
            "Designed with child-friendly pastel visuals, high-readability typography, keep-screen-awake mode, and smart inactivity pause."
          ],
          useCases: [
            "🦉 Building reading confidence aloud (ages 4–8)",
            "🇬🇧🇮🇹 Bilingual Italian & English vocabulary practice",
            "🏆 Stress-free gamified learning with stars and trophies"
          ]
        }
      }
    }
  ]
};
