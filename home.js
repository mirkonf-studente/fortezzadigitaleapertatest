"use strict";
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const I18N = {
  it: {
    skip: "Vai ai contenuti testuali",
    ch0_eyebrow: "La Repubblica di Venezia",
    ch0_title: "La Serenissima.",
    ch0_sub: "Dalla laguna alle Mura di Bergamo. Un impero tra terra e mare.",
    ch0_body: "Per secoli, la Repubblica di Venezia costruì una rete di domini, porti, città fortificate e territori strategici, collegando il Mediterraneo orientale alla pianura padana.",
    ch0_hint: "Scorri per iniziare il volo ↓",
    ch1_eyebrow: "Geografia della Repubblica",
    ch1_title: "Due domini. Un’unica potenza.",
    ch1_body: "La Repubblica organizzò la propria presenza tra il dominio marittimo, proiettato sulle rotte dell’Adriatico e del Mediterraneo, e il dominio terrestre, vitale per città, commerci e difesa.",
    ch1_b1: "Stato da Mar",
    ch1_b2: "Esplora lo Stato da Terra",
    ch2_eyebrow: "Lo Stato da Terra",
    ch2_title: "A occidente, Bergamo.",
    ch2_body: "Nel sistema difensivo veneziano, Bergamo rappresentava l’avamposto strategico occidentale: la posizione sul colle e le fortificazioni garantivano il controllo dei confini di Terraferma.",
    ch2_b1: "Arriva a Bergamo",
    ch3_eyebrow: "Città Alta · 1561–1588",
    ch3_title: "Bergamo. La fortezza occidentale.",
    ch3_body: "Un sistema difensivo monumentale lungo circa 6 km con quattro porte storiche, oggi Patrimonio Mondiale UNESCO.",
    ch3_b1: "Esplora le 16 tappe",
    ch3_b2: "Info pratiche",
    nav: ["Serenissima", "Due domini", "Stato da Terra", "Bergamo"],
    stop: "Interrompi",
    audio_title: "Audio guida · Introduzione",
    audio_sub: "Sintesi vocale provvisoria · Trascrizione inclusa",
    audio_text: "Testo",
    menu_title: "Menu guida",
    m_chapters: "Capitoli del volo",
    m_explore: "Esplora Bergamo",
    m_16: "Itinerario delle 16 tappe",
    m_bridge: "Ponte levatoio (demo 3D)",
    m_360: "Archivio sferico 360°",
    m_info: "Info pratiche per la visita",
    m_gates: "Le 4 Porte",
    m_tools: "Audio, lingua e comfort",
    m_audio: "Apri audio guida + trascrizione",
    m_motion: "Riduci animazioni",
    m_tone: "Tono naturale",
    m_credits: "Progetto",
    m_sources: "Fonti, crediti e privacy",
    ed_unesco: "Patrimonio UNESCO",
    ed_mura_h: "Le Mura Veneziane di Bergamo.",
    ed_mura_p1: "Costruite dalla Repubblica di Venezia tra il 1561 e il 1588, circondano Città Alta con quattro porte monumentali: Sant’Agostino, San Giacomo, Sant’Alessandro e San Lorenzo (oggi Porta Garibaldi).",
    ed_mura_p2: "Dal 2017 fanno parte del sito UNESCO seriale transnazionale delle opere di difesa veneziane tra XVI e XVII secolo.",
    kpi_1: "cantiere", kpi_2: "perimetro", kpi_3: "porte storiche", kpi_4: "Patrimonio UNESCO",
    info_eye: "Organizza la visita", info_h: "Info pratiche per visitare le Mura.",
    info_arr_h: "Come arrivare",
    info_arr_1: "Funicolare di Città Alta: da Viale Vittorio Emanuele II a Piazza Mercato delle Scarpe in 3 minuti.",
    info_arr_2: "Autobus ATB Linea 1: collegamento diretto dalla Stazione FS e dall’aeroporto BGY fino a Colle Aperto.",
    info_arr_3: "A piedi: salita panoramica da Porta San Giacomo (15 min dal centro basso) o lungo le storiche scalette.",
    info_walk_h: "Percorsi e tempi medi",
    info_walk_1: "Anello completo (16 tappe): ~6 km, 2 ore e 30 min con soste panoramiche.",
    info_walk_2: "Percorso breve classico: Porta Sant’Agostino → Porta San Giacomo (~45 min, ideale al tramonto).",
    info_walk_3: "Accesso Mura: passeggiata esterna sempre aperta e gratuita (24/7). Per il Museo delle Mura verificare gli orari stagionali.",
    info_acc_h: "Accessibilità fisica",
    info_acc_1: "Tratti accessibili: Viale delle Mura è ampio, asfaltato e percorribile con passeggini e sedie a rotelle.",
    info_acc_2: "Attenzione: alcuni passaggi interni alle porte e le scalette presentano acciottolato storico o gradini.",
    info_acc_3: "Trasporto accessibile: Funicolare e bus ATB Linea 1 sono attrezzati per mobilità ridotta.",
    info_maps_h: "Apri le indicazioni nelle app mappe",
    info_maps_p: "Avvia la navigazione sul tuo smartphone verso le porte principali o la Funicolare:",
    sec_bridge_h: "Il ponte levatoio.",
    sec_bridge_p: "Demo interattiva 3D di Meccanica e Informatica dedicata a Porta Sant’Agostino (modello didattico dimostrativo).",
    sec_bridge_b: "Apri la demo 3D",
    sec_it_h: "Itinerario delle 16 tappe.",
    sec_it_p: "Esplora le 16 schede con ricerca rapida, tempi di visita, condivisione e le schede trasversali su Baluardi e Cortine.",
    sec_it_b: "Esplora le 16 tappe",
    arch_eye: "Archivio Sferico", arch_h: "Bergamo, Peschiera, Palmanova.",
    ft_desc: "Progetto didattico e culturale dedicato alla conoscenza delle Mura Veneziane di Bergamo e del sistema difensivo della Serenissima.",
    ft_sources_h: "Fonti storiche e attribuzioni",
    ft_earth: "Volo satellitare: Google Earth Studio · Immagini © Google, Landsat / Copernicus e fornitori indicati nel video.",
    ft_contact_h: "Contatti e Privacy",
    ft_contact_p: "Coordinamento progetto scolastico e culturale — Bergamo. Per segnalazioni o collaborazioni contattare i docenti referenti.",
    ft_privacy: "Privacy: questo sito non utilizza cookie di profilazione né tracciamento di terze parti. Salva in locale solo lingua e preferenze di accessibilità.",
    loading: "Caricamento del volo…",
    err_video: "Volo non disponibile: controlla la connessione."
  },
  en: {
    skip: "Skip to editorial content",
    ch0_eyebrow: "The Republic of Venice",
    ch0_title: "La Serenissima.",
    ch0_sub: "From the Venetian lagoon to the Walls of Bergamo. An empire of sea and land.",
    ch0_body: "For centuries, the Republic of Venice built a network of ports, fortified towns and strategic territories linking the eastern Mediterranean to the Po Valley.",
    ch0_hint: "Scroll to begin the flight ↓",
    ch1_eyebrow: "Geography of the Republic",
    ch1_title: "Two domains. One power.",
    ch1_body: "The Republic balanced its maritime dominion across the Adriatic and Mediterranean trade routes with its mainland territories, vital for defence and commerce.",
    ch1_b1: "Stato da Mar",
    ch1_b2: "Explore Stato da Terra",
    ch2_eyebrow: "Stato da Terra",
    ch2_title: "To the west, Bergamo.",
    ch2_body: "Within the Venetian defence system, Bergamo served as the westernmost strategic outpost, guarding the mainland frontier from its fortified hilltop.",
    ch2_b1: "Fly to Bergamo",
    ch3_eyebrow: "Città Alta · 1561–1588",
    ch3_title: "Bergamo. The western fortress.",
    ch3_body: "A monumental 6 km Renaissance fortification with four historic gates, inscribed on the UNESCO World Heritage List.",
    ch3_b1: "Explore the 16 stops",
    ch3_b2: "Visitor info",
    nav: ["Serenissima", "Two domains", "Mainland", "Bergamo"],
    stop: "Stop",
    audio_title: "Audio guide · Introduction",
    audio_sub: "Preview speech synthesis · Transcript included",
    audio_text: "Text",
    menu_title: "Guide menu",
    m_chapters: "Flight chapters",
    m_explore: "Explore Bergamo",
    m_16: "16-stop itinerary",
    m_bridge: "Drawbridge (3D demo)",
    m_360: "360° spherical archive",
    m_info: "Practical visitor info",
    m_gates: "The 4 City Gates",
    m_tools: "Audio, language & comfort",
    m_audio: "Open audio guide + transcript",
    m_motion: "Reduce motion",
    m_tone: "Natural tone",
    m_credits: "Project",
    m_sources: "Sources, credits & privacy",
    ed_unesco: "UNESCO World Heritage",
    ed_mura_h: "The Venetian Walls of Bergamo.",
    ed_mura_p1: "Built by the Republic of Venice between 1561 and 1588, the walls encircle Città Alta with four monumental gates: Sant’Agostino, San Giacomo, Sant’Alessandro and San Lorenzo (now Garibaldi).",
    ed_mura_p2: "Since 2017 they belong to the transnational UNESCO World Heritage site of Venetian Works of Defence between the 16th and 17th Centuries.",
    kpi_1: "built", kpi_2: "perimeter", kpi_3: "historic gates", kpi_4: "UNESCO listing",
    info_eye: "Plan your visit", info_h: "Practical visitor information.",
    info_arr_h: "Getting there",
    info_arr_1: "Città Alta Funicular: 3-minute ride from Viale Vittorio Emanuele II to Piazza Mercato delle Scarpe.",
    info_arr_2: "ATB Bus Line 1: direct connection from Bergamo rail station and BGY airport to Colle Aperto.",
    info_arr_3: "On foot: scenic 15-minute walk uphill through Porta San Giacomo or historic stone stairways.",
    info_walk_h: "Routes & visit duration",
    info_walk_1: "Full loop (16 stops): ~6 km, about 2h 30m including panoramic viewpoints.",
    info_walk_2: "Short classic walk: Porta Sant’Agostino to Porta San Giacomo (~45 min, ideal at sunset).",
    info_walk_3: "Access: the outer promenade is free and open 24/7. Check seasonal hours for the Walls Museum at Porta Sant’Agostino.",
    info_acc_h: "Accessibility",
    info_acc_1: "Accessible stretch: Viale delle Mura is wide, paved and suitable for wheelchairs and strollers (gentle slopes).",
    info_acc_2: "Note: some historic gate passages and side stairways feature cobblestones or steps.",
    info_acc_3: "Accessible transit: both the Funicular and ATB Line 1 buses accommodate reduced mobility.",
    info_maps_h: "Open directions in Maps",
    info_maps_p: "Launch turn-by-turn navigation on your phone to the main gates or the Funicular:",
    sec_bridge_h: "The drawbridge.",
    sec_bridge_p: "Interactive 3D demo created by Mechanics and Computer Science students for Porta Sant’Agostino.",
    sec_bridge_b: "Open 3D demo",
    sec_it_h: "16-stop itinerary.",
    sec_it_p: "Browse all 16 stops with quick search, visit times, sharing links and thematic cards on Bastions and Curtain Walls.",
    sec_it_b: "Explore the 16 stops",
    arch_eye: "Spherical Archive", arch_h: "Bergamo, Peschiera, Palmanova.",
    ft_desc: "Educational and cultural digital guide dedicated to the Venetian Walls of Bergamo and the defensive network of the Serenissima.",
    ft_sources_h: "Historical sources & attributions",
    ft_earth: "Satellite flight: Google Earth Studio · Imagery © Google, Landsat / Copernicus and providers credited in the video.",
    ft_contact_h: "Contacts & Privacy",
    ft_contact_p: "School and cultural project coordination — Bergamo. Contact the project coordinators for inquiries.",
    ft_privacy: "Privacy: no profiling cookies or third-party trackers are used. Only language and accessibility choices are stored locally.",
    loading: "Loading flight…",
    err_video: "Flight unavailable: check your connection."
  }
};

