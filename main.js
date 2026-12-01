// Browzilla Games: interactive logo with sound + EN/TR switch.
(function () {
  "use strict";

  const TR = {
    motto: "Ciddi kaş. Pek ciddi olmayan oyunlar.",
    headline: "Oyun yapıyoruz.",
    lead: "Browzilla Games, İstanbul'da tek kişilik bir stüdyo.",
    newsLabel: "Yakında",
    newsTitle: "Yeni oyunumuz Steam'e geliyor.",
    newsText: "Steam sayfası ve istek listesi yakında açılıyor. İlk sen mi duymak istersin?",
    newsBtn: "Bana haber ver",
    contact: "Basın, yayıncılar, test oyuncuları:",
    ourGames: "Oyunlarımız",
    d1: "İki su samuru, tek sıcak yuva.",
    d2: "Balık tut, yemekleri birleştir, lokantanı işlet.",
    d3: "Tükür, birleştir, reçel yap.",
    d4: "Her şeyi tamir eden bir rakun. Adil fiyata.",
    soon: "Yakında",
    view: "App Store'da gör",
    out: "iOS'ta yayında",
    mobile: "Mobil oyun · iOS",
    gamesSub: "iPhone için küçük oyunlar; daha büyüğü Steam yolunda."
  };
  const LINES = {
    en: ["Hi!", "Hmm?", "Boop.", "Again?", "Eyebrow check… okay.", "That tickles.", "You'd make a good playtester.", "Wheee!"],
    tr: ["Merhaba!", "Hı?", "Bup.", "Yine mi?", "Kaş kontrolü… tamam.", "Gıdıklanıyorum.", "Sen iyi bir test oyuncusu olurdun.", "Vııı!"]
  };
  const SOUND_LABEL = { en: ["Sound on", "Sound off"], tr: ["Ses açık", "Ses kapalı"] };

  const $ = (id) => document.getElementById(id);
  const store = {
    get(k, d) { try { const v = localStorage.getItem("bz-" + k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("bz-" + k, v); } catch (e) {} }
  };

  /* ---------- language ---------- */
  const nodes = document.querySelectorAll("[data-i18n]");
  const EN = {};
  nodes.forEach((el) => { EN[el.dataset.i18n] = el.innerHTML; });
  let lang = store.get("lang", (navigator.language || "").toLowerCase().startsWith("tr") ? "tr" : "en");

  function applyLang() {
    const dict = lang === "tr" ? TR : EN;
    nodes.forEach((el) => { const v = dict[el.dataset.i18n]; if (v) el.innerHTML = v; });
    document.documentElement.lang = lang;
    $("langToggle").textContent = lang === "tr" ? "EN" : "TR";
    $("langToggle").setAttribute("aria-label", lang === "tr" ? "Switch to English" : "Türkçe'ye geç");
    renderSound();
  }
  $("langToggle").addEventListener("click", () => { lang = lang === "tr" ? "en" : "tr"; store.set("lang", lang); applyLang(); });

  /* ---------- sound ---------- */
  let soundOn = store.get("sound", "1") === "1";
  function renderSound() {
    const b = $("soundToggle");
    b.textContent = SOUND_LABEL[lang][soundOn ? 0 : 1];
    b.setAttribute("aria-pressed", String(soundOn));
  }
  $("soundToggle").addEventListener("click", () => { soundOn = !soundOn; store.set("sound", soundOn ? "1" : "0"); renderSound(); });

  let ctx;
  function tone(freq, start, dur, type, vol, slideTo) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, start);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, start + dur);
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(vol, start + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    o.connect(g).connect(ctx.destination);
    o.start(start); o.stop(start + dur + 0.02);
  }
  // A short "boop": a soft sine that bends up. Pitch rises a little with each quick tap.
  function boop(step) {
    if (!soundOn) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume();
      const t = ctx.currentTime, base = 260 * Math.pow(1.06, step % 12);
      tone(base, t, 0.16, "sine", 0.22, base * 1.9);
      tone(base * 2, t, 0.08, "triangle", 0.05);
    } catch (e) {}
  }
  function jingle() {
    if (!soundOn) return;
    try {
      const t = ctx.currentTime;
      [523, 659, 784, 1047].forEach((f, i) => tone(f, t + i * 0.08, 0.14, "triangle", 0.12));
    } catch (e) {}
  }

  /* ---------- logo ---------- */
  const logo = $("logo"), bubble = $("bubble");
  let taps = 0, lastTap = 0, combo = 0, bubbleTimer;
  logo.addEventListener("click", () => {
    const now = Date.now();
    combo = now - lastTap < 600 ? combo + 1 : 0;
    lastTap = now;
    taps++;

    const big = combo > 0 && combo % 8 === 0;
    const anim = big ? "spin" : taps % 4 === 0 ? "tilt" : "boing";
    logo.classList.remove("boing", "tilt", "spin"); void logo.offsetWidth; logo.classList.add(anim);
    big ? jingle() : boop(combo);

    const lines = LINES[lang];
    bubble.textContent = big ? (lang === "tr" ? "Kombo!" : "Combo!") : lines[(taps - 1) % lines.length];
    bubble.classList.add("show");
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => bubble.classList.remove("show"), 1400);
  });

  $("year").textContent = new Date().getFullYear();
  applyLang();
})();
