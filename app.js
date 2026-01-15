const $ = (id) => document.getElementById(id);

const langEl = $("lang");
const topicEl = $("topic");
const sectionEl = $("section");
const textEl = $("text");
const modeEl = $("mode");

const voiceEl = $("voice");
const rateEl = $("rate");
const pitchEl = $("pitch");
const volEl = $("vol");

const rVal = $("rVal");
const pVal = $("pVal");
const vVal = $("vVal");
const statusEl = $("status");

const playBtn = $("play");
const pauseBtn = $("pause");
const resumeBtn = $("resume");
const stopBtn = $("stop");

let data = null;
let voices = [];
let queue = [];
let current = null;

function setStatus(msg){ statusEl.textContent = msg; }

function savePrefs(){
  const prefs = {
    lang: langEl.value,
    topicId: topicEl.value,
    sectionIndex: sectionEl.value,
    voiceName: voiceEl.value,
    rate: rateEl.value,
    pitch: pitchEl.value,
    vol: volEl.value,
    mode: modeEl.value
  };
  localStorage.setItem("voz_pro_prefs", JSON.stringify(prefs));
}

function loadPrefs(){
  try{ return JSON.parse(localStorage.getItem("voz_pro_prefs") || "{}"); }
  catch{ return {}; }
}

async function loadTopics(lang){
  const path = lang === "en" ? "data/topics.en.json" : "data/topics.es.json";
  const res = await fetch(path);
  if(!res.ok) throw new Error("No se pudo cargar " + path);
  return res.json();
}

function fillTopics(){
  topicEl.innerHTML = "";
  data.topics.forEach(t => {
    const opt = document.createElement("option");
    opt.value = t.id;
    opt.textContent = t.name;
    topicEl.appendChild(opt);
  });
}

function fillSections(){
  sectionEl.innerHTML = "";
  const t = getTopic();
  t.sections.forEach((s, idx) => {
    const opt = document.createElement("option");
    opt.value = String(idx);
    opt.textContent = `${idx+1}. ${s.title}`;
    sectionEl.appendChild(opt);
  });
}

function getTopic(){
  return data.topics.find(x => x.id === topicEl.value) || data.topics[0];
}

function syncText(){
  const t = getTopic();
  const idx = Number(sectionEl.value || 0);
  const s = t.sections[idx] || t.sections[0];
  textEl.value = s?.text || "";
}

function loadVoices(){
  voices = window.speechSynthesis.getVoices() || [];
  voiceEl.innerHTML = "";

  const prefix = langEl.value === "en" ? "en" : "es";
  const preferred = voices.filter(v => (v.lang || "").toLowerCase().startsWith(prefix));
  const list = preferred.length ? preferred : voices;

  list.forEach(v => {
    const opt = document.createElement("option");
    opt.value = v.name;
    opt.textContent = `${v.name} (${v.lang})`;
    voiceEl.appendChild(opt);
  });
}

window.speechSynthesis.onvoiceschanged = loadVoices;

function applyVoice(utt){
  const chosen = voices.find(v => v.name === voiceEl.value);
  if(chosen) utt.voice = chosen;
  utt.lang = chosen?.lang || (langEl.value === "en" ? "en-US" : "es-CO");
  utt.rate = Number(rateEl.value);
  utt.pitch = Number(pitchEl.value);
  utt.volume = Number(volEl.value);
}

// Humanizador simple: divide en frases para pausar natural
function splitSentences(text){
  // Divide por . ! ? y saltos de línea, manteniendo frases razonables
  return text
    .replace(/\s+/g, " ")
    .split(/(?<=[\.\!\?])\s+/)
    .map(s => s.trim())
    .filter(Boolean);
}

function cancel(){
  window.speechSynthesis.cancel();
  queue = [];
  current = null;
  setStatus("Detenido");
}

function speakChunk(text, opts = {}, onEnd){
  const utt = new SpeechSynthesisUtterance(text);
  applyVoice(utt);

  // Ajustes finos por tipo (títulos más “marcados”)
  if(typeof opts.pitch === "number") utt.pitch = opts.pitch;
  if(typeof opts.rate === "number") utt.rate = opts.rate;

  utt.onstart = () => setStatus("Hablando...");
  utt.onend = () => onEnd?.();
  utt.onerror = () => setStatus("Error de voz (audio/permisos)");
  current = utt;
  window.speechSynthesis.speak(utt);
}