const GATES = {
  "Porta San Giacomo": {
    lat: 45.701208, lng: 9.662958,
    it: "Lato sud della cinta, in marmo bianco di Zandobbio: l’ingresso più scenografico verso Città Alta.",
    en: "Southern gate clad in white Zandobbio marble — the most iconic entrance to Città Alta."
  },
  "Porta Sant’Agostino": {
    lat: 45.704170, lng: 9.672072,
    it: "Lato est della cinta; ospita il Museo delle Mura e la storica strada verso Venezia.",
    en: "Eastern gate hosting the Walls Museum and facing the historical route to Venice."
  },
  "Porta San Lorenzo": {
    lat: 45.706622, lng: 9.662822,
    it: "Lato nord, nota anche come Porta Garibaldi: guarda verso le valli bergamasche.",
    en: "Northern gate, also called Porta Garibaldi, overlooking the Alpine valleys."
  },
  "Porta Sant’Alessandro": {
    lat: 45.706489, lng: 9.657842,
    it: "Lato ovest della cinta, vicino a Colle Aperto e alla salita verso San Vigilio.",
    en: "Western gate near Colle Aperto and the route up to San Vigilio."
  }
};

const CITIES = {
  "Bergamo": { it: "L’avamposto occidentale (Mura 1561–1588).", en: "The western outpost (Walls 1561–1588)." },
  "Peschiera del Garda": { it: "La fortezza sull’acqua tra lago e Mincio.", en: "The water fortress between Lake Garda and the Mincio." },
  "Palmanova": { it: "La città-fortezza stellata fondata nel 1593.", en: "The star-shaped fortress town founded in 1593." }
};

