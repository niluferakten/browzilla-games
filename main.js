// Browzilla Games — tiny EN/TR switch. English text lives in index.html; Turkish lives here.
(function () {
  const tr = {
    "nav.story": "Hikaye",
    "nav.games": "Oyunlar",
    "nav.contact": "Merhaba de",
    "hero.tag": "minicik bir indie stüdyo",
    "hero.title": "Küçük dünyalar.<br>Sıcak kalpler.<br>Kocaman bir kaş.",
    "hero.lead": "Browzilla Games; elinde gamepad'le büyümüş ve iyi bir oyunun sarılmak gibi hissettirebileceğine hâlâ inanan insanlar için sıcacık, özenli oyunlar yapar.",
    "hero.cta1": "Oyunlara göz at",
    "hero.cta2": "Browzilla ile tanış",
    "story.title": "Browzilla kim?",
    "story.p1": "Browzilla küçük, yuvarlak, çok meraklı ve kocaman tek kaşı olan bir yaratık. Şehirleri ezip geçmez. Sen oynarken sessizce yanına oturur ve izler.",
    "story.p2": "Bir şey eğlenceliyse kaşı gevşer. Bir şey kafa karıştırıcı, hantal ya da biraz sıkıcıysa… <strong>kaş havaya kalkar.</strong> 🤨",
    "story.p3": "Bu stüdyodaki her fikir <strong>Kaş Testi</strong>'nden geçmek zorunda. Browzilla kaşını kaldırırsa, çizim masasına geri döneriz. Bütün sır bu.",
    "human.title": "…ve arkasındaki insan",
    "human.p1": "Merhaba! Ben solo bir indie geliştirici ve profesyonel bir oyun, oyunlaştırma ve UX tasarımcısıyım. Kendimi bildim bileli PC ve konsolda oyun oynuyorum — oyun tasarımı benim düşünme biçimim.",
    "human.p2": "Dünyaları, sistemleri, hissi ve her küçük etkileşimi ben tasarlıyorum. Kod ve 3D asset tarafında yapay zekâ araçları ekibim gibi çalışıyor — böylece tek kişilik bir stüdyo seri üretim değil, el emeği hissettiren oyunlar yapabiliyor.",
    "chip.1": "Oyun tasarımı",
    "chip.2": "Oyunlaştırma",
    "chip.3": "UX tasarımı",
    "chip.4": "Ömürlük oyuncu",
    "chip.5": "AI destekli geliştirme",
    "what.title": "Ne yapıyoruz",
    "what.1.t": "Önce huzur",
    "what.1.d": "Uzun bir günün ardından içine gömülebileceğin oyunlar. Az stres, bol tatlılık.",
    "what.2.t": "Özenle tasarlanmış",
    "what.2.d": "Net ve nazik UX. Merakı cezalandırmayan, ödüllendiren sistemler.",
    "what.3.t": "Kaş testli",
    "what.3.d": "Her mekanik, her menü, her an yayına çıkmadan önce Browzilla bakışından geçer.",
    "games.title": "Oyunlar",
    "games.lead": "Kazanda kaynıyorlar. İsimler ve detaylar değişebilir!",
    "badge.dev": "Geliştiriliyor",
    "badge.proto": "Prototip",
    "badge.secret": "Çok gizli",
    "game.1": "Minik bir orman ruhu, kocaman bir bahçe ve biraz yardıma ihtiyacı olan komşular.",
    "game.2": "Sadece gece yarısından sonra ortaya çıkan yaratıklar için ekmek pişir.",
    "game.3.t": "Sıcacık bir şey…",
    "game.3": "Browzilla'nın kaşı hâlâ karar veriyor. Şşş.",
    "game.3.p": "Bir gün gelecek",
    "contact.title": "Merhaba de!",
    "contact.lead": "Basın, yayıncılar, test oyuncuları, geliştirici dostlar ya da sadece tatlı bir el sallama — Browzilla mektup almaya bayılır.",
    "soon": "yakında",
    "footer": "çay, merak ve bir kalkık kaşla yapıldı"
  };

  const nodes = document.querySelectorAll("[data-i18n]");
  const en = {};
  nodes.forEach((el) => { en[el.dataset.i18n] = el.innerHTML; });

  const btn = document.getElementById("langToggle");

  function apply(lang) {
    const dict = lang === "tr" ? tr : en;
    nodes.forEach((el) => {
      const v = dict[el.dataset.i18n];
      if (v) el.innerHTML = v;
    });
    document.documentElement.lang = lang;
    btn.textContent = lang === "tr" ? "EN" : "TR";
    btn.setAttribute("aria-label", lang === "tr" ? "Switch to English" : "Türkçe'ye geç");
    try { localStorage.setItem("bz-lang", lang); } catch (e) {}
  }

  let initial = "en";
  try {
    initial = localStorage.getItem("bz-lang") ||
      ((navigator.language || "").toLowerCase().startsWith("tr") ? "tr" : "en");
  } catch (e) {}
  if (initial === "tr") apply("tr");

  btn.addEventListener("click", () => apply(document.documentElement.lang === "tr" ? "en" : "tr"));

  document.getElementById("year").textContent = new Date().getFullYear();
})();