// Construye cola “humana”: Título (tono +) + frases (pausas)
function buildQueue(){
  const t = getTopic();

  const buildFromSection = (sec, overrideText) => {
    const bodyText = (overrideText ?? sec.text ?? "").trim();
    const title = (sec.title || "").trim();

    const items = [];

    // TÍTULO con énfasis: tono un poco más alto, ritmo un poco más lento
    if(title){
      items.push({ kind: "title", text: title, pitch: Math.min(1.2, Number(pitchEl.value) + 0.15), rate: Math.max(0.8, Number(rateEl.value) - 0.05) });
    }

    // INTRO/OUTRO: un toque más pausado
    const baseRate = Number(rateEl.value);
    const rateForBody =
      sec.kind === "intro" || sec.kind === "outro"
        ? Math.max(0.75, baseRate - 0.1)
        : baseRate;

    // Frases
    const sentences = splitSentences(bodyText);
    sentences.forEach(s => items.push({ kind: "sentence", text: s, rate: rateForBody }));

    return items;
  };

  if(modeEl.value === "one"){
    const idx = Number(sectionEl.value || 0);
    const sec = t.sections[idx] || t.sections[0];
    return buildFromSection(sec, textEl.value);
  }

  // Modo clase: todas las secciones
  let all = [];
  t.sections.forEach(sec => { all = all.concat(buildFromSection(sec)); });
  return all;
}

function play(){
  cancel();

  queue = buildQueue();
  if(queue.length === 0){ setStatus("Sin contenido"); return; }

  const next = () => {
    if(queue.length === 0){
      setStatus(langEl.value === "en" ? "Class finished ✅" : "Clase terminada ✅");
      return;
    }

    const item = queue.shift();

    speakChunk(item.text, { pitch: item.pitch, rate: item.rate }, () => {
      // Pausas humanas: título pausa más larga, frase pausa corta
      const pauseMs = item.kind === "title" ? 450 : 200;
      setTimeout(next, pauseMs);
    });
  };

  next();
}

// Controles
playBtn.addEventListener("click", play);

pauseBtn.addEventListener("click", () => {
  if(window.speechSynthesis.speaking && !window.speechSynthesis.paused){
    window.speechSynthesis.pause();
    setStatus("Pausado");
  }
});

resumeBtn.addEventListener("click", () => {
  if(window.speechSynthesis.paused){
    window.speechSynthesis.resume();
    setStatus("Reanudando...");
  }
});

stopBtn.addEventListener("click", cancel);

// UI + prefs
rateEl.addEventListener("input", () => { rVal.textContent = Number(rateEl.value).toFixed(1); savePrefs(); });
pitchEl.addEventListener("input", () => { pVal.textContent = Number(pitchEl.value).toFixed(1); savePrefs(); });
volEl.addEventListener("input", () => { vVal.textContent = Number(volEl.value).toFixed(1); savePrefs(); });

voiceEl.addEventListener("change", savePrefs);
modeEl.addEventListener("change", () => { savePrefs(); });

topicEl.addEventListener("change", () => {
  fillSections();
  sectionEl.value = "0";
  syncText();
  savePrefs();
});

sectionEl.addEventListener("change", () => { syncText(); savePrefs(); });

langEl.addEventListener("change", async () => { await init(); });

// INIT
async function init(){
  try{
    const prefs = loadPrefs();

    if(prefs.lang) langEl.value = prefs.lang;
    if(prefs.rate) rateEl.value = prefs.rate;
    if(prefs.pitch) pitchEl.value = prefs.pitch;
    if(prefs.vol) volEl.value = prefs.vol;
    if(prefs.mode) modeEl.value = prefs.mode;

    rVal.textContent = Number(rateEl.value).toFixed(1);
    pVal.textContent = Number(pitchEl.value).toFixed(1);
    vVal.textContent = Number(volEl.value).toFixed(1);

    setStatus(langEl.value === "en" ? "Loading..." : "Cargando...");

    data = await loadTopics(langEl.value);
    fillTopics();

    if(prefs.topicId && data.topics.some(t => t.id === prefs.topicId)){
      topicEl.value = prefs.topicId;
    }else{
      topicEl.value = data.topics[0]?.id || "";
    }

    fillSections();

    if(prefs.sectionIndex != null){
      sectionEl.value = String(prefs.sectionIndex);
      if(sectionEl.value === "") sectionEl.value = "0";
    }else{
      sectionEl.value = "0";
    }

    syncText();

    loadVoices();
    if(prefs.voiceName){
      const has = Array.from(voiceEl.options).some(o => o.value === prefs.voiceName);
      if(has) voiceEl.value = prefs.voiceName;
    }

    setStatus(langEl.value === "en" ? "Ready ✅" : "Listo ✅");
    savePrefs();
  }catch(e){
    console.error(e);
    setStatus("Error: usa Live Server");
  }
}

init();