let lang = localStorage.getItem("bfda_lang") || "it";
let reduced = matchMedia("(prefers-reduced-motion: reduce)").matches || localStorage.getItem("bfda_reduced") === "1";
let naturalTone = localStorage.getItem("bfda_tone") === "natural";

const vid = $("#volo");
const note = t => { $("#note").textContent = t || ""; };

const KT = [[0, 0], [0.18, 3.2], [0.35, 7.2], [0.52, 10.5], [0.70, 13.8], [0.92, 19.85], [1, 19.85]];
const timeAt = p => {
  let i = 0;
  while (i < KT.length - 2 && p > KT[i + 1][0]) i++;
  const [a, x] = KT[i], [b, y] = KT[i + 1];
  return x + (y - x) * Math.max(0, Math.min(1, (p - a) / (b - a)));
};

let P = 0, T = 0, chap = 0, tour = false, paused = false, ready = false, last = 0;
let edTop = 0, storyH = 1, queued = false;

async function initVideo() {
  note(I18N[lang].loading);
  const preferMobile = Math.max(innerWidth, innerHeight) < 1000;
  const candidates = preferMobile ? ["volo-mobile.mp4", "volo.mp4"] : ["volo.mp4"];

  for (const src of candidates) {
    try {
      const head = await fetch(src, { method: "HEAD" });
      if (!head.ok) continue;
      vid.src = src;
      vid.onloadeddata = () => {
        ready = true;
        note("");
        vid.pause();
        if (reduced) vid.currentTime = timeAt(P);
      };
      vid.onerror = () => note(I18N[lang].err_video);
      vid.load();
      return;
    } catch (_) {}
  }
  note(I18N[lang].err_video);
}

