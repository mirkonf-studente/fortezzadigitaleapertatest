"use strict";
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const STORAGE_KEY = 'bergamo_fda_state_v3';
  const LANG_KEY = 'bfda_lang_v2';

  const I18N = {
    it: {
      skip: 'Vai ai contenuti testuali',
      nav3d: '3D', navStops: '16 tappe', navMenu: 'Menu', close: 'Chiudi',
      ch0_eyebrow: 'La Repubblica di Venezia',
      ch0_title: 'La Serenissima.',
      ch0_sub: 'Dalla laguna alle Mura di Bergamo. Un impero tra terra e mare.',
      ch0_body: 'Per secoli, la Repubblica di Venezia costruì una rete di domini, porti, città fortificate e territori strategici, collegando il Mediterraneo orientale alla pianura padana.',
      ch0_hint: 'Scorri lentamente per iniziare il volo ↓',
      ch1_eyebrow: 'Geografia della Repubblica',
      ch1_title: 'Due domini. Un’unica potenza.',
      ch1_body: 'La Repubblica organizzò la propria presenza attraverso lo Stato da Mar, proiettato sulle rotte dell’Adriatico e del Mediterraneo, e lo Stato da Terra, vitale per città, commerci e difesa.',
      ch1_b1: 'Stato da Mar', ch1_b2: 'Esplora lo Stato da Terra',
      ch2_eyebrow: 'Avamposto Occidentale',
      ch2_title: 'A occidente, Bergamo.',
      ch2_body: 'Nel sistema territoriale veneziano, Bergamo rappresentava il nodo strategico più occidentale: la posizione sul colle e la cinta bastionata garantivano difesa e controllo dei confini di Terraferma.',
      ch2_b1: 'Arriva alle Mura di Bergamo',
      ch3_eyebrow: 'Città Alta · 1561–1588 · UNESCO',
      ch3_title: 'Bergamo. La fortezza occidentale.',
      ch3_body: 'Un sistema difensivo monumentale lungo circa 6 km con quattro porte storiche, oggi Patrimonio Mondiale UNESCO.',
      ch3_cta: 'Esplora le 16 tappe', ch3_3d: 'Ponte Levatoio 3D',
      ed1_eyebrow: 'Patrimonio Mondiale UNESCO · 2017–2027',
      ed1_title: 'Le Mura Veneziane di Bergamo.',
      ed1_p1: 'Costruite dalla Repubblica di Venezia tra il 1561 e il 1588, circondano Città Alta con quattro porte monumentali: Sant’Agostino, San Giacomo, Sant’Alessandro e San Lorenzo (poi Garibaldi).',
      ed1_p2: 'Dal 2017 fanno parte del sito UNESCO seriale transnazionale delle opere di difesa veneziane tra XVI e XVII secolo: Stato da Terra – Stato da Mar occidentale.',
      kpi1: 'Cantiere della fortezza', kpi2: 'Perimetro bastionato', kpi3: 'Porte monumentali', kpi4: 'Iscrizione UNESCO',
      exp1_eyebrow: 'Meccanica & 3D', exp1_title: 'Il ponte levatoio.',
      exp1_body: 'Simulazione interattiva 3D per Porta Sant’Agostino con cinematismo controllabile, hot-spot e supporto al caricamento di modelli CAD in formato GLB.',
      exp1_cta: 'Apri la demo 3D →',
      exp2_eyebrow: 'Guida Adattiva · Pagina Dedicata', exp2_title: 'Scopri le 16 tappe.',
      exp2_body: 'Scegli prima il tuo profilo di visita: creiamo il percorso giornaliero personalizzato con orari, link Google Maps, audio-guide, modalità Step-Free e info pratiche.',
      exp2_cta: 'Esplora le 16 tappe →',
      arch_eyebrow: 'Archivio Sferico', arch_title: 'Bergamo, Peschiera, Palmanova.',
      footer_desc: 'Guida culturale digitale · Mura Venete UNESCO (2017–2027). Sequenza aerea realizzata con Google Earth Studio; immagini © Google e rispettivi fornitori.',
      footer_it: 'Guida UNESCO & Info pratiche', footer_ponte: 'Demo 3D Ponte',
      footer_priv: 'Privacy: nessun cookie pubblicitario o tracciamento di terze parti.',
      backTop: 'Torna in cima ↑',
      audioBtn: 'Audio guida', audioTitle: 'Audio guida · Bergamo Fortezza',
      audioPlay: '▶ Ascolta', audioStop: '■ Stop',
      transcript: 'Le Mura Venete di Bergamo, edificate tra il 1561 e il 1588 dalla Repubblica di Venezia, proteggono Città Alta lungo un perimetro di circa sei chilometri con quattro porte storiche. Dal 2017 sono Patrimonio Mondiale UNESCO insieme a Peschiera del Garda e Palmanova.',
      menuChapters: 'Capitoli del volo', menuExplore: 'Esperienza & Guide', menuGates: 'Porte di Bergamo (Google Maps)',
      menuProfile: 'Esplora le 16 tappe (scegli profilo)', menuFullGuide: 'Guida UNESCO & Info pratiche',
      menuBridge: 'Demo 3D Ponte Levatoio', menuTour: 'Riproduci sorvolo automatico',
      menu360: 'Visore 360° (Archivio sferico)', menuAudio: 'Audio guida & trascrizione',
      wizEyebrow: 'Itinerario Personalizzato · 16 Tappe', wizTitle: 'Qual è il tuo profilo di visita?',
      wizDesc: 'Seleziona profilo e punto di partenza: generiamo subito il tuo percorso adattivo completo di orari, Google Maps, audio-guide, 360° e info pratiche.',
      profAdultT: 'Storia & Architettura', profAdultD: 'Passo regolare, anello completo delle 16 tappe, porte, cannoniere e Atlante UNESCO.',
      profYoungT: 'Esploratore Dinamico', profYoungD: 'Ritmo vivace, giornata intera tra Città Bassa, funicolare, mura e panorami.',
      profFamT: 'Famiglia & Soste', profFamD: 'Ritmo disteso, modalità Step-Free consigliata, soste panoramiche e uscite rapide.',
      profSenT: 'Passo Calmo & Accessibile', profSenD: 'Percorso senza barriere (Step-Free), pause confortevoli e schede 360° per i tratti ripidi.',
      wizOrigin: 'Punto di partenza', origSt: 'Stazione FS', origPn: 'Porta Nuova', origFa: 'Parcheggio Fara (Auto)', origGps: 'Posizione attuale (GPS)',
      wizAcc: 'Accessibilità', accStd: 'Standard', accSf: 'Step-Free (senza barriere)',
      wizScope: 'Estensione', scFull: 'Giornata intera', scAlta: 'Solo Città Alta',
      wizTime: 'Orario inizio', wizGo: 'Genera il mio itinerario →',
      open360Btn: 'Apri visore 360°',
      mapsBtn: 'Indicazioni Maps ↗',
      loadingFlight: 'Preparazione del volo aereo…'
    },
    en: {
      skip: 'Skip to editorial content',
      nav3d: '3D', navStops: '16 stops', navMenu: 'Menu', close: 'Close',
      ch0_eyebrow: 'The Republic of Venice',
      ch0_title: 'La Serenissima.',
      ch0_sub: 'From the lagoon to the Venetian Walls of Bergamo. An empire of land and sea.',
      ch0_body: 'For centuries, the Republic of Venice built a network of ports, fortified cities, and strategic territories connecting the Eastern Mediterranean to the Po Valley.',
      ch0_hint: 'Scroll gently to begin the flight ↓',
      ch1_eyebrow: 'Geography of the Republic',
      ch1_title: 'Two domains. One power.',
      ch1_body: 'The Republic structured its presence through the maritime Stato da Mar across the Adriatic and Mediterranean, and the inland Stato da Terra safeguarding trade and borders.',
      ch1_b1: 'Stato da Mar', ch1_b2: 'Explore Stato da Terra',
      ch2_eyebrow: 'Western Outpost',
      ch2_title: 'To the west, Bergamo.',
      ch2_body: 'Within Venice’s mainland system, Bergamo stood as the westernmost fortified stronghold, commanding hilltop terrain and mainland borders.',
      ch2_b1: 'Arrive at Bergamo Walls',
      ch3_eyebrow: 'Upper Town · 1561–1588 · UNESCO',
      ch3_title: 'Bergamo. The western fortress.',
      ch3_body: 'A monumental 6 km defensive circuit with four historic gates, inscribed on the UNESCO World Heritage List.',
      ch3_cta: 'Explore the 16 stops', ch3_3d: '3D Drawbridge',
      ed1_eyebrow: 'UNESCO World Heritage · 2017–2027',
      ed1_title: 'The Venetian Walls of Bergamo.',
      ed1_p1: 'Built by the Republic of Venice between 1561 and 1588, the walls encircle Upper Town (Città Alta) with four monumental gates: Sant’Agostino, San Giacomo, Sant’Alessandro, and San Lorenzo.',
      ed1_p2: 'Since 2017 they belong to the transnational UNESCO site of Venetian Works of Defence between the 16th and 17th centuries.',
      kpi1: 'Construction period', kpi2: 'Bastioned perimeter', kpi3: 'Monumental gates', kpi4: 'UNESCO inscription',
      exp1_eyebrow: 'Mechanics & 3D', exp1_title: 'The drawbridge.',
      exp1_body: 'Interactive 3D simulation for Porta Sant’Agostino with live elevation controls, hotspots, and custom GLB CAD model support.',
      exp1_cta: 'Open 3D demo →',
      exp2_eyebrow: 'Adaptive Guide · Dedicated Page', exp2_title: 'Discover the 16 stops.',
      exp2_body: 'Select your visitor profile first to build a tailored full-day itinerary with schedules, Google Maps links, audio guides, Step-Free mode, and visitor info.',
      exp2_cta: 'Explore the 16 stops →',
      arch_eyebrow: 'Spherical Archive', arch_title: 'Bergamo, Peschiera, Palmanova.',
      footer_desc: 'Digital cultural guide · Venetian Walls UNESCO (2017–2027). Aerial sequence powered by Google Earth Studio; imagery © Google and data providers.',
      footer_it: 'UNESCO Guide & Practical Info', footer_ponte: '3D Drawbridge Demo',
      footer_priv: 'Privacy: zero advertising cookies or third-party tracking.',
      backTop: 'Back to top ↑',
      audioBtn: 'Audio guide', audioTitle: 'Audio guide · Bergamo Fortress',
      audioPlay: '▶ Listen', audioStop: '■ Stop',
      transcript: 'Built between 1561 and 1588 by the Republic of Venice, the Venetian Walls of Bergamo embrace Upper Town for nearly six kilometers with four monumental gates. Since 2017 they are a UNESCO World Heritage Site alongside Peschiera del Garda and Palmanova.',
      menuChapters: 'Flight Chapters', menuExplore: 'Experience & Guides', menuGates: 'Bergamo Gates (Google Maps)',
      menuProfile: 'Explore the 16 stops (choose profile)', menuFullGuide: 'UNESCO Guide & Practical Info',
      menuBridge: '3D Drawbridge Demo', menuTour: 'Play automatic flyover',
      menu360: '360° Spherical Viewer', menuAudio: 'Audio guide & transcript',
      wizEyebrow: 'Personalized Itinerary · 16 Stops', wizTitle: 'What is your visitor profile?',
      wizDesc: 'Choose your pace and starting point to instantly generate your adaptive itinerary with live timings, Google Maps, audio guides, 360° views, and practical info.',
      profAdultT: 'History & Architecture', profAdultD: 'Balanced pace, full 16-stop circuit, gates, gun emplacements, and UNESCO Atlas.',
      profYoungT: 'Dynamic Explorer', profYoungD: 'Brisk pace, full day across Lower Town, funicular, bastions, and viewpoints.',
      profFamT: 'Family & Scenic Stops', profFamD: 'Relaxed rhythm, Step-Free option ready, scenic breaks, and quick exit points.',
      profSenT: 'Calm & Accessible', profSenD: 'Barrier-free (Step-Free) route with generous breaks and 360° cards for steep sections.',
      wizOrigin: 'Starting point', origSt: 'Railway Station', origPn: 'Porta Nuova', origFa: 'Fara Parking (Car)', origGps: 'Current position (GPS)',
      wizAcc: 'Accessibility', accStd: 'Standard', accSf: 'Step-Free (accessible)',
      wizScope: 'Coverage', scFull: 'Full day', scAlta: 'Upper Town only',
      wizTime: 'Start time', wizGo: 'Generate my itinerary →',
      open360Btn: 'Open 360° viewer',
      mapsBtn: 'Maps directions ↗',
      loadingFlight: 'Preparing aerial sequence…'
    }
  };

  const CITIES = {
    'Bergamo': { d_it: 'L’avamposto occidentale · Mura 1561–1588', d_en: 'Western outpost · Walls 1561–1588' },
    'Peschiera del Garda': { d_it: 'La fortezza sull’acqua tra Garda e Mincio', d_en: 'Water fortress between Lake Garda and Mincio' },
    'Palmanova': { d_it: 'La città-fortezza stellata fondata nel 1593', d_en: 'Star-shaped fortress city founded in 1593' }
  };

  const GATES = [
    { name: 'Porta Sant’Agostino', short: 'Sant’Agostino', coords: '45.70417,9.672072', it: 'Accesso orientale monumentale; ospita il Museo delle Mura e il ponte levatoio dimostrativo.', en: 'Monumental eastern entrance, home to the Walls Museum and the drawbridge simulation.' },
    { name: 'Porta San Giacomo', short: 'San Giacomo', coords: '45.701208,9.662958', it: 'Affaccio meridionale in marmo rosa di Zandobbio, celebre per il panorama su Bergamo Bassa.', en: 'Southern gate in pink Zandobbio marble overlooking Lower Town.' },
    { name: 'Porta San Lorenzo', short: 'San Lorenzo', coords: '45.706622,9.662822', it: 'Lato nord della cinta, nota anche come Porta Garibaldi, verso la Valle Brembana.', en: 'Northern gate, also known as Porta Garibaldi, facing the Brembana Valley.' },
    { name: 'Porta Sant’Alessandro', short: 'Sant’Alessandro', coords: '45.706489,9.657842', it: 'Ingresso occidentale verso il colle di San Vigilio e i bastioni di ponente.', en: 'Western entrance towards San Vigilio hill and the western bastions.' }
  ];

  let lang = localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'it';
  const vid = $('#volo');
  const story = $('#story');
  const ed = $('#ed');
  const noteEl = $('#note');
  const scrollBar = $('#scrollBar');

  const setNote = (t) => { if (noteEl) noteEl.textContent = t || ''; };

  // ====== 1. INSTANT DUAL-STAGE VIDEO + RESPONSIVE APPLE-GRADE SCRUBBING ======
  // Normalized keyframes [scrollProgress 0..1, videoProgress 0..1]
  const KT = [
    [0.00, 0.000],
    [0.16, 0.150],
    [0.32, 0.375],
    [0.46, 0.475],
    [0.60, 0.580],
    [0.74, 0.710],
    [0.92, 0.992],
    [1.00, 1.000]
  ];

  let videoDuration = 20.0;
  const timeAt = (p) => {
    const maxT = Math.max(0.1, videoDuration - 0.05);
    if (p <= 0) return 0;
    if (p >= 1) return maxT;
    let i = 0;
    while (i < KT.length - 2 && p > KT[i + 1][0]) i++;
    const [a, x] = KT[i], [b, y] = KT[i + 1];
    const ratio = Math.max(0, Math.min(1, (p - a) / (b - a)));
    return (x + (y - x) * ratio) * maxT;
  };

  let videoReady = false, blobSwapped = false, tourActive = false, tourPaused = false;
  let P = 0, T = 0, lastNow = performance.now(), storyH = 1, edTop = 1;
  let lastSeekIssuedAt = 0;

  function applyVideoTime(nextT, allowFastSeek = false) {
    if (!videoReady || tourActive || vid.readyState < 1) return;
    const clamped = Math.max(0, Math.min(Math.max(0.1, videoDuration - 0.05), nextT));
    const delta = Math.abs(vid.currentTime - clamped);
    if (delta < 0.022) return;

    const now = performance.now();
    // Avoid choking decoder while a seek is actively in progress unless it stalled > 260ms
    if (vid.seeking && (now - lastSeekIssuedAt) < 260) return;

    lastSeekIssuedAt = now;
    if (allowFastSeek && delta > 2.4 && typeof vid.fastSeek === 'function') {
      try {
        vid.fastSeek(clamped);
        return;
      } catch (e) {}
    }
    try {
      vid.currentTime = clamped;
    } catch (e) {}
  }

  // As soon as a seek completes, immediately catch up to the latest T (never stuck on globe!)
  vid.addEventListener('seeked', () => {
    if (tourActive || !videoReady) return;
    if (Math.abs(vid.currentTime - T) >= 0.028) {
      applyVideoTime(T, false);
    }
  });

  function initVideo() {
    setNote(I18N[lang].loadingFlight);
    vid.src = 'volo.mp4';
    vid.preload = 'auto';
    vid.muted = true;
    vid.playsInline = true;

    const onReady = () => {
      if (isFinite(vid.duration) && vid.duration > 0.5) videoDuration = vid.duration;
      videoReady = true;
      setNote('');
      vid.pause();
      T = timeAt(P);
      applyVideoTime(T, false);
    };
    vid.addEventListener('loadedmetadata', () => {
      if (isFinite(vid.duration) && vid.duration > 0.5) videoDuration = vid.duration;
    });
    vid.addEventListener('loadeddata', onReady, { once: true });
    vid.addEventListener('canplay', onReady, { once: true });
    vid.addEventListener('error', () => setNote('Video volo.mp4 non trovato nella root del sito.'));
    vid.load();

    // Stage 2: silently cache full MP4 into RAM Blob so every seek is instant (0 network lag)
    fetch('volo.mp4', { cache: 'force-cache' })
      .then(r => (r.ok ? r.blob() : null))
      .then(blob => {
        if (!blob || blobSwapped || tourActive) return;
        const blobUrl = URL.createObjectURL(blob);
        const resumeT = T;
        blobSwapped = true;
        vid.addEventListener('loadeddata', () => {
          if (isFinite(vid.duration) && vid.duration > 0.5) videoDuration = vid.duration;
          videoReady = true;
          setNote('');
          vid.pause();
          T = timeAt(P);
          applyVideoTime(T || resumeT, false);
        }, { once: true });
        vid.src = blobUrl;
        vid.load();
      })
      .catch(() => {});
  }

  // Unlock Safari iOS video frame decoding on first touch
  window.addEventListener('touchstart', () => {
    if (!tourActive && vid.paused) vid.play().then(() => vid.pause()).catch(() => {});
  }, { once: true, passive: true });

  // Native smooth programmatic scroll (no wheel hijacking -> full OS sensitivity & inertia)
  function smoothScrollTo(y) {
    window.scrollTo({ top: y, behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  function goChapter(idx) {
    const stops = [0.0, 0.32, 0.62, 0.94];
    smoothScrollTo(stops[idx] * storyH);
  }

  // ====== 2. BOTTOM LIQUID GLASS DOCK + SLIDING PILL ======
  const chapters = $$('#story .ch');
  const dockEl = $('#lgDock');
  const pillEl = $('#lgPill');
  const drawerChEl = $('#drawerChapters');

  const DOCK_NODES = [
    { type: 'chap', idx: 0, it: 'Serenissima', en: 'Serenissima' },
    { type: 'chap', idx: 1, it: 'Due domini', en: 'Two domains' },
    { type: 'chap', idx: 2, it: 'Stato da Terra', en: 'Mainland' },
    { type: 'chap', idx: 3, it: 'Bergamo', en: 'Bergamo' },
    { type: 'el', sel: '#mura', it: 'Le Mura', en: 'The Walls' },
    { type: 'el', sel: '#archivio', it: '360°', en: '360°' }
  ];

  let dockButtons = [];
  let activeDockIndex = 0;

  function buildDockAndDrawer() {
    dockEl.querySelectorAll('button').forEach(b => b.remove());
    drawerChEl.innerHTML = '';
    dockButtons = DOCK_NODES.map((node) => {
      const label = node[lang];
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.addEventListener('click', () => {
        closeCard();
        if (node.type === 'chap') goChapter(node.idx);
        else {
          const t = $(node.sel);
          if (t) smoothScrollTo(t.getBoundingClientRect().top + window.scrollY - 76);
        }
      });
      dockEl.appendChild(b);

      const db = document.createElement('button');
      db.type = 'button';
      db.className = 'lg-drawer-item';
      db.innerHTML = `<span>${label}</span><span>→</span>`;
      db.addEventListener('click', () => {
        closeDrawer();
        b.click();
      });
      drawerChEl.appendChild(db);
      return b;
    });
    requestAnimationFrame(() => setActiveDock(activeDockIndex, true));
  }

  function setActiveDock(idx, force = false) {
    if (!dockButtons[idx]) return;
    if (!force && idx === activeDockIndex) return;
    activeDockIndex = idx;
    const btn = dockButtons[idx];
    dockButtons.forEach((b, i) => b.setAttribute('aria-current', i === idx ? 'true' : 'false'));
    pillEl.style.width = `${btn.offsetWidth}px`;
    pillEl.style.transform = `translateX(${btn.offsetLeft - 5}px)`;
    btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  function measure() {
    edTop = ed.offsetTop;
    storyH = Math.max(1, story.offsetHeight - window.innerHeight);
  }

  let scrollQueued = false;
  function updateOnScroll() {
    const sy = window.scrollY;
    const maxDoc = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (scrollBar) scrollBar.style.width = `${Math.min(100, (sy / maxDoc) * 100)}%`;

    if (tourActive) return;
    const distToEd = edTop - sy;
    const inEd = distToEd < window.innerHeight * 0.65;
    document.body.classList.toggle('in-ed', inEd);

    P = inEd ? 1 : Math.max(0, Math.min(1, sy / storyH));

    // Immediate reaction when scrolling quickly or entering editorial section
    const targetNow = timeAt(P);
    if (inEd || Math.abs(targetNow - T) > 2.8) {
      T = targetNow;
      applyVideoTime(T, true);
    }

    const chapIdx = P < 0.22 ? 0 : P < 0.48 ? 1 : P < 0.74 ? 2 : 3;
    chapters.forEach((c, i) => c.classList.toggle('on', !inEd && i === chapIdx));

    if (!inEd) {
      setActiveDock(chapIdx);
    } else {
      const archRect = $('#archivio').getBoundingClientRect();
      setActiveDock(archRect.top < window.innerHeight * 0.55 ? 5 : 4);
    }
  }

  function onScroll() {
    if (!scrollQueued) {
      scrollQueued = true;
      requestAnimationFrame(() => { scrollQueued = false; updateOnScroll(); });
    }
  }

  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - lastNow) / 1000);
    lastNow = now;
    if (!videoReady || tourActive || document.hidden || vid.readyState < 1) return;

    const targetT = timeAt(P);
    const diff = targetT - T;
    const absDiff = Math.abs(diff);

    if (absDiff > 0.004) {
      if (reducedMotion || absDiff > 3.2) {
        // Instant snap on big rapid flings (never lags behind on the globe)
        T = targetT;
      } else {
        // Velocity-adaptive micro-smoothing: crisp and silky without delay
        const rate = absDiff > 1.2 ? 28 : 16;
        T += diff * (1 - Math.exp(-dt * rate));
      }
    }

    applyVideoTime(T, absDiff > 2.4);
  }

  // ====== 3. GATES & ARCHIVE CARDS ======
  function renderGatesAndArchive() {
    $('#gates').innerHTML = GATES.map((g, i) =>
      `<button type="button" class="lg-bubble" style="min-height:34px;padding:6px 12px;font-size:12px;" data-gate="${i}">${g.short}</button>`
    ).join('');
    $$('[data-gate]').forEach(btn => {
      btn.addEventListener('click', () => {
        const g = GATES[+btn.dataset.gate];
        const a = $('#card');
        a.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">
            <strong style="font-family:var(--font-serif);font-size:20px;">${g.name}</strong>
            <button type="button" class="lg-bubble" style="min-height:32px;padding:4px 10px;" id="btnCardClose">✕</button>
          </div>
          <p style="font-size:14px;color:var(--ink-muted);margin-bottom:14px;">${g[lang]}</p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <a class="lg-bubble is-accent" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(g.coords)}&travelmode=walking">${I18N[lang].mapsBtn}</a>
            <button type="button" class="lg-bubble" id="btnCard360">360°</button>
          </div>
        `;
        a.hidden = false;
        $('#btnCardClose').onclick = closeCard;
        $('#btnCard360').onclick = () => { closeCard(); open360('Bergamo'); };
      });
    });

    $('#arch').innerHTML = Object.entries(CITIES).map(([city, meta]) => `
      <article class="arch-card">
        <div class="arch-visual">
          <span>UNESCO · 360°</span>
          <span>Insta360 X3</span>
        </div>
        <h3>${city}</h3>
        <p>${lang === 'en' ? meta.d_en : meta.d_it}</p>
        <div><button type="button" class="lg-bubble is-accent" data-city360="${city}">${I18N[lang].open360Btn}</button></div>
      </article>
    `).join('');
    $$('[data-city360]').forEach(b => b.addEventListener('click', () => open360(b.dataset.city360)));
  }

  function closeCard() { $('#card').hidden = true; }

  // ====== 4. DRAWER, AUDIO GUIDE & AUTO TOUR ======
  const drawer = $('#lgDrawer');
  const backdrop = $('#lgBackdrop');
  function openDrawer() {
    drawer.hidden = false; backdrop.hidden = false;
    $('#btnOpenMenu').setAttribute('aria-expanded', 'true');
  }
  function closeDrawer() {
    drawer.hidden = true; backdrop.hidden = true;
    $('#btnOpenMenu').setAttribute('aria-expanded', 'false');
  }

  $('#btnOpenMenu').onclick = openDrawer;
  $('#btnCloseMenu').onclick = closeDrawer;
  backdrop.onclick = closeDrawer;
  $('#btnLogoTop').onclick = () => smoothScrollTo(0);
  $('#btnBackTop').onclick = () => smoothScrollTo(0);
  $('#btnToMar').onclick = () => goChapter(1);
  $('#btnToTerra').onclick = () => goChapter(2);
  $('#btnToBergamo').onclick = () => goChapter(3);
  $('#btnTop360').onclick = () => open360('Bergamo');
  $('#btnMenu360').onclick = () => { closeDrawer(); open360('Bergamo'); };

  // Audio Guide
  const audioSheet = $('#lgAudioSheet');
  const btnAudioToggle = $('#btnAudioToggle');
  btnAudioToggle.onclick = () => {
    const open = audioSheet.hidden;
    audioSheet.hidden = !open;
    btnAudioToggle.setAttribute('aria-expanded', String(open));
  };
  $('#btnAudioClose').onclick = () => {
    audioSheet.hidden = true;
    btnAudioToggle.setAttribute('aria-expanded', 'false');
  };
  $('#btnMenuAudio').onclick = () => {
    closeDrawer();
    audioSheet.hidden = false;
    btnAudioToggle.setAttribute('aria-expanded', 'true');
  };
  $('#btnAudioPlay').onclick = () => {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(I18N[lang].transcript);
    u.lang = lang === 'en' ? 'en-US' : 'it-IT';
    speechSynthesis.speak(u);
  };
  $('#btnAudioStop').onclick = () => { if ('speechSynthesis' in window) speechSynthesis.cancel(); };

  // Automatic Flight Tour
  function stopTour() {
    tourActive = false;
    vid.onended = null;
    vid.pause();
    T = vid.currentTime;
    $('#tour').hidden = true;
    story.classList.remove('touring');
    updateOnScroll();
  }
  $('#btnMenuTour').onclick = () => {
    closeDrawer();
    if (!videoReady) return setNote(I18N[lang].loadingFlight);
    closeCard();
    smoothScrollTo(0);
    tourActive = true; tourPaused = false;
    story.classList.add('touring');
    $('#tour').hidden = false;
    $('#tP').textContent = lang === 'en' ? 'Pause' : 'Pausa';
    vid.currentTime = 0;
    vid.play().catch(stopTour);
    vid.onended = stopTour;
  };
  $('#tP').onclick = () => {
    tourPaused = !tourPaused;
    $('#tP').textContent = tourPaused ? (lang === 'en' ? 'Resume' : 'Riprendi') : (lang === 'en' ? 'Pause' : 'Pausa');
    tourPaused ? vid.pause() : vid.play();
  };
  $('#tStop').onclick = stopTour;

  // ====== 5. PROFILE-FIRST WIZARD ("ESPLORA LE 16 TAPPE") ======
  const wizDlg = $('#profileDialog');
  const wizState = { pace: 'adult', origin: 'station', acc: 'standard', scope: 'full', startTime: '09:30' };

  function syncWizardUI() {
    $$('[data-wiz-profile]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.wizProfile === wizState.pace)));
    $$('[data-wiz-origin]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.wizOrigin === wizState.origin)));
    $$('[data-wiz-acc]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.wizAcc === wizState.acc)));
    $$('[data-wiz-scope]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.wizScope === wizState.scope)));
    $('#wizStartTime').value = wizState.startTime;

    const accLbl = wizState.acc === 'stepfree' ? 'Step-Free' : 'Standard';
    const scLbl = wizState.scope === 'alta' ? (lang === 'en' ? 'Upper Town' : 'Solo Città Alta') : (lang === 'en' ? 'Full Day' : 'Giornata intera');
    $('#wizSummary').textContent = `${scLbl} · ${accLbl} · ${wizState.startTime}`;
  }

  function openWizard() {
    closeDrawer();
    syncWizardUI();
    wizDlg.showModal();
  }

  $$('[data-open-profile]').forEach(el => el.addEventListener('click', (e) => {
    e.preventDefault();
    openWizard();
  }));
  $('#btnCloseWizard').onclick = () => wizDlg.close();

  $$('[data-wiz-profile]').forEach(b => b.addEventListener('click', () => {
    wizState.pace = b.dataset.wizProfile;
    // Smart defaults matching the adaptive guide
    if (wizState.pace === 'family' || wizState.pace === 'senior') wizState.acc = 'stepfree';
    else wizState.acc = 'standard';
    syncWizardUI();
  }));
  $$('[data-wiz-origin]').forEach(b => b.addEventListener('click', () => { wizState.origin = b.dataset.wizOrigin; syncWizardUI(); }));
  $$('[data-wiz-acc]').forEach(b => b.addEventListener('click', () => { wizState.acc = b.dataset.wizAcc; syncWizardUI(); }));
  $$('[data-wiz-scope]').forEach(b => b.addEventListener('click', () => { wizState.scope = b.dataset.wizScope; syncWizardUI(); }));
  $('#wizStartTime').addEventListener('change', (e) => { wizState.startTime = e.target.value || '09:30'; syncWizardUI(); });

  $('#btnLaunchItinerary').onclick = () => {
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        ...existing,
        lang,
        origin: wizState.origin,
        pace: wizState.pace,
        acc: wizState.acc,
        scope: wizState.scope,
        startTime: wizState.startTime
      }));
    } catch (err) {}
    const params = new URLSearchParams({
      lang,
      origin: wizState.origin,
      pace: wizState.pace,
      acc: wizState.acc,
      scope: wizState.scope,
      start: wizState.startTime,
      profile: 'ready'
    });
    window.location.href = `itinerario.html?${params.toString()}`;
  };

  // ====== 6. WEBGL 360° SPHERICAL VIEWER ======
  const PANOS = { 'Bergamo': [], 'Peschiera del Garda': [], 'Palmanova': [] };
  const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js';
  let threePromise = null, ren = null, cam = null, scene = null, mat = null;
  let lon = 0, lat = 0, autoRot = false, panoRaf = 0, vw = 0, vh = 0;

  function loadThree() {
    if (window.THREE) return Promise.resolve();
    return threePromise || (threePromise = new Promise((ok, ko) => {
      const s = document.createElement('script');
      s.src = THREE_URL; s.onload = ok; s.onerror = () => { threePromise = null; ko(); };
      document.head.appendChild(s);
    }));
  }

  function demoPanoCanvas(city) {
    const c = document.createElement('canvas'); c.width = 2048; c.height = 1024;
    const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 0, 1024);
    g.addColorStop(0, '#0c0c10'); g.addColorStop(0.5, '#191922'); g.addColorStop(1, '#09090b');
    x.fillStyle = g; x.fillRect(0, 0, 2048, 1024);
    x.strokeStyle = 'rgba(255,255,255,0.08)';
    for (let i = 0; i < 2048; i += 128) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 1024); x.stroke(); }
    x.fillStyle = '#9E1B1B'; x.fillRect(0, 510, 2048, 4);
    x.fillStyle = '#F5F4F0'; x.font = '500 44px Georgia, serif'; x.textAlign = 'center';
    ['W', 'N', 'E', 'S'].forEach((l, i) => x.fillText(l, i * 512 + 256, 465));
    x.font = '400 28px Inter, sans-serif'; x.fillStyle = 'rgba(245,244,240,0.7)';
    x.fillText(`${city} · 360° Demo`, 1024, 580);
    return c;
  }

  function setTex(img) {
    const t = new THREE.Texture(img);
    t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
    if (mat.map) mat.map.dispose();
    mat.map = t; mat.needsUpdate = true;
  }

  function showPano() {
    const city = $('#sc').value;
    const p = PANOS[city][$('#sp').value];
    if (!p) {
      setTex(demoPanoCanvas(city));
      $('#pm').textContent = lang === 'en' ? 'Demo 360° stage. Upload an equirectangular 2:1 photo to inspect it live.' : 'Ambiente sferico dimostrativo. Carica una foto equirettangolare 2:1 per esplorarla in diretta.';
      return;
    }
    const img = new Image();
    img.onload = () => { setTex(img); $('#pm').textContent = p.descrizione || p.nome; };
    img.src = p.src;
  }

  function fillPanos() {
    const list = PANOS[$('#sc').value];
    $('#sp').innerHTML = list.map((p, i) => `<option value="${i}">${p.nome}</option>`).join('') || `<option>${lang === 'en' ? 'Demo view' : 'Vista dimostrativa'}</option>`;
    showPano();
  }

  function open360(city) {
    const d = $('#d360');
    $('#sc').value = city;
    d.showModal();
    $('#pm').textContent = lang === 'en' ? 'Loading 360° engine…' : 'Caricamento visore 360°…';
    loadThree().then(() => {
      if (!d.open) return;
      if (!ren) {
        ren = new THREE.WebGLRenderer({ antialias: true });
        ren.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
        scene = new THREE.Scene();
        cam = new THREE.PerspectiveCamera(75, 1, 0.1, 100);
        const geo = new THREE.SphereGeometry(10, 60, 40); geo.scale(-1, 1, 1);
        mat = new THREE.MeshBasicMaterial();
        scene.add(new THREE.Mesh(geo, mat));
        const el = ren.domElement;
        $('#pano').appendChild(el);
        let px = 0, py = 0;
        el.onpointerdown = (v) => { px = v.clientX; py = v.clientY; el.setPointerCapture(v.pointerId); };
        el.onpointermove = (v) => {
          if (!el.hasPointerCapture(v.pointerId)) return;
          lon -= (v.clientX - px) * 0.15;
          lat = Math.max(-85, Math.min(85, lat + (v.clientY - py) * 0.15));
          px = v.clientX; py = v.clientY;
        };
        el.addEventListener('wheel', (v) => {
          v.preventDefault();
          cam.fov = Math.max(35, Math.min(95, cam.fov + v.deltaY * 0.04));
          cam.updateProjectionMatrix();
        }, { passive: false });
      }
      fillPanos();
      cancelAnimationFrame(panoRaf); vw = vh = 0;
      const loop = () => {
        if (!d.open) return;
        const w = $('#pano').clientWidth, h = $('#pano').clientHeight;
        if (w !== vw || h !== vh) { vw = w; vh = h; ren.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); }
        if (autoRot) lon += 0.08;
        const phi = THREE.MathUtils.degToRad(90 - lat), theta = THREE.MathUtils.degToRad(lon);
        cam.lookAt(Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta));
        ren.render(scene, cam);
        panoRaf = requestAnimationFrame(loop);
      };
      loop();
    }).catch(() => { $('#pm').textContent = 'WebGL 360° non disponibile offline.'; });
  }

  $('#btnClose360').onclick = () => $('#d360').close();
  $('#d360').addEventListener('close', () => {
    cancelAnimationFrame(panoRaf);
    if (ren) {
      scene.traverse(o => o.geometry && o.geometry.dispose());
      if (mat.map) mat.map.dispose();
      mat.dispose(); ren.dispose(); ren.forceContextLoss(); ren.domElement.remove(); ren = null;
    }
  });
  $('#sc').onchange = fillPanos;
  $('#sp').onchange = showPano;
  $('#rot').onclick = () => { autoRot = !autoRot; };
  $('#btnReset360').onclick = () => { lon = lat = 0; if (cam) { cam.fov = 75; cam.updateProjectionMatrix(); } };
  $('#up').onchange = (e) => {
    const f = e.target.files[0]; e.target.value = '';
    if (!f || !ren) return;
    const url = URL.createObjectURL(f), img = new Image();
    img.onload = () => {
      const list = PANOS[$('#sc').value];
      list.push({ nome: f.name.replace(/[<>&]/g, ''), src: url });
      fillPanos(); $('#sp').value = list.length - 1; showPano();
    };
    img.src = url;
  };

  // ====== 7. BILINGUAL ENGINE (IT / EN) ======
  function applyLang(next) {
    lang = next === 'en' ? 'en' : 'it';
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang;
    $$('.lg-lang-bubble button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    $$('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (I18N[lang][key]) el.textContent = I18N[lang][key];
    });
    $('#audioTranscript').textContent = I18N[lang].transcript;
    buildDockAndDrawer();
    renderGatesAndArchive();
    syncWizardUI();
  }
  $$('.lg-lang-bubble button').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));

  // Global keyboard Escape support
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!drawer.hidden) closeDrawer();
      if (!$('#card').hidden) closeCard();
      if (!audioSheet.hidden) audioSheet.hidden = true;
    }
  });

  // Init
  measure();
  window.addEventListener('load', () => { measure(); updateOnScroll(); setActiveDock(activeDockIndex, true); });
  window.addEventListener('resize', () => { measure(); updateOnScroll(); setActiveDock(activeDockIndex, true); });
  window.addEventListener('scroll', onScroll, { passive: true });
  applyLang(lang);
  initVideo();
  updateOnScroll();
  requestAnimationFrame(tick);
})();
