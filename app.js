/**
     * Le 10 affermazioni del test (ordine e testo esatti).
     */
    const STATEMENTS = [
      "Quando riordino la stanza, faccio fatica a buttare via oggetti apparentemente inutili.",
      "Una canzone o un odore improvviso riesce a cambiarmi l'umore in un secondo.",
      "Mi capita spesso di rileggere vecchie conversazioni.",
      "Faccio fatica a familiarizzare con i posti nuovi.",
      "I momenti più belli si capiscono davvero solo quando sono già passati.",
      "Preferisco tenermi ciò che mi ha portato tanti ricordi che comprare qualcosa di completamente nuovo.",
      "Quando cambia una stagione o finisce un periodo, sento il bisogno di fermarmi a osservare cosa resta.",
      "Mi affeziono più facilmente alle abitudini e alle atmosfere che alle cose in sé.",
      "Preferisco immaginare come sarebbe potuto essere un momento piuttosto che viverlo in modo troppo diretto.",
      "Penso che ciò che siamo oggi dipenda dalla nostra empatia di rivivere certe situazioni."
    ];

    /**
     * Scala graduale a 5 cerchi allineata orizzontalmente.
     */
    const LIKERT_STEPS = [
      { value: 1, sizeClass: "w-11 h-11 sm:w-12 sm:h-12", borderClass: "border-slateMuted/75", title: "1 su 5" },
      { value: 2, sizeClass: "w-9 h-9 sm:w-10 sm:h-10", borderClass: "border-sandDeep", title: "2 su 5" },
      { value: 3, sizeClass: "w-7 h-7 sm:w-8 sm:h-8", borderClass: "border-hairline", title: "3 su 5" },
      { value: 4, sizeClass: "w-9 h-9 sm:w-10 sm:h-10", borderClass: "border-charcoal/70", title: "4 su 5" },
      { value: 5, sizeClass: "w-11 h-11 sm:w-12 sm:h-12", borderClass: "border-charcoal", title: "5 su 5" }
    ];

    /**
     * I 4 archetipi con relative fasce percentuali, sottotitoli, SVG lunari e testi declinati per genere.
     */
    const ARCHETYPES = [
      {
        name: "ZENIT",
        subtitle: "Lo spirito libero",
        min: 0,
        max: 25,
        rangeText: "0% – 25%",
        moonSvg: `
          <svg width="68" height="68" viewBox="0 0 76 76" fill="none">
            <circle cx="38" cy="38" r="29" stroke="#B5A689" stroke-width="1" stroke-dasharray="2 3" />
            <circle cx="38" cy="38" r="20" fill="#FAF8F4" stroke="#262523" stroke-width="1.4" />
          </svg>
        `,
        descriptions: {
          F: "Non sei una persona fredda o distratta: semplicemente il tuo sguardo punta sempre un metro più avanti. Quando una cosa finisce, fai fatica a restare ferma a guardarla; preferisci chiudere la porta e fare spazio per capire cosa c'è dopo. Ti capita raramente di riascoltare una canzone solo per riaprire una ferita, e quando butti via un biglietto o una foto non lo vivi come un momento di rancore. Per te la nostalgia non è una stanza in cui tornare ad abitare: sei uno spirito libero, pronta alla prossima sfida.",
          M: "Non sei una persona fredda o distratta: semplicemente il tuo sguardo punta sempre un metro più avanti. Quando una cosa finisce, fai fatica a restare fermo a guardarla; preferisci chiudere la porta e fare spazio per capire cosa c'è dopo. Ti capita raramente di riascoltare una canzone solo per riaprire una ferita, e quando butti via un biglietto o una foto non lo vivi come un momento di rancore. Per te la nostalgia non è una stanza in cui tornare ad abitare: sei uno spirito libero, pronto alla prossima sfida.",
          N: "Non sei una persona fredda o distratta: semplicemente il tuo sguardo punta sempre un metro più avanti. Quando una cosa finisce, fai fatica a restare a guardarla; preferisci chiudere la porta e fare spazio per capire cosa c'è dopo. Ti capita raramente di riascoltare una canzone solo per riaprire una ferita, e quando butti via un biglietto o una foto non lo vivi come un momento di rancore. Per te la nostalgia non è una stanza in cui tornare ad abitare: sei una persona libera, pronta alla prossima sfida."
        }
      },
      {
        name: "FALCE",
        subtitle: "Il selettivo",
        min: 26,
        max: 50,
        rangeText: "26% – 50%",
        moonSvg: `
          <svg width="68" height="68" viewBox="0 0 76 76" fill="none">
            <circle cx="38" cy="38" r="29" stroke="#B5A689" stroke-width="1" stroke-dasharray="2 3" />
            <circle cx="38" cy="38" r="20" fill="#F2EFEA" stroke="#262523" stroke-width="1.4" />
            <path d="M38 18 A20 20 0 0 1 38 58 A11.5 20 0 0 0 38 18 Z" fill="#262523" />
          </svg>
        `,
        descriptions: {
          F: "A prima vista sembri una persona molto pragmatica, capace di andare avanti senza guardarsi troppo indietro. In realtà non dimentichi quasi nulla: hai solo imparato a fare selezione. Non tieni tutto, ma scegli ciò che vuoi conservare — magari un messaggio salvato o un oggetto in fondo a un cassetto. Raramente ti lasci travolgere dalla malinconia in pubblico: la tua nostalgia non fa rumore e non ti blocca, è silenziosa e ordinata, come te.",
          M: "A prima vista sembri una persona molto pragmatica, capace di andare avanti senza guardarsi troppo indietro. In realtà non dimentichi quasi nulla: hai solo imparato a fare selezione. Non tieni tutto, ma scegli ciò che vuoi conservare — magari un messaggio salvato o un oggetto in fondo a un cassetto. Raramente ti lasci travolgere dalla malinconia in pubblico: la tua nostalgia non fa rumore e non ti blocca, è silenziosa e ordinata, come te.",
          N: "A prima vista sembri una persona molto pragmatica, capace di andare avanti senza guardarsi troppo indietro. In realtà non dimentichi quasi nulla: hai solo imparato a fare selezione. Non tieni tutto, ma scegli ciò che vuoi conservare — magari un messaggio salvato o un oggetto in fondo a un cassetto. Raramente ti lasci travolgere dalla malinconia in pubblico: la tua nostalgia non fa rumore e non ti blocca, è silenziosa e ordinata, come te."
        }
      },
      {
        name: "ALBEDO",
        subtitle: "Il custode",
        min: 51,
        max: 75,
        rangeText: "51% – 75%",
        moonSvg: `
          <svg width="68" height="68" viewBox="0 0 76 76" fill="none">
            <circle cx="38" cy="38" r="29" stroke="#B5A689" stroke-width="1" stroke-dasharray="2 3" />
            <circle cx="38" cy="38" r="20" fill="#F2EFEA" stroke="#262523" stroke-width="1.4" />
            <path d="M38 18 A20 20 0 0 1 38 58 Z" fill="#262523" />
          </svg>
        `,
        descriptions: {
          F: "Più che ai singoli fatti, tu ti leghi a molte cose che ti appaiono in determinati momenti della giornata. Ti basta una luce particolare nel tardo pomeriggio, l'odore di una strada dopo la pioggia o sentire un brano che ascoltavi da piccola per ritornare con la mente a ricordi molto lontani. Ti accorgi spesso di aver amato un periodo solo quando sta già cambiando forma, e ti ritrovi a osservarlo con quello sguardo un po' agrodolce di chi vorrebbe fermare il tempo almeno per 5 minuti. Non vivi nel passato, ma lo porti sempre con te: ciò che vedi oggi dialoga con ciò che hai vissuto.",
          M: "Più che ai singoli fatti, tu ti leghi a molte cose che ti appaiono in determinati momenti della giornata. Ti basta una luce particolare nel tardo pomeriggio, l'odore di una strada dopo la pioggia o sentire un brano che ascoltavi da piccolo per ritornare con la mente a ricordi molto lontani. Ti accorgi spesso di aver amato un periodo solo quando sta già cambiando forma, e ti ritrovi a osservarlo con quello sguardo un po' agrodolce di chi vorrebbe fermare il tempo almeno per 5 minuti. Non vivi nel passato, ma lo porti sempre con te: ciò che vedi oggi dialoga con ciò che hai vissuto.",
          N: "Più che ai singoli fatti, ti leghi a molte cose che emergono in momenti precisi della giornata. Ti basta una luce particolare nel tardo pomeriggio, l'odore di una strada dopo la pioggia o un brano ascoltato in passato per ritornare con la mente a ricordi lontani. Ti accorgi spesso di aver amato un periodo proprio mentre sta cambiando forma. Osservi quel passaggio con uno sguardo agrodolce, come chi vorrebbe fermare il tempo per cinque minuti. Non vivi nel passato, ma lo porti con te: ciò che vivi oggi dialoga con ciò che hai vissuto."
        }
      },
      {
        name: "ECLISSI",
        subtitle: "L'archivio",
        min: 76,
        max: 100,
        rangeText: "76% – 100%",
        moonSvg: `
          <svg width="68" height="68" viewBox="0 0 76 76" fill="none">
            <circle cx="38" cy="38" r="29" stroke="#B5A689" stroke-width="1" stroke-dasharray="2 3" />
            <circle cx="38" cy="38" r="21" fill="#E5DEC9" stroke="#262523" stroke-width="1.2" />
            <circle cx="38" cy="38" r="15.5" fill="#262523" />
          </svg>
        `,
        descriptions: {
          F: "Per te nulla passa davvero del tutto: ogni luogo in cui sei stata, ogni conversazione importante e ogni piccola abitudine continua ad esistere dentro di te. Hai una memoria emotiva profondissima, fatta di dettagli che gli altri nemmeno notano. A volte fai fatica a lasciare andare oggetti, ricordi o periodi perché senti che, insieme a loro, rischierebbe di svanire anche una parte di chi eri in quel momento. La tua nostalgia non è solo guardare indietro: è un modo per dare valore alle cose, che trasforma ogni ricordo in qualcosa che continuerà a vivere nel tuo cuore.",
          M: "Per te nulla passa davvero del tutto: ogni luogo in cui sei stato, ogni conversazione importante e ogni piccola abitudine continua ad esistere dentro di te. Hai una memoria emotiva profondissima, fatta di dettagli che gli altri nemmeno notano. A volte fai fatica a lasciare andare oggetti, ricordi o periodi perché senti che, insieme a loro, rischierebbe di svanire anche una parte di chi eri in quel momento. La tua nostalgia non è solo guardare indietro: è un modo per dare valore alle cose, che trasforma ogni ricordo in qualcosa che continuerà a vivere nel tuo cuore.",
          N: "Per te nulla passa davvero del tutto: ogni luogo, ogni conversazione importante e ogni piccola abitudine continua ad esistere dentro di te. Hai una memoria emotiva profondissima, fatta di dettagli che gli altri nemmeno notano. A volte fai fatica a lasciare andare oggetti, ricordi o periodi perché senti che, insieme a loro, potrebbe svanire anche una parte di ciò che eri in quel momento. La tua nostalgia non è solo guardare indietro: è un modo per dare valore alle cose e trasformare ogni ricordo in qualcosa che continuerà a vivere nel tuo cuore."
        }
      }
    ];

    // Conteggi iniziali per la sezione dei risultati degli altri partecipanti
    const BASE_PARTICIPANTS = {
      ZENIT: 26,
      FALCE: 42,
      ALBEDO: 56,
      ECLISSI: 36
    };
    const STORAGE_KEY = "albedo_tesi_tang_stats_v1";
    const POSTITS_STORAGE_KEY = "albedo_tesi_tang_postits_v1";
    const BOARD_UNLOCKED_KEY = "albedo_tesi_tang_board_unlocked_v1";

    function escapeHtml(value) {
      return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
    }

    /**
     * Catalogo sticker SVG a tema lunare ed editoriale per decorare i post-it.
     */
    const LUNAR_STICKERS = [
      {
        id: "crescent",
        label: "Falce",
        svg: `<svg width="34" height="34" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="14" fill="#EFE8D8" stroke="#262523" stroke-width="1.3"/><path d="M20 6 A14 14 0 0 1 20 34 A8 14 0 0 0 20 6 Z" fill="#262523"/></svg>`
      },
      {
        id: "fullmoon",
        label: "Luna piena",
        svg: `<svg width="34" height="34" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="14" fill="#FAF8F4" stroke="#262523" stroke-width="1.3"/><circle cx="15" cy="16" r="2.2" fill="#DFD8CC"/><circle cx="24" cy="23" r="3" fill="#DFD8CC"/><circle cx="23" cy="14" r="1.4" fill="#DFD8CC"/></svg>`
      },
      {
        id: "star",
        label: "Stella",
        svg: `<svg width="34" height="34" viewBox="0 0 40 40" fill="none"><path d="M20 5 L23 17 L35 20 L23 23 L20 35 L17 23 L5 20 L17 17 Z" fill="#E5DEC9" stroke="#262523" stroke-width="1.2" stroke-linejoin="round"/></svg>`
      },
      {
        id: "tape",
        label: "Nastro",
        svg: `<svg width="38" height="24" viewBox="0 0 44 26" fill="none"><rect x="3" y="5" width="38" height="16" rx="2" transform="rotate(-5 22 13)" fill="#E5DEC9" fill-opacity="0.88" stroke="#B5A689" stroke-width="1.1"/></svg>`
      },
      {
        id: "flower",
        label: "Fiore secco",
        svg: `<svg width="34" height="34" viewBox="0 0 40 40" fill="none"><path d="M20 33 V15" stroke="#262523" stroke-width="1.3" stroke-linecap="round"/><circle cx="20" cy="13" r="3" fill="#B5A689" stroke="#262523" stroke-width="1.1"/><circle cx="15" cy="11" r="2.5" fill="#FAF8F4" stroke="#262523" stroke-width="1.1"/><circle cx="25" cy="11" r="2.5" fill="#FAF8F4" stroke="#262523" stroke-width="1.1"/><circle cx="17" cy="16" r="2.5" fill="#FAF8F4" stroke="#262523" stroke-width="1.1"/><circle cx="23" cy="16" r="2.5" fill="#FAF8F4" stroke="#262523" stroke-width="1.1"/></svg>`
      },
      {
        id: "stamp",
        label: "Timbro",
        svg: `<svg width="38" height="34" viewBox="0 0 44 38" fill="none"><rect x="4" y="6" width="36" height="26" rx="4" transform="rotate(4 22 19)" fill="#FAF8F4" stroke="#262523" stroke-width="1.2" stroke-dasharray="2 2"/><text x="22" y="22" text-anchor="middle" font-family="serif" font-size="8" letter-spacing="1.5" fill="#262523">ALBEDO</text></svg>`
      }
    ];

    /**
     * Post-it precaricati degli altri partecipanti per popolare la bacheca.
     */
    const DEFAULT_COMMUNITY_POSTITS = [
      {
        id: "seed-1",
        archetype: "ALBEDO",
        paperClass: "postit-paper-ivory",
        text: "Non avere fretta di capire tutto subito: certe sere tornano a trovarti anni dopo ed è lì che capisci quanto erano belle.",
        stickers: [
          { stickerId: "crescent", x: 14, y: 12 },
          { stickerId: "star", x: 82, y: 72 }
        ]
      },
      {
        id: "seed-2",
        archetype: "ZENIT",
        paperClass: "postit-paper-sand",
        text: "Fai foto solo quando ti va davvero, poi metti via il telefono e guardati intorno. Le cose migliori non stanno nella galleria.",
        stickers: [
          { stickerId: "fullmoon", x: 80, y: 14 }
        ]
      },
      {
        id: "seed-3",
        archetype: "ECLISSI",
        paperClass: "postit-paper-mist",
        text: "Conserva almeno un biglietto del treno o uno scontrino di una giornata felice: a distanza di anni valgono più di mille parole.",
        stickers: [
          { stickerId: "flower", x: 12, y: 70 },
          { stickerId: "stamp", x: 76, y: 14 }
        ]
      },
      {
        id: "seed-4",
        archetype: "FALCE",
        paperClass: "postit-paper-ivory",
        text: "Tieni solo ciò che ti fa sorridere senza pesarti. Fare spazio non significa dimenticare, significa scegliere cosa portare avanti.",
        stickers: [
          { stickerId: "tape", x: 82, y: 18 }
        ]
      },
      {
        id: "seed-5",
        archetype: "ALBEDO",
        paperClass: "postit-paper-sand",
        text: "Quando senti una canzone che ascoltavi anni fa, fermati un minuto ad ascoltarla fino alla fine. È un piccolo viaggio gratuito.",
        stickers: [
          { stickerId: "star", x: 15, y: 16 }
        ]
      },
      {
        id: "seed-6",
        archetype: "ECLISSI",
        paperClass: "postit-paper-ivory",
        text: "Dì alle persone che vuoi loro bene mentre ci sei dentro, non solo quando quel periodo è già diventato un ricordo.",
        stickers: [
          { stickerId: "crescent", x: 80, y: 68 }
        ]
      }
    ];

    // Stato applicativo
    let selectedGender = null; // "F" | "M" | "N"
    let responses = new Array(STATEMENTS.length).fill(null);
    let currentUserArchetype = "ALBEDO";
    let selectedPaperClass = "postit-paper-ivory";
    let draftStickers = []; // { uid, stickerId, x, y }
    let isBoardUnlocked = false;

    // Riferimenti DOM principali
    const introSection = document.getElementById("intro-section");
    const quizSection = document.getElementById("quiz-section");
    const resultSection = document.getElementById("result-section");
    const homeLogoBtn = document.getElementById("home-logo-btn");
    const headerCounter = document.getElementById("header-counter");
    const progressTrack = document.getElementById("progress-track");
    const progressFill = document.getElementById("progress-fill");

    const openMenuBtn = document.getElementById("open-menu-btn");
    const closeMenuBtn = document.getElementById("close-menu-btn");
    const archetypesDrawer = document.getElementById("archetypes-drawer");
    const drawerProfilesList = document.getElementById("drawer-profiles-list");

    const genderOptions = document.querySelectorAll(".gender-option");
    const genderErrorMsg = document.getElementById("gender-error-msg");
    const startTestBtn = document.getElementById("start-test-btn");

    const statementsList = document.getElementById("statements-list");
    const quizProgressText = document.getElementById("quiz-progress-text");
    const missingBanner = document.getElementById("missing-banner");
    const missingBannerText = document.getElementById("missing-banner-text");
    const goToMissingBtn = document.getElementById("go-to-missing-btn");
    const quizForm = document.getElementById("quiz-form");
    const submitHint = document.getElementById("submit-hint");
    const submitTestBtn = document.getElementById("submit-test-btn");
    const retakeTestBtn = document.getElementById("retake-test-btn");

    /**
     * Restituisce la descrizione declinata in base al genere selezionato.
     */
    function getDescriptionForGender(archetype, genderCode) {
      const key = genderCode && archetype.descriptions[genderCode] ? genderCode : "N";
      return archetype.descriptions[key];
    }

    /**
     * Popola e gestisce il menù modale degli Archetipi.
     */
    function renderDrawerProfiles() {
      const activeGender = selectedGender || "N";
      drawerProfilesList.innerHTML = ARCHETYPES.map((arch) => `
        <article class="bg-silverStone border border-hairline rounded-2xl p-5">
          <div class="flex items-center justify-between gap-3 mb-3">
            <div class="flex items-center gap-3.5">
              <div class="shrink-0 scale-75 origin-left">${arch.moonSvg}</div>
              <div>
                <h3 class="font-serif text-2xl font-semibold tracking-[0.14em] uppercase text-charcoal leading-none">
                  ${arch.name}
                </h3>
                <p class="font-serif italic text-lg text-slateMuted mt-0.5">
                  ${arch.subtitle}
                </p>
              </div>
            </div>
            <span class="text-[11px] font-semibold uppercase tracking-wider text-charcoal bg-pearl border border-hairline px-3 py-1 rounded-full shrink-0">
              ${arch.rangeText}
            </span>
          </div>
          <p class="text-xs sm:text-sm text-charcoal/90 leading-relaxed">
            ${getDescriptionForGender(arch, activeGender)}
          </p>
        </article>
      `).join("");
    }

    openMenuBtn.addEventListener("click", () => {
      renderDrawerProfiles();
      openMenuBtn.setAttribute("aria-expanded", "true");
      archetypesDrawer.classList.remove("hidden");
      closeMenuBtn.focus();
    });

    function closeDrawer() {
      archetypesDrawer.classList.add("hidden");
      openMenuBtn.setAttribute("aria-expanded", "false");
      openMenuBtn.focus();
    }

    closeMenuBtn.addEventListener("click", closeDrawer);

    archetypesDrawer.addEventListener("click", (e) => {
      if (e.target === archetypesDrawer) {
        closeDrawer();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !archetypesDrawer.classList.contains("hidden")) {
        closeDrawer();
      }
    });

    // Gestione selezione genere nella schermata iniziale
    genderOptions.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedGender = btn.dataset.gender;
        genderOptions.forEach((opt) => {
          const isSelected = opt.dataset.gender === selectedGender;
          opt.classList.toggle("active", isSelected);
          opt.setAttribute("aria-checked", isSelected ? "true" : "false");
          opt.tabIndex = isSelected ? 0 : -1;
        });
        genderErrorMsg.classList.add("hidden");
      });

      btn.addEventListener("keydown", (e) => {
        if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
        e.preventDefault();
        const options = Array.from(genderOptions);
        const currentIndex = options.indexOf(btn);
        const direction = ["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : -1;
        const next = options[(currentIndex + direction + options.length) % options.length];
        next.focus();
        next.click();
      });
    });

    // Avvio del test
    startTestBtn.addEventListener("click", () => {
      if (!selectedGender) {
        genderErrorMsg.classList.remove("hidden");
        return;
      }

      introSection.classList.add("hidden");
      resultSection.classList.add("hidden");
      quizSection.classList.remove("hidden");

      headerCounter.classList.remove("hidden");
      progressTrack.classList.remove("hidden");
      updateCompletionUI();

      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    homeLogoBtn.addEventListener("click", () => {
      quizSection.classList.add("hidden");
      resultSection.classList.add("hidden");
      introSection.classList.remove("hidden");

      headerCounter.classList.add("hidden");
      progressTrack.classList.add("hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    /**
     * Renderizza i 10 blocchi delle affermazioni con tipografia editoriale e scala a 5 cerchi.
     */
    function renderStatements() {
      statementsList.innerHTML = "";

      STATEMENTS.forEach((text, index) => {
        const numLabel = String(index + 1).padStart(2, "0");
        const card = document.createElement("div");
        card.id = `statement-card-${index}`;
        card.className = "statement-card rounded-3xl p-6 sm:p-8";

        const circlesMarkup = LIKERT_STEPS.map((step) => `
          <button
            type="button"
            data-index="${index}"
            data-value="${step.value}"
            aria-pressed="false"
            aria-label="Affermazione ${index + 1}, opzione ${step.title}"
            title="${step.title}"
            class="likert-btn ${step.sizeClass} rounded-full border-2 ${step.borderClass} flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-charcoal/30"
          ></button>
        `).join("");

        card.innerHTML = `
          <div class="flex items-center justify-between gap-2 pb-4 mb-6 border-b border-hairline/80">
            <span class="text-xs font-semibold tracking-[0.22em] uppercase text-slateMuted">
              ${numLabel}
            </span>
            <span
              id="badge-${index}"
              class="text-[11px] font-medium tracking-[0.14em] uppercase px-3 py-1 rounded-full bg-pearl border border-hairline text-slateMuted transition-colors"
            >
              In attesa
            </span>
          </div>

          <p class="font-serif text-2xl sm:text-[31px] text-charcoal font-normal leading-[1.36] tracking-[0.005em] text-center max-w-xl mx-auto mb-9">
            ${text}
          </p>

          <div class="likert-scale-row max-w-xl mx-auto flex items-center justify-between gap-3 sm:gap-5 pt-1">
            <span class="text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] text-slateMuted shrink-0 text-left w-24 sm:w-28">
              In disaccordo
            </span>

            <div class="flex items-center justify-center gap-2 sm:gap-3.5 flex-1">
              ${circlesMarkup}
            </div>

            <span class="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-charcoal shrink-0 text-right w-24 sm:w-28">
              D'accordo
            </span>
          </div>
        `;

        statementsList.appendChild(card);
      });
    }

    // Delegazione evento click sui cerchi Likert
    statementsList.addEventListener("click", (e) => {
      const btn = e.target.closest(".likert-btn");
      if (!btn) return;
      const idx = parseInt(btn.dataset.index, 10);
      const val = parseInt(btn.dataset.value, 10);
      setStatementResponse(idx, val);
    });

    function setStatementResponse(index, value) {
      responses[index] = value;

      const card = document.getElementById(`statement-card-${index}`);
      const badge = document.getElementById(`badge-${index}`);
      const buttons = card.querySelectorAll(".likert-btn");

      buttons.forEach((b) => {
        const isSelected = parseInt(b.dataset.value, 10) === value;
        b.classList.toggle("selected", isSelected);
        b.setAttribute("aria-pressed", isSelected ? "true" : "false");
      });

      card.classList.remove("missing-alert");
      card.classList.add("answered");

      if (badge) {
        badge.textContent = "Registrata";
        badge.classList.remove("bg-pearl", "border-hairline", "text-slateMuted");
        badge.classList.add("bg-charcoal", "border-charcoal", "text-pearl");
      }

      updateCompletionUI();
    }

    function updateCompletionUI() {
      const completed = responses.filter((r) => r !== null).length;
      const total = STATEMENTS.length;
      const pct = (completed / total) * 100;

      progressFill.style.width = `${pct}%`;
      headerCounter.textContent = `${completed} / ${total}`;
      quizProgressText.textContent = `${completed} / ${total} completate`;
      submitHint.textContent = `${completed} di ${total} affermazioni completate`;
      progressTrack.setAttribute("aria-valuenow", String(completed));

      if (completed === total) {
        missingBanner.classList.add("hidden");
        submitTestBtn.classList.remove("opacity-45", "cursor-not-allowed");
      } else {
        submitTestBtn.classList.add("opacity-45", "cursor-not-allowed");
      }
    }

    quizForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const firstUnanswered = responses.findIndex((r) => r === null);

      if (firstUnanswered !== -1) {
        const remaining = responses.filter((r) => r === null).length;
        missingBannerText.textContent = remaining === 1
          ? `Manca ancora 1 risposta (affermazione ${String(firstUnanswered + 1).padStart(2, "0")}).`
          : `Mancano ancora ${remaining} risposte prima di scoprire il risultato.`;
        missingBanner.classList.remove("hidden");

        const targetCard = document.getElementById(`statement-card-${firstUnanswered}`);
        targetCard.classList.add("missing-alert");
        targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      showResult();
    });

    goToMissingBtn.addEventListener("click", () => {
      const firstUnanswered = responses.findIndex((r) => r === null);
      if (firstUnanswered !== -1) {
        const targetCard = document.getElementById(`statement-card-${firstUnanswered}`);
        targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });

    /**
     * Gestione conteggi collettivi salvati localmente per mostrare i risultati degli altri.
     */
    function loadParticipantsCounts() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          return {
            ZENIT: Number(parsed.ZENIT) || BASE_PARTICIPANTS.ZENIT,
            FALCE: Number(parsed.FALCE) || BASE_PARTICIPANTS.FALCE,
            ALBEDO: Number(parsed.ALBEDO) || BASE_PARTICIPANTS.ALBEDO,
            ECLISSI: Number(parsed.ECLISSI) || BASE_PARTICIPANTS.ECLISSI
          };
        }
      } catch (err) {
        // Fallback sicuro in caso di storage non disponibile
      }
      return { ...BASE_PARTICIPANTS };
    }

    function saveParticipantArchetype(archetypeName) {
      const counts = loadParticipantsCounts();
      if (counts[archetypeName] !== undefined) {
        counts[archetypeName] += 1;
      }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(counts));
      } catch (err) {
        // Ignora eventuali limitazioni di storage
      }
      return counts;
    }

    /**
     * Renderizza la distribuzione percentuale e le schede interattive dei 4 archetipi.
     */
    function renderOthersDistribution(counts, userArchetypeName, genderCode) {
      const totalVotes = Object.values(counts).reduce((acc, v) => acc + v, 0);
      const badgeEl = document.getElementById("participants-count-badge");
      const distContainer = document.getElementById("others-distribution");
      const tabsContainer = document.getElementById("result-profile-tabs");

      badgeEl.textContent = `${totalVotes} risposte`;
      distContainer.innerHTML = "";

      ARCHETYPES.forEach((arch) => {
        const count = counts[arch.name] || 0;
        const share = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
        const isCurrentUser = arch.name === userArchetypeName;

        const row = document.createElement("div");
        row.className = `p-3.5 rounded-2xl border ${isCurrentUser ? "bg-pearl border-charcoal" : "bg-pearl/75 border-hairline"}`;
        row.innerHTML = `
          <div class="flex items-center justify-between gap-2 text-xs mb-2">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="font-serif text-base font-semibold tracking-[0.12em] uppercase text-charcoal">${arch.name}</span>
              <span class="font-serif italic text-sm text-slateMuted">${arch.subtitle}</span>
              ${isCurrentUser ? '<span class="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-charcoal text-pearl">Il tuo profilo</span>' : ""}
            </div>
            <span class="font-semibold text-charcoal">${share}%</span>
          </div>
          <div class="w-full h-1.5 bg-silverStone border border-hairline/70 rounded-full overflow-hidden">
            <div
              class="h-full rounded-full transition-all duration-700"
              style="width: ${share}%; background-color: ${isCurrentUser ? "#262523" : "#9C8E74"};"
            ></div>
          </div>
        `;
        distContainer.appendChild(row);
      });

      tabsContainer.innerHTML = "";
      ARCHETYPES.forEach((arch) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.dataset.profile = arch.name;
        btn.className = `result-tab px-3 py-2.5 rounded-xl border border-hairline bg-pearl text-charcoal text-xs font-semibold uppercase tracking-[0.14em] hover:border-charcoal transition-all ${arch.name === userArchetypeName ? "active" : ""}`;
        btn.textContent = arch.name;
        btn.addEventListener("click", () => {
          selectProfileTab(arch.name, genderCode);
        });
        tabsContainer.appendChild(btn);
      });

      selectProfileTab(userArchetypeName, genderCode);
    }

    function selectProfileTab(archetypeName, genderCode) {
      const arch = ARCHETYPES.find((item) => item.name === archetypeName) || ARCHETYPES[0];
      document.querySelectorAll(".result-tab").forEach((t) => {
        t.classList.toggle("active", t.dataset.profile === arch.name);
      });

      document.getElementById("tab-profile-name").textContent = arch.name;
      document.getElementById("tab-profile-subtitle").textContent = arch.subtitle;
      document.getElementById("tab-profile-range").textContent = arch.rangeText;
      document.getElementById("tab-profile-desc").textContent = getDescriptionForGender(arch, genderCode);
    }

    /**
     * Calcola il punteggio (10–50 -> 0%–100%) e mostra il risultato finale.
     */
    function showResult() {
      const rawScore = responses.reduce((sum, val) => sum + val, 0); // range 10..50
      const percentage = Math.round(((rawScore - 10) / 40) * 100);   // range 0..100

      const matchedArchetype =
        ARCHETYPES.find((a) => percentage >= a.min && percentage <= a.max) ||
        ARCHETYPES[ARCHETYPES.length - 1];

      const genderKey = selectedGender || "N";
      const personalizedDesc = getDescriptionForGender(matchedArchetype, genderKey);

      document.getElementById("result-moon-svg").innerHTML = matchedArchetype.moonSvg;
      document.getElementById("result-range-pill").textContent = matchedArchetype.rangeText;
      document.getElementById("result-percent").textContent = `${percentage}%`;
      document.getElementById("result-archetype-name").textContent = matchedArchetype.name;
      document.getElementById("result-archetype-subtitle").textContent = matchedArchetype.subtitle;
      document.getElementById("result-archetype-desc").textContent = personalizedDesc;

      // Aggiornamento barra dello spettro lunare
      const clampedPos = Math.max(3, Math.min(97, percentage));
      document.getElementById("spectrum-score-readout").textContent = `${percentage}%`;
      document.getElementById("spectrum-bar-fill").style.width = `${percentage}%`;
      document.getElementById("spectrum-pointer").style.left = `${clampedPos}%`;

      document.querySelectorAll(".spectrum-step").forEach((el) => {
        const active = el.dataset.spectrum === matchedArchetype.name;
        el.classList.toggle("text-charcoal", active);
        el.classList.toggle("underline", active);
        el.classList.toggle("text-slateMuted", !active);
      });

      const updatedCounts = saveParticipantArchetype(matchedArchetype.name);
      renderOthersDistribution(updatedCounts, matchedArchetype.name, genderKey);

      // Inizializza la sezione Post-it & Bacheca per l'archetipo corrente
      currentUserArchetype = matchedArchetype.name;
      initPostitFeature(matchedArchetype.name);

      headerCounter.textContent = matchedArchetype.name;
      progressFill.style.width = "100%";

      quizSection.classList.add("hidden");
      resultSection.classList.remove("hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    /**
     * Gestione completa del Post-it editor, sticker trascinabili e bacheca condivisa.
     */
    const postitCanvas = document.getElementById("postit-canvas");
    const postitTextarea = document.getElementById("postit-textarea");
    const postitCharCount = document.getElementById("postit-char-count");
    const postitStickersLayer = document.getElementById("postit-stickers-layer");
    const stickerDragHint = document.getElementById("sticker-drag-hint");
    const stickerPalette = document.getElementById("sticker-palette");
    const clearStickersBtn = document.getElementById("clear-stickers-btn");
    const publishPostitBtn = document.getElementById("publish-postit-btn");
    const postitErrorMsg = document.getElementById("postit-error-msg");
    const boardLockOverlay = document.getElementById("board-lock-overlay");
    const boardStatusBadge = document.getElementById("board-status-badge");
    const postitBoardGrid = document.getElementById("postit-board-grid");

    function getStickerSvgById(id) {
      const found = LUNAR_STICKERS.find((s) => s.id === id);
      return found ? found.svg : "";
    }

    function loadCommunityPostits() {
      try {
        const saved = localStorage.getItem(POSTITS_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        }
      } catch (e) {}
      return [...DEFAULT_COMMUNITY_POSTITS];
    }

    function saveCommunityPostits(list) {
      try {
        localStorage.setItem(POSTITS_STORAGE_KEY, JSON.stringify(list));
      } catch (e) {}
    }

    function checkBoardUnlocked() {
      try {
        return localStorage.getItem(BOARD_UNLOCKED_KEY) === "true";
      } catch (e) {
        return false;
      }
    }

    function setBoardUnlockedState(unlocked) {
      isBoardUnlocked = unlocked;
      try {
        localStorage.setItem(BOARD_UNLOCKED_KEY, unlocked ? "true" : "false");
      } catch (e) {}

      if (unlocked) {
        boardLockOverlay.classList.add("hidden");
        boardStatusBadge.textContent = "Sbloccata · Tutte le note visibili";
        postitBoardGrid.classList.remove("blur-[3px]", "opacity-65");
      } else {
        boardLockOverlay.classList.remove("hidden");
        boardStatusBadge.textContent = "Bloccata · Scrivi la tua nota per leggere";
        postitBoardGrid.classList.add("blur-[3px]", "opacity-65");
      }
    }

    function renderStickerPalette() {
      stickerPalette.innerHTML = LUNAR_STICKERS.map((st) => `
        <button
          type="button"
          data-sticker-id="${st.id}"
          title="Aggiungi sticker: ${st.label}"
          class="flex flex-col items-center justify-center p-2 rounded-xl border border-hairline bg-silverStone hover:border-charcoal hover:bg-warmSand/40 transition-all"
        >
          ${st.svg}
          <span class="text-[10px] font-medium text-charcoal mt-1">${st.label}</span>
        </button>
      `).join("");
    }

    function renderDraftStickers() {
      postitStickersLayer.innerHTML = "";
      if (draftStickers.length > 0) {
        stickerDragHint.classList.remove("hidden");
        postitStickersLayer.classList.remove("pointer-events-none");
      } else {
        stickerDragHint.classList.add("hidden");
        postitStickersLayer.classList.add("pointer-events-none");
      }

      draftStickers.forEach((st) => {
        const el = document.createElement("div");
        el.className = "placed-sticker z-20";
        el.style.left = `${st.x}%`;
        el.style.top = `${st.y}%`;
        el.style.transform = "translate(-50%, -50%)";
        el.innerHTML = getStickerSvgById(st.stickerId);

        // Doppio clic o doppio tap per rimuovere lo sticker
        el.addEventListener("dblclick", () => {
          draftStickers = draftStickers.filter((item) => item.uid !== st.uid);
          renderDraftStickers();
        });

        // Trascinamento mouse e touch sul biglietto
        const startDrag = (clientX, clientY) => {
          const rect = postitCanvas.getBoundingClientRect();
          const onMove = (moveX, moveY) => {
            const relX = ((moveX - rect.left) / rect.width) * 100;
            const relY = ((moveY - rect.top) / rect.height) * 100;
            st.x = Math.max(8, Math.min(92, relX));
            st.y = Math.max(10, Math.min(90, relY));
            el.style.left = `${st.x}%`;
            el.style.top = `${st.y}%`;
          };

          const handleMouseMove = (ev) => onMove(ev.clientX, ev.clientY);
          const handleTouchMove = (ev) => {
            if (ev.touches[0]) onMove(ev.touches[0].clientX, ev.touches[0].clientY);
          };

          const stopDrag = () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseup", stopDrag);
            window.removeEventListener("touchmove", handleTouchMove);
            window.removeEventListener("touchend", stopDrag);
          };

          window.addEventListener("mousemove", handleMouseMove);
          window.addEventListener("mouseup", stopDrag);
          window.addEventListener("touchmove", handleTouchMove, { passive: true });
          window.addEventListener("touchend", stopDrag);
        };

        el.addEventListener("mousedown", (e) => {
          e.preventDefault();
          startDrag(e.clientX, e.clientY);
        });

        el.addEventListener("touchstart", (e) => {
          if (e.touches[0]) startDrag(e.touches[0].clientX, e.touches[0].clientY);
        }, { passive: true });

        postitStickersLayer.appendChild(el);
      });
    }

    function renderPostitBoard() {
      const notes = loadCommunityPostits();
      postitBoardGrid.innerHTML = notes.map((note) => {
        const stickersHtml = (note.stickers || []).map((st) => `
          <div
            class="absolute pointer-events-none"
            style="left: ${st.x}%; top: ${st.y}%; transform: translate(-50%, -50%);"
          >
            ${getStickerSvgById(st.stickerId)}
          </div>
        `).join("");

        return `
          <article class="postit-note ${note.paperClass || "postit-paper-ivory"} relative rounded-2xl border p-5 min-h-[175px] flex flex-col justify-between overflow-hidden">
            <div class="w-12 h-2.5 bg-warmSand/75 border border-sandDeep/40 rounded-xs mx-auto -mt-2 mb-2 opacity-80"></div>
            <p class="relative z-10 font-serif text-lg sm:text-xl text-charcoal leading-snug text-center my-auto px-2">
              “${escapeHtml(note.text)}”
            </p>
            <div class="relative z-10 flex items-center justify-between pt-3 mt-3 border-t border-hairline/70 text-[10px] font-semibold uppercase tracking-[0.16em] text-slateMuted">
              <span>${note.archetype}</span>
              <span>${note.isUser ? "La tua nota" : "Partecipante"}</span>
            </div>
            ${stickersHtml}
          </article>
        `;
      }).join("");
    }

    function initPostitFeature(archetypeName) {
      document.getElementById("postit-author-archetype").textContent = archetypeName;
      renderStickerPalette();
      renderDraftStickers();
      renderPostitBoard();
      setBoardUnlockedState(checkBoardUnlocked());
    }

    // Cambio colore carta post-it
    document.querySelectorAll(".paper-swatch").forEach((swatch) => {
      swatch.addEventListener("click", () => {
        document.querySelectorAll(".paper-swatch").forEach((s) => s.classList.remove("active"));
        swatch.classList.add("active");
        postitCanvas.classList.remove("postit-paper-ivory", "postit-paper-sand", "postit-paper-mist");
        selectedPaperClass = swatch.dataset.paper;
        postitCanvas.classList.add(selectedPaperClass);
      });
    });

    // Aggiunta sticker sul post-it
    stickerPalette.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-sticker-id]");
      if (!btn) return;
      if (draftStickers.length >= 4) return;

      const defaultPositions = [
        { x: 16, y: 18 },
        { x: 84, y: 18 },
        { x: 16, y: 78 },
        { x: 84, y: 78 }
      ];
      const pos = defaultPositions[draftStickers.length] || { x: 50, y: 20 };

      draftStickers.push({
        uid: Date.now() + Math.random(),
        stickerId: btn.dataset.stickerId,
        x: pos.x,
        y: pos.y
      });
      renderDraftStickers();
    });

    clearStickersBtn.addEventListener("click", () => {
      draftStickers = [];
      renderDraftStickers();
    });

    postitTextarea.addEventListener("input", () => {
      postitCharCount.textContent = `${postitTextarea.value.length} / 160`;
      if (postitTextarea.value.trim().length > 0) {
        postitErrorMsg.classList.add("hidden");
      }
    });

    publishPostitBtn.addEventListener("click", () => {
      const cleanText = postitTextarea.value.trim();
      if (!cleanText) {
        postitErrorMsg.classList.remove("hidden");
        postitTextarea.focus();
        return;
      }

      const notes = loadCommunityPostits();
      notes.unshift({
        id: "user-" + Date.now(),
        archetype: currentUserArchetype,
        paperClass: selectedPaperClass,
        text: cleanText,
        isUser: true,
        stickers: draftStickers.map((s) => ({ stickerId: s.stickerId, x: s.x, y: s.y }))
      });

      saveCommunityPostits(notes);
      postitTextarea.value = "";
      postitCharCount.textContent = "0 / 160";
      draftStickers = [];
      renderDraftStickers();
      renderPostitBoard();
      setBoardUnlockedState(true);
      postitErrorMsg.classList.add("hidden");
      const successMsg = document.getElementById("postit-success-msg");
      if (successMsg) {
        successMsg.classList.remove("hidden");
        successMsg.textContent = "Post-it pubblicato: la tua nota è stata aggiunta alla bacheca.";
      }

      postitBoardGrid.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    // Ripeti il test mantenendo la selezione del genere
    retakeTestBtn.addEventListener("click", () => {
      responses = new Array(STATEMENTS.length).fill(null);
      missingBanner.classList.add("hidden");

      renderStatements();
      updateCompletionUI();

      resultSection.classList.add("hidden");
      quizSection.classList.remove("hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Inizializzazione iniziale
    renderStatements();
    updateCompletionUI();