addEventListener("touchstart", () => {
  if (!tour && vid.paused) vid.play().then(() => vid.pause()).catch(() => {});
}, { once: true, passive: true });

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.1, (now - last) / 1000 || 0.016);
  last = now;
  if (!ready || tour || document.hidden) return;
  const target = timeAt(P);
  const d = target - T;
  if (Math.abs(d) > 0.004) T += reduced ? d : d * (1 - Math.exp(-dt * 6));
  if (!vid.seeking && Math.abs(vid.currentTime - T) > 0.03) {
    try { vid.currentTime = T; } catch (_) {}
  }
}

const CH_STOPS = [0, 0.34, 0.62, 0.94];
function go(i) {
  const top = CH_STOPS[i] * Math.max(1, $("#story").offsetHeight - innerHeight);
  scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
}
const chapterFromP = p => (p < 0.22 ? 0 : p < 0.48 ? 1 : p < 0.74 ? 2 : 3);

function buildNav() {
  const labels = I18N[lang].nav;
  const nav = $("#glassNav");
  nav.innerHTML = `<span class="glass-pill" aria-hidden="true"></span>` +
    labels.map((l, i) => `<button onclick="closeCard();go(${i})" data-idx="${i}">${l}</button>`).join("");
  $("#drawerChapters").innerHTML = labels.map((l, i) =>
    `<button onclick="toggleMenu(false);go(${i})">${i + 1}. ${l}</button>`
  ).join("");
  updatePill(chap);
}

