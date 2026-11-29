# Browzilla Games — website

Static placeholder site for **browzillagames.com**. No build step: plain HTML + CSS + a tiny JS EN/TR switch.

```
index.html   page content (English text)
main.js      Turkish translations + language toggle
styles.css   colors taken from the logo (lavender / peach / brown)
assets/      logo, favicon, social share image (og-image.jpg, 1200x630)
CNAME        custom domain for GitHub Pages
```

## Yayına alma (GitHub Pages, ücretsiz)

1. GitHub → repo **Settings → Pages** → Source: *Deploy from a branch*, branch: `main`, folder: `/ (root)`.
2. Alan adını aldığın firmanın DNS panelinde:
   - `A` kayıtları (`@`): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` kaydı (`www`): `niluferakten.github.io`
3. Settings → Pages → Custom domain: `browzillagames.com` → DNS oturunca **Enforce HTTPS** işaretle.

## Düzenlenecek yer tutucular

- Oyun kartları (`#games`): Project Mossling, Night Bakery, "Something cozy…" — hepsi dummy.
- `hello@browzillagames.com`: alan adı firmandan e-posta yönlendirmesi kur (ya da Zoho/Google Workspace).
- LinkedIn linki: sayfa açılınca gerçek URL ile değiştir. Steam/Discord linkleri şimdilik "soon".
- İstersen "…and the human behind it" kartına adını ekle.
