# Browzilla Games — website

Static, game-flavored studio site for **browzillagames.com**. No build step, no server:
plain HTML + CSS + one JS file.

```
index.html   page content (English text)
main.js      game layer (HUD, XP, stars, achievements, dialogue, Konami code) + Turkish text
styles.css   colors taken from the logo (lavender / peach / brown)
assets/      logo, favicon, social share image (og-image.jpg, 1200x630)
```

## Canlıya alma: Cloudflare Pages (ücretsiz, sunucu gerekmez)

Repo gizli olduğu için ücretsiz GitHub Pages çalışmaz. Cloudflare Pages gizli repoyla da çalışır
ve her `git push` sonrası siteyi ~1 dakikada kendiliğinden günceller.

1. https://dash.cloudflare.com → ücretsiz hesap aç.
2. **Workers & Pages → Create → Pages → Connect to Git** → GitHub'ı bağla → `browzilla-games` reposunu seç.
3. Ayarlar: Production branch = `main` (ya da şimdilik `claude/intelligent-galileo-gijuem`),
   Framework preset = **None**, Build command = *boş*, Build output directory = `/`.
4. **Save and Deploy** → `browzilla-games.pages.dev` adresinde site açılır.
5. **Custom domains → Set up a custom domain** → `browzillagames.com` (ve `www.browzillagames.com`).
   Cloudflare sana DNS kayıtlarını / nameserver'ları gösterir; alan adını aldığın firmanın panelinde güncelle.

### Güncelleme akışı
Claude ile değişikliği konuş → Claude commit + push yapar → Cloudflare otomatik yayınlar.

## Yer tutucular
- Oyun kayıt dosyaları (`#games`): Project Mossling, Night Bakery, "???" — dummy.
- LinkedIn şirket linki: sayfa açılınca gerçek URL ile değiştir. Steam/Discord: "soon".
- Karakter kartındaki 🎮 avatar: istersen fotoğraf ya da illüstrasyonla değiştir.