function updatePill(idx) {
  const btns = $$("#glassNav button");
  const pill = $("#glassNav .glass-pill");
  if (!btns[idx] || !pill) return;
  btns.forEach((b, i) => i === idx ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current"));
  const target = btns[idx];
  pill.style.width = `${target.offsetWidth}px`;
  pill.style.transform = `translate3d(${target.offsetLeft}px, 0, 0)`;
}

function measure() {
  edTop = $("#ed").offsetTop;
  storyH = Math.max(1, $("#story").offsetHeight - innerHeight);
  updatePill(chap);
}

function onScroll() {
  if (tour) return;
  P = Math.max(0, Math.min(1, scrollY / storyH));
  const c = chapterFromP(P);
  const edDist = edTop - scrollY;
  const inEd = edDist < innerHeight * 0.68;

  document.body.classList.toggle("ed", inEd);
  $("#topHeader").classList.toggle("is-light", edDist < -120);
  $$(".ch").forEach((el, i) => el.classList.toggle("on", i === c && !inEd));

  if (c !== chap) {
    chap = c;
    updatePill(c);
  }
}

function queueScroll() {
  if (!queued) {
    queued = true;
    requestAnimationFrame(() => { queued = false; onScroll(); });
  }
}
addEventListener("scroll", queueScroll, { passive: true });
addEventListener("resize", () => { measure(); queueScroll(); });
addEventListener("load", measure);

$("#bTour").onclick = () => {
  if (!ready) return note(I18N[lang].loading);
  closeCard();
  toggleMenu(false);
  scrollTo(0, 0);
  tour = true;
  paused = false;
  $("#story").classList.add("touring");
  $("#tour").hidden = false;
  $("#tP").textContent = lang === "it" ? "Pausa" : "Pause";
  $("#cap").textContent = lang === "it" ? "Volo dal globo a Città Alta" : "Flight from globe to Città Alta";
  vid.currentTime = 0;
  vid.play().catch(stopTour);
  vid.onended = stopTour;
};
$("#tP").onclick = () => {
  paused = !paused;
  $("#tP").textContent = paused ? (lang === "it" ? "Riprendi" : "Resume") : (lang === "it" ? "Pausa" : "Pause");
  paused ? vid.pause() : vid.play();
};
function stopTour() {
  tour = false;
  vid.onended = null;
  vid.pause();
  T = vid.currentTime;
  $("#tour").hidden = true;
  $("#story").classList.remove("touring");
  onScroll();
}

function openGate(name) {
  const g = GATES[name];
  if (!g) return;
  const desc = g[lang] || g.it;
  const gMaps = `https://maps.google.com/?q=${g.lat},${g.lng}`;
  const aMaps = `https://maps.apple.com/?ll=${g.lat},${g.lng}&q=${encodeURIComponent(name)}`;
  const a = $("#card");
  a.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
      <strong style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#f3b5b5">${lang === "it" ? "Porta storica" : "Historic gate"}</strong>
      <button onclick="closeCard()" aria-label="Chiudi">✕</button>
    </div>
    <h3>${name}</h3>
    <p>${desc}</p>
    <div class="card-actions">
      <a class="btn btn-red" href="${gMaps}" target="_blank" rel="noopener">Google Maps</a>
      <a class="btn btn-ghost" href="${aMaps}" target="_blank" rel="noopener">Apple Maps</a>
      <button class="btn-ghost" onclick="speakText('${desc.replace(/'/g, "\'")}')">♫ ${lang === "it" ? "Ascolta" : "Listen"}</button>
    </div>`;
  a.hidden = false;
}
function closeCard() { $("#card").hidden = true; }

function buildGates() {
  const names = Object.keys(GATES);
  $("#gates").innerHTML = names.map(n => `<button class="btn-ghost" onclick="openGate('${n}')">${n.replace("Porta ", "")}</button>`).join("");
  $("#drawerGates").innerHTML = names.map(n => `<button onclick="toggleMenu(false);go(3);openGate('${n}')">${n}</button>`).join("");
}

function toggleMenu(open) {
  const d = $("#menuDrawer"), b = $("#menuBackdrop"), btn = $("#bMenu");
  const show = typeof open === "boolean" ? open : d.hidden;
  d.hidden = !show;
  b.hidden = !show;
  btn.setAttribute("aria-expanded", String(show));
  if (show) d.querySelector("button")?.focus();
}
$("#bMenu").onclick = () => toggleMenu();

const hasSpeech = "speechSynthesis" in window;
let audioState = 0, audioTimer = null, audioSec = 0;

function getAudioScript() {
  return $$(".ch p:not(.ch-eyebrow):not(.ch-hint)").map(p => p.textContent).join(" ");
}
function toggleAudioPanel(open) {
  const p = $("#audioPanel");
  const show = typeof open === "boolean" ? open : p.hidden;
  p.hidden = !show;
  if (show) $("#audioTranscript").textContent = getAudioScript();
}
$("#bAudioQuick").onclick = () => toggleAudioPanel();
$("#aTxtBtn").onclick = () => {
  const t = $("#audioTranscript");
  t.hidden = !t.hidden;
  $("#aTxtBtn").setAttribute("aria-expanded", String(!t.hidden));
};

function speakText(text) {
  if (!hasSpeech) return note(lang === "it" ? "Sintesi vocale non disponibile." : "Speech synthesis unavailable.");
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === "it" ? "it-IT" : "en-US";
  speechSynthesis.speak(u);
}

$("#aPlay").onclick = () => {
  if (!hasSpeech) return note(lang === "it" ? "Sintesi vocale non disponibile." : "Speech synthesis unavailable.");
  const b = $("#aPlay");
  if (audioState === 1) { speechSynthesis.pause(); audioState = 2; b.textContent = "▶"; return; }
  if (audioState === 2) { speechSynthesis.resume(); audioState = 1; b.textContent = "⏸"; return; }
  speechSynthesis.cancel();
  clearInterval(audioTimer);
  const u = new SpeechSynthesisUtterance(getAudioScript());
  u.lang = lang === "it" ? "it-IT" : "en-US";
  u.onend = () => { audioState = 0; clearInterval(audioTimer); b.textContent = "▶"; $("#aT").value = 0; };
  speechSynthesis.speak(u);
  audioState = 1; audioSec = 0; b.textContent = "⏸";
  audioTimer = setInterval(() => { if (audioState === 1) $("#aT").value = Math.min(25, ++audioSec); }, 1000);
};

function applyTone() {
  vid.style.filter = naturalTone ? "none" : "brightness(.88) saturate(.92) contrast(1.04)";
  $("#btnTone").classList.toggle("active", naturalTone);
}
function toggleTone() {
  naturalTone = !naturalTone;
  localStorage.setItem("bfda_tone", naturalTone ? "natural" : "cinema");
  applyTone();
}
function toggleReducedMotion() {
  reduced = !reduced;
  localStorage.setItem("bfda_reduced", reduced ? "1" : "0");
  $("#btnMotion").classList.toggle("active", reduced);
}

function setLang(l) {
  lang = l === "en" ? "en" : "it";
  localStorage.setItem("bfda_lang", lang);
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  $$("[data-i18n]").forEach(el => {
    const k = el.dataset.i18n;
    if (dict[k]) el.textContent = dict[k];
  });
  $("#bLang").textContent = lang === "it" ? "EN" : "IT";
  $("#langIT").classList.toggle("active", lang === "it");
  $("#langEN").classList.toggle("active", lang === "en");
  buildNav();
  buildArch();
  if (!$("#audioPanel").hidden) $("#audioTranscript").textContent = getAudioScript();
}
$("#bLang").onclick = () => setLang(lang === "it" ? "en" : "it");

const PANOS = { "Bergamo": [], "Peschiera del Garda": [], "Palmanova": [] };
let ren, cam, scene, mat, lon = 0, lat = 0, autoRot = false, raf = 0, vw = 0, vh = 0;
const THREE_URL = "https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js";
const loadingScript = {};

function loadScriptOnce(u) {
  return loadingScript[u] || (loadingScript[u] = new Promise((ok, ko) => {
    const s = document.createElement("script"); s.src = u; s.onload = ok;
    s.onerror = () => { delete loadingScript[u]; s.remove(); ko(); };
    document.head.appendChild(s);
  }));
}
function demoCanvas() {
  const c = document.createElement("canvas"); c.width = 2048; c.height = 1024;
  const x = c.getContext("2d"); x.fillStyle = "#141416"; x.fillRect(0, 0, 2048, 1024);
  x.strokeStyle = "#333"; for (let i = 0; i < 2048; i += 128) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 1024); x.stroke(); }
  x.fillStyle = "#9E1B1B"; x.fillRect(0, 510, 2048, 5);
  x.fillStyle = "#fff"; x.font = "48px serif"; x.textAlign = "center";
  ["O", "N", "E", "S"].forEach((l, i) => x.fillText(l, i * 512 + 256, 470));
  x.fillText("Ambiente dimostrativo 360°", 768, 600);
  return c;
}
function setTex(img) {
  const t = new THREE.Texture(img); t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  if (mat.map) mat.map.dispose(); mat.map = t; mat.needsUpdate = true;
}
function showPano() {
  const p = PANOS[$("#sc").value][$("#sp").value];
  if (!p) { setTex(demoCanvas()); $("#pm").textContent = "Ambiente dimostrativo (carica un panorama 2:1)."; return; }
  const img = new Image();
  img.onload = () => { setTex(img); $("#pm").textContent = p.descrizione || p.nome; };
  img.onerror = () => { $("#pm").textContent = "File non trovato: " + p.src; };
  img.src = p.src;
}
function fillPano() {
  $("#sp").innerHTML = PANOS[$("#sc").value].map((p, i) => `<option value="${i}">${p.nome}</option>`).join("") || "<option>Nessun panorama</option>";
  showPano();
}
function open360(city) {
  const d = $("#d360"); $("#sc").value = city; d.showModal();
  if (window.THREE) return view360(city);
  $("#pm").textContent = "Caricamento visore 360°…";
  loadScriptOnce(THREE_URL).then(() => { if (d.open) view360($("#sc").value); }, () => { $("#pm").textContent = "Visore 360° non disponibile offline."; });
}
function view360(city) {
  const d = $("#d360"); $("#sc").value = city;
  if (!ren) {
    try { ren = new THREE.WebGLRenderer(); ren.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); }
    catch (_) { $("#pm").textContent = "WebGL non disponibile."; return; }
    scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(75, 1, .1, 100);
    const g = new THREE.SphereGeometry(10, 60, 40); g.scale(-1, 1, 1);
    mat = new THREE.MeshBasicMaterial(); scene.add(new THREE.Mesh(g, mat));
    const el = ren.domElement; $("#pano").appendChild(el);
    let px = 0, py = 0;
    el.onpointerdown = e => { px = e.clientX; py = e.clientY; el.setPointerCapture(e.pointerId); };
    el.onpointermove = e => {
      if (!el.hasPointerCapture(e.pointerId)) return;
      lon -= (e.clientX - px) * .15; lat = Math.max(-85, Math.min(85, lat + (e.clientY - py) * .15));
      px = e.clientX; py = e.clientY;
    };
    el.addEventListener("wheel", e => { e.preventDefault(); cam.fov = Math.max(35, Math.min(95, cam.fov + e.deltaY * .04)); cam.updateProjectionMatrix(); }, { passive: false });
  }
  fillPano(); cancelAnimationFrame(raf); vw = vh = 0;
  const loop = () => {
    if (!d.open) return;
    const w = $("#pano").clientWidth, h = $("#pano").clientHeight;
    if (w !== vw || h !== vh) { vw = w; vh = h; ren.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    if (autoRot) lon += .08;
    const a = THREE.MathUtils.degToRad(90 - lat), b = THREE.MathUtils.degToRad(lon);
    cam.lookAt(Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b));
    ren.render(scene, cam); raf = requestAnimationFrame(loop);
  };
  loop();
}
$("#d360").addEventListener("close", () => {
  cancelAnimationFrame(raf);
  if (!ren) return;
  scene.traverse(o => o.geometry && o.geometry.dispose());
  if (mat.map) mat.map.dispose(); mat.dispose();
  ren.dispose(); ren.forceContextLoss(); ren.domElement.remove(); ren = null;
});
$("#sc").onchange = fillPano; $("#sp").onchange = showPano; $("#rot").onclick = () => { autoRot = !autoRot; };
$("#up").onchange = e => {
  const f = e.target.files[0]; e.target.value = "";
  if (!f || !ren) return;
  const url = URL.createObjectURL(f), img = new Image();
  img.onload = () => {
    if (Math.abs(img.width / img.height - 2) > 0.05) { $("#pm").textContent = "Serve un’immagine equirettangolare 2:1."; return; }
    PANOS[$("#sc").value].push({ nome: f.name.replace(/[<>&]/g, ""), src: url });
    fillPano(); $("#sp").value = PANOS[$("#sc").value].length - 1; showPano();
  };
  img.src = url;
};

function buildArch() {
  $("#arch").innerHTML = Object.keys(PANOS).map(n => `
    <article>
      <div class="tav">▣ Spazio fotografico · 360°</div>
      <h3>${n}</h3>
      <p>${CITIES[n][lang] || CITIES[n].it}</p>
      <button class="btn-red" onclick="open360('${n}')">${lang === "it" ? "Apri visore 360°" : "Open 360° viewer"}</button>
    </article>`).join("");
}

addEventListener("keydown", e => {
  if (e.key === "Escape") { closeCard(); toggleMenu(false); toggleAudioPanel(false); }
});

buildGates();
setLang(lang);
applyTone();
$("#btnMotion").classList.toggle("active", reduced);
measure();
initVideo();
requestAnimationFrame(frame);
onScroll();
