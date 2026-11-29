# Browzilla Games — website

Static, game-flavored studio site for **browzillagames.com**. No build step, no server:
plain HTML + CSS + one JS file.

```
index.html   page content (English text)
main.js      game layer (HUD, XP, stars, achievements, dialogue, Konami code) + Turkish text
styles.css   colors taken from the logo (lavender / peach / brown)
assets/      logo, favicon, social share image (og-image.jpg, 1200x630)
```

## Canlıya alma: GitHub Pages (ücretsiz)

Alan adı: Google Domains'ten alındı, şimdi **Squarespace Domains**'te (domains.squarespace.com, Google hesabıyla giriş).

**GitHub tarafı**
1. Repo → Settings → General → Danger Zone → **Change visibility → Public**.
2. Settings → **Pages** → Source: *Deploy from a branch* → Branch: `main`, Folder: `/ (root)` → Save.
3. Custom domain: `browzillagames.com` (CNAME dosyası repoda zaten var).
4. DNS oturunca **Enforce HTTPS** işaretle.

**Squarespace Domains → browzillagames.com → DNS → DNS Settings**
- Web sitesi için olan Squarespace varsayılan kayıtlarını sil (A kayıtları `198.185.159.x` / `198.49.23.x`, `www` → `ext-cust.squarespace.com`).
- **MX ve e-posta ile ilgili TXT kayıtlarına DOKUNMA** — hello@browzillagames.com bunlarla çalışıyor.
- Ekle:

| Host | Tür | Değer |
|---|---|---|
| @ | A | 185.199.108.153 |
| @ | A | 185.199.109.153 |
| @ | A | 185.199.110.153 |
| @ | A | 185.199.111.153 |
| www | CNAME | niluferakten.github.io |

DNS'in yayılması genelde 1 saatten az, en fazla 24 saat sürer.

### Güncelleme akışı
Claude ile değişikliği konuş → Claude commit + push yapar → GitHub Pages ~1 dakikada yayınlar.

## Yer tutucular
- Oyun kayıt dosyaları (`#games`): Project Mossling, Night Bakery, "???" — dummy.
- LinkedIn şirket linki: sayfa açılınca gerçek URL ile değiştir. Steam/Discord: "soon".
- Karakter kartındaki 🎮 avatar: istersen fotoğraf ya da illüstrasyonla değiştir.
