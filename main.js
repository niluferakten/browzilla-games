// Browzilla Games: tiny game layer + EN/TR switch.
// English UI text lives in index.html. Turkish text and all game strings live here.
(function () {
  "use strict";

  /* ================= TEXT ================= */
  const TR = {
    "lv.1": "Başlangıç ekranı", "lv.2": "Browzilla", "lv.3": "Oyuncu 1", "lv.4": "Ev kuralları", "lv.5": "Oyunlar", "lv.6": "Yan görev",
    "hero.title": "Küçük dünyalar.<br>Sıcak kalpler.<br>Kocaman bir kaş.",
    "hero.lead": "Elinde gamepad'le büyümüş insanlar için sıcacık oyunlar yapan minicik bir indie stüdyo. Hâlâ iyi bir oyunun sarılmak gibi hissettirebileceğine inanıyoruz.",
    "hero.hint": "ya da Enter'a bas",
    "story.title": "Browzilla ile tanış",
    "human.title": "Oyuncu 1: insan",
    "sheet.name": "İsim", "sheet.class": "Sınıf", "sheet.classv": "Oyun &amp; UX Tasarımcısı",
    "sheet.level": "Seviye", "sheet.levelv": "UX'te 7+ yıl", "sheet.party": "Takım", "sheet.partyv": "Ben + AI yardımcı",
    "human.p1": "Merhaba, ben Nilüfer. Kendimi bildim bileli PC ve konsolda oyun oynuyorum. Beynim oyun tasarımı gibi çalışıyor.",
    "human.p2": "Grafik tasarımla başladım, UX araştırmaya geçtim, bugün ikisini birlikte yapıyorum. Uygulama içi oyun alanlarında, e-spor oyuncuları için bir AI koçta, bankacılık uygulamalarında ve otomotivde çalıştım.",
    "human.p3": "Browzilla'da dünyaları, sistemleri ve her küçük etkileşimi ben tasarlıyorum. Kod ve 3D'de AI takım arkadaşım. Zevk benden, ekstra eller ondan.",
    "stat.1": "Oyun tasarımı", "stat.2": "Oyunlaştırma", "stat.3": "UX &amp; oyun testi", "stat.4": "Sıcaklık", "stat.5": "Kodlama", "stat.6": "3D çizim",
    "stat.ai": "🤖 AI takım arkadaşı",
    "perk.1": "🧪 60+ test turu", "perk.2": "🕹️ Ömürlük oyuncu", "perk.3": "🏠 Tek kişilik stüdyo",
    "what.title": "Ev kuralları",
    "what.1.t": "Önce huzur", "what.1.d": "Uzun bir günün ardından içine gömülünecek oyunlar. Az stres, bol tatlılık.",
    "what.2.t": "Nazik UX", "what.2.d": "Net menüler. Suçluluk sayaçları yok. Merak ödüllendirilir, asla cezalandırılmaz.",
    "what.3.t": "Kaş testli", "what.3.d": "Her mekanik, her menü, her an yayına çıkmadan Browzilla bakışından geçer.",
    "games.title": "Bir kayıt dosyası seç", "games.lead": "Hâlâ fırında. İsimler ve detaylar değişebilir!",
    "game.1": "Minik bir orman ruhu, kocaman bir bahçe ve biraz yardıma ihtiyacı olan komşular.",
    "game.2": "Sadece gece yarısından sonra ortaya çıkan yaratıklar için ekmek pişir.",
    "game.3": "Browzilla'nın kaşı hâlâ karar veriyor. Şşş.",
    "wishlist": "İstek listesi yakında", "proto": "Prototip", "locked": "Kilitli", "someday": "Bir gün",
    "contact.title": "Yan görev: merhaba de",
    "q.obj": "Görev", "q.objv": "Browzilla'ya bir e-posta gönder. Basın, yayıncılar, test oyuncuları, geliştirici dostlar ya da tatlı bir el sallama. Herkese kapı açık.",
    "q.reward": "Ödül", "q.rewardv": "Gerçek bir cevap + 50 dostluk puanı",
    "nilufer.li": "Nilüfer LinkedIn'de", "soon": "yakında",
    "cr.design": "Oyun &amp; UX tasarımı", "cr.eyebrow": "Baş kaş sorumlusu", "cr.side": "Kod &amp; 3D yardımcısı"
  };

  const GAME = {
    en: {
      dialogue: [
        "Oh! A visitor. Hi, I'm Browzilla.",
        "I don't stomp on cities. I sit next to you while you play, and I watch.",
        "When something is fun, my eyebrow relaxes.",
        "When something is confusing, clunky or a bit boring… my eyebrow goes up. 🤨",
        "Every idea in this studio has to pass The Eyebrow Test. If I raise it, back to the drawing board.",
        "That's the whole secret. Now go meet my human! ▶"
      ],
      poke: ["Hi! 👋", "Hmm… is this fun enough? 🤨", "Hehe, that tickles.", "Eyebrow: activated.", "Okay okay, I'm awake!", "Again? You're a playtester, aren't you?"],
      hints: [
        "Psst… 5 golden stars are hidden on this page. ★",
        "Try poking my big face at the top.",
        "Old-school gamer? Try ↑ ↑ ↓ ↓ ← → ← → B A",
        "Every level you visit fills your XP bar.",
        "Say hi at the bottom. I really do read the mail."
      ],
      achUnlocked: "ACHIEVEMENT UNLOCKED",
      ach: {
        start: "Pressed Start", met: "Met Browzilla", story: "Heard the whole story", player: "Read the character sheet",
        games: "Peeked at the save files", contact: "Found the mailbox", stars: "Star collector", poke: "Certified playtester",
        konami: "Old-school gamer", mail: "Quest accepted!"
      },
      star: (n) => `Star ${n}/5!`,
      soundOn: "Sound on", soundOff: "Sound off",
      langLabel: "Türkçe'ye geç", hiddenStar: "Hidden star"
    },
    tr: {
      dialogue: [
        "Aa! Bir ziyaretçi. Merhaba, ben Browzilla.",
        "Şehirleri ezip geçmem. Sen oynarken yanına oturur, izlerim.",
        "Bir şey eğlenceliyse kaşım gevşer.",
        "Bir şey kafa karıştırıcı, hantal ya da biraz sıkıcıysa… kaşım havaya kalkar. 🤨",
        "Bu stüdyodaki her fikir Kaş Testi'nden geçmek zorunda. Kaşımı kaldırırsam, çizim masasına dönülür.",
        "Bütün sır bu. Şimdi git insanımla tanış! ▶"
      ],
      poke: ["Merhaba! 👋", "Hmm… bu yeterince eğlenceli mi? 🤨", "Hihi, gıdıklanıyorum.", "Kaş: aktif.", "Tamam tamam, uyandım!", "Yine mi? Sen test oyuncususun, değil mi?"],
      hints: [
        "Psst… bu sayfada 5 altın yıldız saklı. ★",
        "Yukarıdaki kocaman yüzüme dokunmayı dene.",
        "Eski toprak oyuncu musun? Dene: ↑ ↑ ↓ ↓ ← → ← → B A",
        "Gezdiğin her seviye XP barını doldurur.",
        "En altta merhaba de. Mailleri gerçekten okuyorum."
      ],
      achUnlocked: "BAŞARIM AÇILDI",
      ach: {
        start: "Start'a bastın", met: "Browzilla ile tanıştın", story: "Tüm hikayeyi dinledin", player: "Karakter kartını okudun",
        games: "Kayıt dosyalarına göz attın", contact: "Posta kutusunu buldun", stars: "Yıldız koleksiyoncusu", poke: "Sertifikalı test oyuncusu",
        konami: "Eski toprak oyuncu", mail: "Görev kabul edildi!"
      },
      star: (n) => `Yıldız ${n}/5!`,
      soundOn: "Ses açık", soundOff: "Ses kapalı",
      langLabel: "Switch to English", hiddenStar: "Gizli yıldız"
    }
  };

  const ACH_ICON = { start: "🎮", met: "👋", story: "📜", player: "🧾", games: "💾", contact: "📮", stars: "🌟", poke: "🤨", konami: "🕹️", mail: "✉️" };

  /* ================= STATE ================= */
  const store = {
    get(k, d) { try { const v = localStorage.getItem("bz-" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("bz-" + k, JSON.stringify(v)); } catch (e) {} }
  };
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lang = store.get("lang", (navigator.language || "").toLowerCase().startsWith("tr") ? "tr" : "en");
  let soundOn = store.get("sound", true);
  const unlocked = new Set(store.get("ach", []));
  const stars = new Set(store.get("stars", []));
  const $ = (s) => document.querySelector(s);
  const G = () => GAME[lang];

  /* ================= SOUND (tiny chiptune blips) ================= */
  let ctx;
  function beep(notes, type = "square", dur = 0.08, vol = 0.05) {
    if (!soundOn) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      let t = ctx.currentTime;
      notes.forEach((f) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur);
        t += dur * 0.9;
      });
    } catch (e) {}
  }
  const sfx = {
    blip: () => beep([660], "square", 0.05, 0.03),
    start: () => beep([523, 659, 784, 1047], "square", 0.09),
    star: () => beep([988, 1319], "square", 0.08),
    ach: () => beep([784, 988, 1175, 1568], "triangle", 0.11, 0.07),
    poke: () => beep([330, 440], "sine", 0.08, 0.08)
  };

  /* ================= I18N ================= */
  const nodes = document.querySelectorAll("[data-i18n]");
  const EN = {};
  nodes.forEach((el) => { EN[el.dataset.i18n] = el.innerHTML; });
  const t = (k) => (lang === "tr" ? TR[k] : EN[k]) || EN[k] || k;

  function applyLang() {
    nodes.forEach((el) => { const v = t(el.dataset.i18n); if (v) el.innerHTML = v; });
    document.documentElement.lang = lang;
    const b = $("#langToggle");
    b.textContent = lang === "tr" ? "EN" : "TR";
    b.setAttribute("aria-label", G().langLabel);
    document.querySelectorAll(".star").forEach((s) => s.setAttribute("aria-label", G().hiddenStar));
    renderTranscript(); renderDialogue(true); updateLevel(true);
  }
  $("#langToggle").addEventListener("click", () => { lang = lang === "tr" ? "en" : "tr"; store.set("lang", lang); sfx.blip(); applyLang(); });

  function renderSound() {
    const b = $("#soundToggle");
    b.textContent = soundOn ? "🔊" : "🔈";
    b.setAttribute("aria-pressed", String(soundOn));
    b.setAttribute("aria-label", soundOn ? G().soundOn : G().soundOff);
  }
  $("#soundToggle").addEventListener("click", () => { soundOn = !soundOn; store.set("sound", soundOn); renderSound(); sfx.blip(); });

  /* ================= ACHIEVEMENTS ================= */
  function toast(icon, small, title) {
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<span class="toast__icon" aria-hidden="true">${icon}</span><span><span class="toast__small pix">${small}</span><span class="toast__title">${title}</span></span>`;
    const box = $("#toasts");
    box.appendChild(el);
    while (box.children.length > 2) box.firstElementChild.remove();
    setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 400); }, 3200);
  }
  function unlock(id) {
    if (unlocked.has(id)) return;
    unlocked.add(id); store.set("ach", [...unlocked]);
    $("#achCount").textContent = unlocked.size;
    $(".hud").classList.remove("bump"); void $(".hud").offsetWidth; $(".hud").classList.add("bump");
    sfx.ach();
    toast(ACH_ICON[id] || "🏆", G().achUnlocked, G().ach[id]);
  }
  $("#achCount").textContent = unlocked.size;

  /* ================= PRESS START ================= */
  function pressStart() { sfx.start(); unlock("start"); $("#story").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); }
  $("#pressStart").addEventListener("click", pressStart);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && window.scrollY < 200 && document.activeElement === document.body) pressStart();
  });

  /* ================= HERO POKE ================= */
  let pokes = 0, speechTimer;
  $("#heroFace").addEventListener("click", () => {
    const face = $("#heroFace"), sp = $("#heroSpeech"), lines = G().poke;
    sp.textContent = lines[pokes % lines.length];
    sp.classList.add("show");
    face.classList.remove("squish"); void face.offsetWidth; face.classList.add("squish");
    sfx.poke();
    pokes++;
    if (pokes === 7) unlock("poke");
    clearTimeout(speechTimer);
    speechTimer = setTimeout(() => sp.classList.remove("show"), 1800);
  });

  /* ================= DIALOGUE ================= */
  let dlgIndex = 0, typing;
  function renderTranscript() {
    $("#dlgTranscript").innerHTML = G().dialogue.map((l) => `<li>${l}</li>`).join("");
  }
  function renderDialogue(instant) {
    const lines = G().dialogue, line = lines[dlgIndex], el = $("#dlgText");
    clearInterval(typing);
    $("#dlgDots").innerHTML = lines.map((_, i) => `<i class="${i <= dlgIndex ? "on" : ""}"></i>`).join("");
    const last = dlgIndex === lines.length - 1;
    $("#dlgNext").textContent = last
      ? (lang === "tr" ? "Tekrar" : "Replay") + " ↺"
      : (lang === "tr" ? "İleri" : "Next") + " ▼";
    $("#dlgPortrait").classList.toggle("raise", line.includes("🤨"));
    if (instant || reduceMotion) { el.textContent = line; return; }
    const chars = [...line]; let i = 0; el.textContent = "";
    typing = setInterval(() => {
      el.textContent += chars[i++] || "";
      if (i % 3 === 0) beep([520 + Math.random() * 120], "square", 0.03, 0.015);
      if (i >= chars.length) clearInterval(typing);
    }, 24);
  }
  $("#dlgNext").addEventListener("click", () => {
    const lines = G().dialogue, el = $("#dlgText");
    // first click finishes typing, second advances
    if (el.textContent.length < lines[dlgIndex].length) { clearInterval(typing); el.textContent = lines[dlgIndex]; return; }
    sfx.blip();
    dlgIndex = (dlgIndex + 1) % lines.length;
    if (dlgIndex === lines.length - 1) unlock("story");
    renderDialogue(false);
  });

  /* ================= STARS ================= */
  function renderStars() { $("#starCount").textContent = `${stars.size}/5`; }
  document.querySelectorAll(".star").forEach((s) => {
    if (stars.has(s.dataset.star)) s.remove();
    else s.addEventListener("click", () => {
      stars.add(s.dataset.star); store.set("stars", [...stars]);
      s.classList.add("got"); setTimeout(() => s.remove(), 600);
      sfx.star(); renderStars();
      if (stars.size === 5) { unlock("stars"); confetti(); }
      else toast("★", "", G().star(stars.size));
    });
  });
  renderStars();

  /* ================= LEVELS / XP ================= */
  const levels = [...document.querySelectorAll("[data-level]")];
  const levelAch = { 2: "met", 3: "player", 5: "games", 6: "contact" };
  let currentLevel = 1, started = false;
  function updateLevel(force) {
    const y = window.scrollY + window.innerHeight * 0.45;
    let lv = 1;
    levels.forEach((s) => { if (s.offsetTop <= y) lv = +s.dataset.level; });
    if (lv !== currentLevel || force) {
      currentLevel = lv;
      $("#hudLevel").textContent = lv;
      const n = $("#hudLevelName"); n.dataset.i18n = "lv." + lv; n.innerHTML = t("lv." + lv);
      if (started && levelAch[lv]) unlock(levelAch[lv]);
      if (lv >= 3) $(".sheet").classList.add("on");
    }
    const max = document.documentElement.scrollHeight - window.innerHeight;
    $("#xpFill").style.width = (max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0) + "%";
  }
  window.addEventListener("scroll", () => { started = true; updateLevel(false); }, { passive: true });
  window.addEventListener("resize", () => updateLevel(true));

  /* ================= BUDDY HINTS ================= */
  let hintI = 0, hintTimer;
  $("#buddy").addEventListener("click", () => {
    const b = $("#buddyBubble");
    b.textContent = G().hints[hintI++ % G().hints.length];
    b.hidden = false; sfx.poke();
    clearTimeout(hintTimer); hintTimer = setTimeout(() => (b.hidden = true), 4500);
  });

  /* ================= MAIL QUEST ================= */
  $("#mailBtn").addEventListener("click", () => unlock("mail"));

  /* ================= KONAMI ================= */
  const code = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let k = 0;
  document.addEventListener("keydown", (e) => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    k = key === code[k] ? k + 1 : key === code[0] ? 1 : 0;
    if (k === code.length) { k = 0; unlock("konami"); confetti(); }
  });

  /* ================= CONFETTI ================= */
  function confetti() {
    if (reduceMotion) return;
    const colors = ["#FFBB66", "#FFD24A", "#BFE0A3", "#9F7BE6", "#FFF8EE", "#F6A6A0"];
    for (let i = 0; i < 70; i++) {
      const c = document.createElement("span");
      c.className = "confetti";
      c.style.left = Math.random() * 100 + "vw";
      c.style.background = colors[i % colors.length];
      c.style.animationDuration = 1.8 + Math.random() * 1.6 + "s";
      c.style.animationDelay = Math.random() * 0.4 + "s";
      c.style.borderRadius = i % 3 ? "2px" : "50%";
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 4000);
    }
  }

  /* ================= INIT ================= */
  $("#year").textContent = new Date().getFullYear();
  renderSound();
  applyLang();
})();
