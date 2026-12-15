# Akustik Armor

Website statis **Akustik Armor by Ningrat Selaras Acoustica**, supplier material peredam suara & akustik.

- Sementara: https://armor.ningratselarasacoustica.com
- Nanti: https://armorakustik.com

## Struktur

```
index.html                  Beranda
glass-wool-panel/           ARMOR Glass Wool & Fiberglass Panel
acoustic-ceiling-tiles/     ARMOR Acoustic Ceiling Tiles
cloud-panel/                ARMOR Cloud Panel (Circle, Square, Hexagon)
baffle/                     ARMOR Rectangular & Wave Baffle
fabric-wall-panel/          ARMOR Fabric Wrapped Wall Panel
sandwich-panel/             ARMOR Plus+ & ARMOR Ultra
silent-box/ silent-booth/ phone-booth/   Booth kedap suara
insulasi-peredam/           Rockwool & Glasswool
panel-akustik/              Panel akustik dinding
plafon-akustik/             Plafon akustik
material-studio/            Diffuser, bass trap & foam
material-kedap-suara/       Pintu peredam, seal, papan, peredam getaran
tentang/  kontak/  404.html
assets/css/style.css        Tampilan
assets/img/                 Foto proyek NSA (webp)
assets/img/armor/           Foto produk dari katalog ARMOR 2026
assets/logo/                Logo ARMOR (dari e-catalogue 2026): armor-logo.png, armor-logo-putih.png, armor-emblem.png
_build/content.mjs          Teks umum, kontak & material lain
_build/booths.mjs           Silent Box, Silent Booth, Phone Booth
_build/products.mjs         Produk ARMOR (dari katalog 2026), ketentuan order, 6 pilar
_build/build.mjs            Generator HTML
```

## Mengubah isi

1. Edit teks di `_build/content.mjs` (atau layout di `_build/build.mjs`).
2. Generate ulang HTML:
   ```bash
   node _build/build.mjs
   ```
3. Commit & push ke `main`. Hostinger otomatis deploy ulang.

## Pindah ke armorakustik.com

Generate ulang dengan domain baru (canonical, sitemap & meta ikut berubah):

```bash
SITE_URL=https://armorakustik.com node _build/build.mjs
```

Lalu ubah default `url` di `_build/content.mjs` agar build berikutnya tetap memakai domain baru.
