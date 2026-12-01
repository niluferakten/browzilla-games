// Browzilla Games: EN/TR switch. English lives in index.html.
(function () {
  "use strict";
  const TR = {
    title: "İstanbul'da tek kişilik bir oyun stüdyosu.",
    intro: "Ben Nilüfer. 7 yılı aşkın süredir UX'te çalışıyorum, bunun önemli bir kısmı oyunlarda geçti: oyun testleri yapıp oyuncuların takıldığı yerleri düzelttim. Browzilla, kendi oyunlarımı yaptığım yer. Tasarımı ben yapıyorum; kod ve 3D'de AI'dan destek alıyorum.",
    brow: "İsim nereden geliyor: Browzilla stüdyonun maskotu. Bir oyunda kafa karıştıran ya da sıkıcı bir şey varsa kaşı kalkar, o kısım baştan yapılır.",
    games: "Oyunlar",
    dev: "Geliştiriliyor",
    proto: "Prototip",
    g1: "Bir orman ruhu, sürekli büyüyen bir bahçeye bakıyor; komşular da durmadan iyilik istiyor.",
    g2: "Müşterileri sadece gece yarısından sonra gelen bir fırını işletiyorsun.",
    g3t: "Üçüncü oyun",
    soon: "Henüz duyurulmadı",
    working: "İsimler geçici. Detaylar değişecek.",
    contact: "İletişim",
    contactp: "Basın, yayıncılar, test oyuncuları, diğer geliştiriciler:"
  };

  const nodes = document.querySelectorAll("[data-i18n]");
  const EN = {};
  nodes.forEach((el) => { EN[el.dataset.i18n] = el.textContent; });
  const btn = document.getElementById("langToggle");

  function apply(lang) {
    const dict = lang === "tr" ? TR : EN;
    nodes.forEach((el) => { const v = dict[el.dataset.i18n]; if (v) el.textContent = v; });
    document.documentElement.lang = lang;
    btn.textContent = lang === "tr" ? "EN" : "TR";
    btn.setAttribute("aria-label", lang === "tr" ? "Switch to English" : "Türkçe'ye geç");
    try { localStorage.setItem("bz-lang", lang); } catch (e) {}
  }

  let lang = "en";
  try {
    lang = localStorage.getItem("bz-lang") ||
      ((navigator.language || "").toLowerCase().startsWith("tr") ? "tr" : "en");
  } catch (e) {}
  if (lang === "tr") apply("tr");
  btn.addEventListener("click", () => apply(document.documentElement.lang === "tr" ? "en" : "tr"));

  const logo = document.getElementById("logo");
  logo.addEventListener("click", () => {
    logo.classList.remove("raise"); void logo.offsetWidth; logo.classList.add("raise");
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
