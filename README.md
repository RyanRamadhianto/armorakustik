# Akustik Armor

Website statis **Akustik Armor by Ningrat Selaras Acoustica**, supplier material peredam suara & akustik.

- Sementara: https://armor.ningratselarasacoustica.com
- Nanti: https://armorakustik.com

## Struktur

```
index.html                  Beranda
insulasi-peredam/           Rockwool & Glasswool
panel-akustik/              Panel akustik dinding
plafon-akustik/             Plafon akustik
material-studio/            Diffuser, bass trap & foam
material-kedap-suara/       Pintu peredam, seal, papan, peredam getaran
tentang/  kontak/  404.html
assets/css/style.css        Tampilan
assets/img/                 Foto proyek NSA (webp)
assets/logo/                Logo Akustik Armor
_build/content.mjs          SEMUA teks halaman (edit di sini)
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
