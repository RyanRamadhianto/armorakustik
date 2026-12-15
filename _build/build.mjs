// Generator halaman statis Akustik Armor.
// Jalankan dari root repo:  node _build/build.mjs
// Ganti domain:            SITE_URL=https://armorakustik.com node _build/build.mjs
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const cssVer = createHash("md5").update(readFileSync("assets/css/style.css")).digest("hex").slice(0, 8);
import { site, stats, clients, steps, materials, icons } from "./content.mjs";
import { products, terms, pillars, certs, values } from "./products.mjs";
import { booths } from "./booths.mjs";
const allPages = [...products, ...booths, ...materials];

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const strip = (s) => s.replace(/<[^>]+>/g, "");
const wa = (text) => `https://wa.me/${site.wa}?text=${encodeURIComponent(text)}`;
const img = (name, alt, attrs = "") =>
  `<img src="/assets/img/${name}.webp" alt="${esc(alt)}" loading="lazy" decoding="async" ${attrs}>`;
const imgC = (name, alt, contain, attrs = "") => img(name, alt, (contain ? 'class="contain" ' : "") + attrs);
const icon = (k) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k] || icons.layers}</svg>`;
const waIcon =
  '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20.5 3.5A11.8 11.8 0 0012 0C5.4 0 .1 5.3.1 11.9c0 2.1.6 4.1 1.6 5.9L0 24l6.4-1.7a11.9 11.9 0 005.6 1.4h.1c6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.5-8.3zM12 21.7a9.8 9.8 0 01-5-1.4l-.4-.2-3.8 1 1-3.7-.2-.4a9.9 9.9 0 01-1.5-5.2C2.1 6.4 6.5 2 12 2a9.9 9.9 0 019.9 9.9c0 5.5-4.4 9.8-9.9 9.8zm5.4-7.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-1 1.2-.4.2-.7.1a8 8 0 01-2.4-1.5 9 9 0 01-1.6-2c-.2-.3 0-.5.1-.6l.5-.5.3-.5v-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 00-.8.4 3.3 3.3 0 00-1 2.5 5.8 5.8 0 001.2 3.1 13.3 13.3 0 005.1 4.5c.7.3 1.3.5 1.7.6a4.2 4.2 0 001.9.1c.6-.1 1.8-.7 2-1.4s.3-1.3.2-1.4l-.6-.4z"/></svg>';

const defaultWa = "Halo Akustik Armor, saya ingin minta rekomendasi dan harga material peredam suara.";

// ---------- Layout ----------
function layout({ path, title, description, body, current, schema = [] }) {
  const canonical = site.url + path;
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Store",
      name: site.name,
      description: site.tagline,
      url: site.url + "/",
      logo: site.url + "/assets/logo/armor-logo.png",
      image: site.url + "/assets/og-image.jpg",
      telephone: site.phone,
      email: site.email,
      parentOrganization: { "@type": "Organization", name: site.parent.name, url: site.parent.url },
      geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
      hasMap: site.mapShare,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Kp. Parungdengdek, RT 003/010, Desa Wanaherang",
        addressLocality: "Gunungputri, Kab. Bogor",
        addressRegion: "Jawa Barat",
        postalCode: "16965",
        addressCountry: "ID",
      },
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "16:00" },
      ],
    },
    ...schema,
  ];
  const li = (m) => `<li><a href="/${m.slug}/"${current === m.slug ? ' aria-current="page"' : ""}>${esc(m.menu)}</a></li>`;
  const navProducts = products.map(li).join("");
  const navItems = materials.map(li).join("");
  const navBooths = booths.map(li).join("");
  const cur = (k) => (current === k ? ' aria-current="page"' : "");
  return `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site.url}/assets/og-image.jpg">
<meta property="og:locale" content="id_ID">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1c1c1c">
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="apple-touch-icon" href="/assets/logo/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500;600;700&family=Nunito+Sans:opsz,wght@6..12,400;6..12,600;6..12,700;6..12,800&family=Crimson+Pro:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/style.css?v=${cssVer}">
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body>
<header class="site-header">
  <div class="wrap nav">
    <a class="brand" href="/" aria-label="Akustik Armor — beranda"><img src="/assets/logo/armor-logo.png" alt="ARMOR — Thermal Insulation, Noise Insulation" width="1200" height="472"></a>
    <button class="burger" aria-label="Buka menu" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button>
    <ul class="menu" id="menu">
      <li><a href="/"${cur("home")}>Beranda</a></li>
      <li class="has-sub"><a href="/#produk-armor">Produk ARMOR</a><ul class="sub">${navProducts}</ul></li>
      <li class="has-sub"><a href="/#booth">Booth</a><ul class="sub">${navBooths}</ul></li>
      <li class="has-sub"><a href="/#material">Material Lain</a><ul class="sub">${navItems}</ul></li>
      <li><a href="/#ketentuan">Ketentuan</a></li>
      <li><a href="/tentang/"${cur("tentang")}>Tentang</a></li>
      <li><a href="/kontak/"${cur("kontak")}>Kontak</a></li>
      <li><a class="btn btn-wa nav-cta" href="${wa(defaultWa)}" target="_blank" rel="noopener">${waIcon}Minta Harga</a></li>
    </ul>
  </div>
</header>
<main>
${body}
</main>
<footer class="site-footer">
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <img src="/assets/logo/armor-logo-putih.png" alt="ARMOR" width="1200" height="472" loading="lazy">
        <p>Supplier material peredam suara dan akustik dari tim <a href="${site.parent.url}" target="_blank" rel="noopener">Ningrat Selaras Acoustica</a>. Panel, plafon dan baffle akustik ARMOR bersertifikat CE, plus rekomendasi teknis gratis.</p>
      </div>
      <div>
        <h4>Produk ARMOR</h4>
        <ul>${products.map((m) => `<li><a href="/${m.slug}/">${esc(m.menu)}</a></li>`).join("")}</ul>
        <h4 style="margin-top:22px">Booth</h4>
        <ul>${booths.map((m) => `<li><a href="/${m.slug}/">${esc(m.menu)}</a></li>`).join("")}</ul>
        <h4 style="margin-top:22px">Material lain</h4>
        <ul>${materials.map((m) => `<li><a href="/${m.slug}/">${esc(m.menu)}</a></li>`).join("")}</ul>
      </div>
      <div>
        <h4>Perusahaan</h4>
        <ul>
          <li><a href="/tentang/">Tentang Akustik Armor</a></li>
          <li><a href="/kontak/">Kontak</a></li>
          <li><a href="${site.parent.url}" target="_blank" rel="noopener">Jasa pasang (NSA)</a></li>
          <li><a href="${site.parent.url}/portofolio/" target="_blank" rel="noopener">Portofolio proyek</a></li>
        </ul>
      </div>
      <div>
        <h4>Hubungi</h4>
        <ul>
          <li><a href="${wa(defaultWa)}" target="_blank" rel="noopener">WhatsApp ${site.phone}</a></li>
          <li><a href="mailto:${site.email}">${site.email}</a></li>
          <li>${site.hours.join("<br>")}</li>
          <li><a href="${site.mapShare}" target="_blank" rel="noopener">${site.address}<br><b style="color:#fff">Lihat di Google Maps →</b></a></li>
        </ul>
      </div>
    </div>
    <div class="copy"><span>© ${new Date().getFullYear()} Akustik Armor by ${site.parent.name}</span><span>Supplier material peredam suara & akustik</span></div>
  </div>
</footer>
<a class="wa-float" href="${wa(defaultWa)}" target="_blank" rel="noopener" aria-label="Chat WhatsApp Akustik Armor">${waIcon}</a>
<script>
const b=document.querySelector('.burger'),m=document.getElementById('menu');
b.addEventListener('click',()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
</script>
</body>
</html>
`;
}

// ---------- Blok yang dipakai ulang ----------
const statsBlock = () =>
  `<div class="stats"><div class="wrap">${stats.map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join("")}</div></div>`;

const stepsBlock = (title = "Pesan material dalam 4 langkah") => `
<section class="alt">
  <div class="wrap">
    <div class="head center"><span class="eyebrow">Cara pesan</span><h2>${title}</h2></div>
    <div class="grid g4 steps">${steps.map(([t, d]) => `<div class="step"><h3>${t}</h3><p>${d}</p></div>`).join("")}</div>
  </div>
</section>`;

const clientsBlock = () => `
<section>
  <div class="wrap center">
    <span class="eyebrow">Dipercaya</span>
    <h2>Material yang sama dengan proyek tim NSA untuk</h2>
    <p class="lead">Dari pabrik dan kantor korporasi sampai hotel dan instansi pemerintah.</p>
    <div class="clients" style="margin-top:28px">${clients.map((c) => `<span>${c}</span>`).join("")}</div>
  </div>
</section>`;

const galleryBlock = (items, title = "Dipakai di proyek nyata, bukan foto stok", lead = "Foto proyek yang dikerjakan tim Ningrat Selaras Acoustica.", contain = false) => `
<section class="dark">
  <div class="wrap">
    <div class="head"><span class="eyebrow">Bukti lapangan</span><h2>${title}</h2><p class="lead">${lead}</p></div>
    <div class="gallery">${items.map(([f, c]) => `<figure>${imgC(f, c, contain)}<figcaption>${esc(c)}</figcaption></figure>`).join("")}</div>
  </div>
</section>`;

const termsBlock = (cls = "") => `
<section class="${cls}" id="ketentuan">
  <div class="wrap split">
    <div>
      <span class="eyebrow">Ketentuan pemesanan</span>
      <h2>Ketentuan pemesanan produk ARMOR</h2>
      <div class="table-wrap"><table><tbody>${terms.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</tbody></table></div>
      <p class="note">Sesuai ARMOR Acoustic Product Catalogue 2026. Harga dan estimasi kirim ke lokasi Anda dicantumkan di penawaran tertulis.</p>
      <div class="btn-row" style="margin-top:18px"><a class="btn btn-wa" href="${wa(defaultWa)}" target="_blank" rel="noopener">${waIcon}Minta penawaran</a></div>
    </div>
    <div class="media-first">${img("armor/pengiriman-kontainer", "Pengiriman panel akustik ARMOR dengan kontainer")}</div>
  </div>
</section>`;

const valuesBlock = () => `<div class="values"><div class="wrap">${values.map(([k, t, d]) => `<div class="value">${icon(k)}<div><b>${t}</b><span>${d}</span></div></div>`).join("")}</div></div>`;

const certsBlock = () => `<div class="certs"><div class="wrap">${certs.map((c) => `<span>${esc(c)}</span>`).join("")}</div></div>`;

const pillarsBlock = () => `
<section class="dark">
  <div class="wrap">
    <div class="head"><span class="eyebrow">The 6 Pillars</span><h2>Enam alasan produk ARMOR dipakai arsitek & kontraktor</h2><p class="lead">Lebih dari dua dekade pengalaman manufaktur panel dan plafon akustik.</p></div>
    <div class="grid g3">${pillars.map(([k, t, d]) => `<div class="card"><div class="icon">${icon(k)}</div><h3>${t}</h3><p>${d}</p></div>`).join("")}</div>
  </div>
</section>`;

const faqBlock = (faq) => `
<section class="alt">
  <div class="wrap">
    <div class="head center"><span class="eyebrow">FAQ</span><h2>Pertanyaan yang sering ditanyakan</h2></div>
    <div class="faq">${faq.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
  </div>
</section>`;

const faqSchema = (faq) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

const ctaBlock = (title, text, waText) => `
<section class="cta">
  <div class="wrap">
    <div>
      <span class="eyebrow" style="color:var(--gold)">Rekomendasi gratis</span>
      <h2>${title}</h2>
      <p class="lead">${text}</p>
      <div class="btn-row"><a class="btn btn-wa" href="${wa(waText)}" target="_blank" rel="noopener">${waIcon}Chat & minta harga</a><a class="btn btn-ghost" href="tel:+6285718062597">Telepon ${site.phone}</a></div>
      <p class="reassure">Konsultasi dan hitung kebutuhan gratis · Penawaran tertulis · Balasan di jam kerja</p>
    </div>
    <ul class="contact-list">
      <li><b>WhatsApp:</b> <a href="${wa(waText)}" target="_blank" rel="noopener">${site.phone}</a></li>
      <li><b>Email:</b> <a href="mailto:${site.email}">${site.email}</a></li>
      <li><b>Jam kerja:</b> ${site.hours.join(" · ")}</li>
      <li><b>Kantor:</b> <a href="${site.mapShare}" target="_blank" rel="noopener">Gunungputri, Kab. Bogor (lihat peta)</a></li>
      <li><b>Minimal order:</b> 500 m² atau 75 pcs</li>
    </ul>
  </div>
</section>`;

const breadcrumb = (name, path) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Beranda", item: site.url + "/" },
    { "@type": "ListItem", position: 2, name, item: site.url + path },
  ],
});

// ---------- Tabel spesifikasi ----------
function specTables(m) {
  if (!m.tables) {
    return `<div class="head"><span class="eyebrow">Spesifikasi</span><h2>${m.specTitle}</h2><p class="lead">Tidak yakin harus pilih yang mana? Ceritakan ruangannya, kami yang menyarankan.</p></div>
    <div class="table-wrap"><table><thead><tr><th>Material</th><th>Varian</th><th>Cocok untuk</th></tr></thead><tbody>
      ${m.spec.map(([a, b, c]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td><td>${esc(c)}</td></tr>`).join("")}
    </tbody></table></div>
    <p class="note">${esc(m.specNote)}</p>`;
  }
  return `<div class="head"><span class="eyebrow">Spesifikasi</span><h2>${m.booth ? "Fitur & konfigurasi" : "Data dari katalog ARMOR 2026"}</h2><p class="lead">Tidak yakin ukuran dan ketebalan mana yang tepat? Ceritakan ruangannya, kami yang menyarankan.</p></div>
    ${m.tables
      .map(
        (t) => `<h3 style="margin-top:28px">${esc(t.title)}</h3>
    <div class="table-wrap"><table><thead><tr>${t.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>
      ${t.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}
    </tbody></table></div>${t.note ? `<p class="note">${esc(t.note)}</p>` : ""}`
      )
      .join("")}`;
}

// ---------- Halaman material ----------
function materialPage(m) {
  const path = `/${m.slug}/`;
  const body = `
<section class="hero compact">
  <div class="wrap hero-grid">
    <div>
      <span class="eyebrow">${m.eyebrow}</span>
      <h1>${m.h1}</h1>
      <p class="lead">${m.lead}</p>
      <div class="btn-row"><a class="btn btn-wa" href="${wa(m.waText)}" target="_blank" rel="noopener">${waIcon}Minta harga</a><a class="btn btn-ghost" href="#spesifikasi">Lihat pilihan</a></div>
      <p class="reassure">${m.booth ? "Konsultasi gratis · Harga per unit · Dipasang tim NSA" : m.tables ? "Spesifikasi dari katalog ARMOR 2026 · Minimal order 500 m² / 75 pcs" : "Hitung kebutuhan gratis · Material yang dipakai di 500+ proyek tim NSA"}</p>
    </div>
    <div class="hero-media${m.contain ? " on-white" : ""}">${imgC(m.hero[0], m.hero[1], m.contain, 'fetchpriority="high" loading="eager"')}<div class="hero-badge">${m.badge[0]}<small>${m.badge[1]}</small></div></div>
  </div>
</section>
${m.badges ? `<div class="stats"><div class="wrap">${m.badges.map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join("")}${m.booth ? "" : `<div class="stat"><b>500 m²</b><span>minimal order</span></div>`}</div></div>${m.booth ? "" : valuesBlock()}` : statsBlock()}
<section>
  <div class="wrap">
    <div class="head"><span class="eyebrow">Manfaat</span><h2>${m.benefitsTitle}</h2></div>
    <div class="grid g4">${m.benefits.map(([k, t, d]) => `<div class="card"><div class="icon">${icon(k)}</div><h3>${t}</h3><p>${d}</p></div>`).join("")}</div>
  </div>
</section>
<section class="alt" id="spesifikasi">
  <div class="wrap">
    ${specTables(m)}
    <div class="btn-row" style="margin-top:22px"><a class="btn btn-wa" href="${wa(m.waText)}" target="_blank" rel="noopener">${waIcon}Tanya stok & harga terbaru</a></div>
  </div>
</section>
<section>
  <div class="wrap split">
    <div class="media-first${m.useContain ? " on-white" : ""}">${imgC(m.useImg[0], m.useImg[1], m.useContain)}</div>
    <div>
      <span class="eyebrow">Aplikasi</span>
      <h2>${m.useTitle}</h2>
      <ul class="checks">${m.uses.map((u) => `<li>${esc(u)}</li>`).join("")}</ul>
      <p>Butuh sekalian dipasang? Tim <a href="${site.parent.url}" target="_blank" rel="noopener">Ningrat Selaras Acoustica</a> bisa mengerjakan pemasangannya sampai selesai.</p>
    </div>
  </div>
</section>
${m.galleryTitle ? galleryBlock(m.gallery, m.galleryTitle, m.galleryLead, m.galleryContain) : galleryBlock(m.gallery)}
${stepsBlock()}
${m.tables && !m.booth ? termsBlock() : ""}
${clientsBlock()}
${faqBlock(m.faq)}
${ctaBlock(`Kirim ukuran ruangan Anda, kami hitung kebutuhan ${esc(m.menu)}`, "Tidak perlu paham istilah teknis. Ceritakan masalah suaranya, tim kami menyarankan material, jumlah dan harganya.", m.waText)}
`;
  return layout({
    path,
    title: m.title,
    description: m.description,
    body,
    current: m.slug,
    schema: [breadcrumb(m.menu, path), faqSchema(m.faq)],
  });
}

// ---------- Beranda ----------
const homeFaq = [
  ["Akustik Armor itu siapa?", "Akustik Armor menjual panel, plafon dan baffle akustik ARMOR serta material peredam lain, didukung tim teknis Ningrat Selaras Acoustica (NSA), kontraktor peredam suara dan akustik dengan 500+ proyek."],
  ["Produk ARMOR punya sertifikat apa?", "Ceiling panel ARMOR bersertifikat CE, serapan suara kelas A (EN ISO 354), tahan api A2 (EN 13501) dan VOC A+. Panel fiberglass ARMOR berperingkat tahan api A1–A2."],
  ["Berapa minimal order dan lama produksinya?", "Minimal order 500 m² atau 75 pcs per pesanan. Produk standar siap dalam 2–3 minggu, dengan DP 50% dan pelunasan 50% sebelum dikirim."],
  ["Saya tidak tahu produk mana yang cocok. Bagaimana?", "Kirim foto dan ukuran ruangan serta masalah suaranya lewat WhatsApp. Tim kami merekomendasikan produk, ukuran dan jumlahnya secara gratis."],
  ["Bisa sekalian dipasang?", "Bisa. Pemasangan dapat dikerjakan tim NSA dengan penawaran terpisah."],
];

function homePage() {
  const card = (m) =>
    `<a class="card card-img" href="/${m.slug}/">${imgC(m.hero[0], m.hero[1], m.contain)}<div class="body"><span class="num">${m.eyebrow.toUpperCase()}</span><h3 style="margin-top:6px">${esc(m.menu)}</h3><p>${esc(m.card)}</p><span class="more">Lihat spesifikasi →</span></div></a>`;
  const body = `
<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <span class="tagline">Block the Noise. Keep the Comfort.</span>
      <h1>Panel & plafon akustik ARMOR, <em>tahan api A2 dan NRC hingga 0.9</em></h1>
      <p class="lead">Ceiling tiles bersertifikat CE, cloud panel, baffle, wall panel dan sandwich panel untuk kantor, sekolah, hotel dan gedung komersial. Kirim ukuran ruangan, tim teknis kami rekomendasikan produk dan jumlahnya secara gratis.</p>
      <div class="btn-row"><a class="btn btn-wa" href="${wa(defaultWa)}" target="_blank" rel="noopener">${waIcon}Minta penawaran</a><a class="btn btn-ghost" href="#produk-armor">Lihat produk</a></div>
      <p class="reassure">Ceiling panel bersertifikat CE · Tahan api A2 · Low VOC · Minimal order 500 m² / 75 pcs</p>
    </div>
    <div class="hero-media">${img("armor/kantor-plafon-armor", "Kantor terbuka dengan plafon akustik ARMOR", 'fetchpriority="high" loading="eager"')}<div class="hero-badge">20+ tahun<small>pengalaman manufaktur ARMOR</small></div></div>
  </div>
</section>
${valuesBlock()}
${certsBlock()}
<section id="produk-armor">
  <div class="wrap">
    <div class="head center"><span class="eyebrow">Produk ARMOR</span><h2>Pilih produk sesuai bidang yang ingin diredam</h2><p class="lead">Plafon menggema? Dinding memantul? Ruangan tinggi tanpa plafon? Mulai dari produk yang paling dekat dengan kebutuhan Anda.</p></div>
    <div class="grid g3">${products.map(card).join("")}</div>
  </div>
</section>
${pillarsBlock()}
<section id="booth">
  <div class="wrap">
    <div class="head center"><span class="eyebrow">Booth kedap suara</span><h2>Ruang sunyi siap pakai di tengah kantor yang ramai</h2><p class="lead">Untuk telepon, video call, kerja fokus dan meeting kecil, tanpa membangun ruangan baru.</p></div>
    <div class="grid g3">${booths.map(card).join("")}</div>
  </div>
</section>
<section class="alt" id="material">
  <div class="wrap">
    <div class="head center"><span class="eyebrow">Material lain</span><h2>Butuh meredam suara tembus, bukan hanya gema?</h2><p class="lead">Untuk suara yang bocor ke ruang lain, kebisingan mesin atau studio, kami juga menyediakan material peredam yang dipakai tim NSA.</p></div>
    <div class="grid g3">
      ${materials.map(card).join("")}
      <a class="card" href="${wa(defaultWa)}" target="_blank" rel="noopener" style="background:var(--ink);color:#fff;border-color:var(--ink);justify-content:center">
        <div class="icon" style="background:var(--gold-deep)">${icon("chat")}</div>
        <h3>Masih bingung pilih yang mana?</h3>
        <p style="color:#cfcac0">Kirim foto ruangan dan ceritakan masalahnya. Kami sarankan kombinasi produk yang paling efektif.</p>
        <span class="more" style="color:var(--gold)">Chat WhatsApp →</span>
      </a>
    </div>
  </div>
</section>
<section>
  <div class="wrap split">
    <div>
      <span class="eyebrow">Kenapa Akustik Armor</span>
      <h2>Produk pabrikan, didampingi tim yang memasangnya setiap hari</h2>
      <p>Anda mendapat produk ARMOR langsung dari pabrikan, plus saran teknis dari tim Ningrat Selaras Acoustica yang sudah menangani 500+ proyek akustik.</p>
      <ul class="checks">
        <li><b>Rekomendasi teknis gratis.</b> Produk, ukuran dan jumlah dihitung dari ruangan Anda.</li>
        <li><b>Spesifikasi jelas.</b> NRC, kelas tahan api dan ukuran tertulis di setiap produk.</li>
        <li><b>Custom warna & bentuk.</b> Direkayasa presisi dan dikirim siap pasang.</li>
        <li><b>Bisa sekalian dipasang.</b> Tim NSA siap memasang dan menguji hasilnya.</li>
      </ul>
      <a class="btn btn-wa" href="${wa(defaultWa)}" target="_blank" rel="noopener">${waIcon}Konsultasi gratis</a>
    </div>
    <div class="media-first">${img("armor/ruang-meeting-armor", "Ruang meeting dengan plafon akustik ARMOR")}</div>
  </div>
</section>
${galleryBlock([
  ["armor/wave-baffle", "Wave baffle ARMOR"],
  ["armor/armor-circle", "Armor Circle cloud panel"],
  ["armor/fabric-wall-panel", "Fabric wall panel ARMOR"],
  ["plafon-baffle-ballroom", "Plafon baffle — Hotel 101 Urban Thamrin (NSA)"],
  ["panel-akustik-hexagon", "Panel hexagon — Momogi (NSA)"],
  ["wedge-anechoic-chamber", "Semi-anechoic chamber — PT Asata (NSA)"],
], "Dari katalog ARMOR sampai proyek nyata", "Foto produk ARMOR dan proyek yang dikerjakan tim Ningrat Selaras Acoustica.")}
${stepsBlock("Pesan dalam 4 langkah")}
${termsBlock("alt")}
${clientsBlock()}
${faqBlock(homeFaq)}
${ctaBlock("Kirim ukuran ruangan, dapatkan rekomendasi & penawaran ARMOR", "Ceritakan masalah suaranya lewat WhatsApp. Tim teknis kami membalas dengan rekomendasi produk, jumlah dan penawaran harga.", defaultWa)}
`;
  return layout({
    path: "/",
    title: "Akustik Armor — Panel, Plafon & Baffle Akustik ARMOR",
    description: "Jual panel akustik ARMOR: ceiling tiles bersertifikat CE, cloud panel, baffle, fabric wall panel dan sandwich panel, tahan api A2, NRC hingga 0.9. Plus rockwool & material peredam lain.",
    body,
    current: "home",
    schema: [faqSchema(homeFaq)],
  });
}

// ---------- Tentang ----------
function aboutPage() {
  const body = `
<section class="hero compact">
  <div class="wrap hero-grid">
    <div>
      <span class="eyebrow">Tentang kami</span>
      <h1>Akustik Armor: <em>material pilihan kontraktor</em>, kini bisa Anda beli langsung</h1>
      <p class="lead">Akustik Armor lahir dari Ningrat Selaras Acoustica (NSA), kontraktor peredam suara dan akustik yang sudah menangani 500+ proyek. Banyak klien ingin membeli material yang sama untuk dipasang sendiri, jadi kami membukanya untuk umum.</p>
      <div class="btn-row"><a class="btn btn-wa" href="${wa(defaultWa)}" target="_blank" rel="noopener">${waIcon}Ngobrol dengan tim kami</a></div>
    </div>
    <div class="hero-media">${img("wedge-anechoic-chamber", "Semi-anechoic chamber hasil pengerjaan NSA", 'fetchpriority="high" loading="eager"')}<div class="hero-badge">86rb+ jam<small>pengalaman lapangan</small></div></div>
  </div>
</section>
${statsBlock()}
<section>
  <div class="wrap">
    <div class="head center"><span class="eyebrow">Prinsip kami</span><h2>Yang kami pegang di setiap pesanan</h2></div>
    <div class="grid g4">
      <div class="card"><div class="icon">${icon("ruler")}</div><h3>Hitung dulu, baru jual</h3><p>Kami tidak menjual material berlebihan. Jumlah dan ketebalan dihitung dari ukuran dan masalah ruangan Anda.</p></div>
      <div class="card"><div class="icon">${icon("badge")}</div><h3>Material yang kami pakai sendiri</h3><p>Yang kami jual adalah material yang kami percaya di proyek pabrik, hotel dan studio.</p></div>
      <div class="card"><div class="icon">${icon("chat")}</div><h3>Jujur soal hasil</h3><p>Kalau masalah Anda butuh sistem lain, misalnya pintu kedap dan bukan panel, kami katakan apa adanya.</p></div>
      <div class="card"><div class="icon">${icon("hammer")}</div><h3>Siap sampai terpasang</h3><p>Pasang sendiri dengan panduan gratis, atau serahkan ke tim NSA sampai selesai dan diuji.</p></div>
    </div>
  </div>
</section>
${galleryBlock([
  ["auditorium-sekolah", "Auditorium — Genesis Global Community School"],
  ["insulasi-dinding-pabrik", "Insulasi dinding — PT Panasonic Gobel Energy"],
  ["home-theater", "Home theater — Bali"],
], "Proyek yang membentuk pengalaman kami")}
${clientsBlock()}
${ctaBlock("Mulai dari satu pesan WhatsApp", "Ceritakan ruangan dan masalah suaranya. Kami bantu dari pemilihan material sampai pemasangan.", defaultWa)}
`;
  return layout({
    path: "/tentang/",
    title: "Tentang Akustik Armor — by Ningrat Selaras Acoustica",
    description: "Akustik Armor adalah lini supplier material peredam suara dan akustik dari Ningrat Selaras Acoustica, kontraktor akustik dengan 500+ proyek.",
    body,
    current: "tentang",
    schema: [breadcrumb("Tentang", "/tentang/")],
  });
}

// ---------- Kontak ----------
function contactPage() {
  const body = `
<section class="hero compact">
  <div class="wrap hero-grid">
    <div>
      <span class="eyebrow">Kontak</span>
      <h1>Kirim ukuran ruangan, <em>kami balas dengan rekomendasi & harga</em></h1>
      <p class="lead">Cara tercepat: WhatsApp dengan foto ruangan, ukuran (P × L × T) dan masalah suaranya. Tim teknis membalas di jam kerja.</p>
      <div class="btn-row"><a class="btn btn-wa" href="${wa(defaultWa)}" target="_blank" rel="noopener">${waIcon}Chat WhatsApp</a><a class="btn btn-ghost" href="tel:+6285718062597">Telepon</a></div>
      <p class="reassure">Konsultasi gratis · Minimal order produk ARMOR 500 m² / 75 pcs</p>
    </div>
    <div>
      <div class="card" style="color:var(--ink)">
        <h3>Akustik Armor by Ningrat Selaras Acoustica</h3>
        <ul class="checks" style="margin:0">
          <li><b>WhatsApp & telepon:</b> <a href="${wa(defaultWa)}" target="_blank" rel="noopener">${site.phone}</a></li>
          <li><b>Email:</b> <a href="mailto:${site.email}">${site.email}</a></li>
          <li><b>Jam kerja:</b> ${site.hours.join(", ")}</li>
          <li><b>Alamat:</b> ${site.address} · <a href="${site.mapShare}" target="_blank" rel="noopener">Google Maps</a></li>
        </ul>
      </div>
    </div>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="head"><span class="eyebrow">Lokasi</span><h2>Kantor di Gunungputri, Bogor</h2></div>
    <iframe class="map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Peta lokasi ${esc(site.mapName)}" src="https://maps.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=17&hl=id&output=embed"></iframe>
    <div class="map-info">
      <div><b>${esc(site.mapName)}</b><br>${site.address}</div>
      <div class="btn-row"><a class="btn btn-gold" href="${site.mapShare}" target="_blank" rel="noopener">Buka di Google Maps</a><a class="btn btn-ghost" href="https://www.google.com/maps/dir/?api=1&destination=${site.geo.lat},${site.geo.lng}" target="_blank" rel="noopener">Petunjuk arah</a></div>
    </div>
  </div>
</section>
<section class="alt">
  <div class="wrap">
    <div class="head center"><span class="eyebrow">Agar cepat dibalas</span><h2>Siapkan 3 hal ini sebelum chat</h2></div>
    <div class="grid g3">
      <div class="card"><div class="icon">${icon("ruler")}</div><h3>Ukuran ruangan</h3><p>Panjang, lebar dan tinggi, serta bidang mana yang ingin ditangani: dinding, plafon, pintu atau jendela.</p></div>
      <div class="card"><div class="icon">${icon("volume")}</div><h3>Masalah suaranya</h3><p>Suara bocor ke luar, bising dari luar masuk, ruangan menggema, atau suara mesin dan getaran?</p></div>
      <div class="card"><div class="icon">${icon("layout")}</div><h3>Foto ruangan</h3><p>Dua sampai empat foto dari sudut berbeda membantu kami memberi rekomendasi yang tepat.</p></div>
    </div>
  </div>
</section>
${ctaBlock("Siap? Kirim pesan sekarang", "Rekomendasi material dan penawaran harga dikirim langsung ke WhatsApp Anda.", defaultWa)}
`;
  return layout({
    path: "/kontak/",
    title: "Kontak Akustik Armor — WhatsApp, Alamat & Jam Kerja",
    description: "Hubungi Akustik Armor via WhatsApp +62 857-1806-2597 untuk rekomendasi dan harga material peredam suara. Kantor di Gunungputri, Bogor.",
    body,
    current: "kontak",
    schema: [breadcrumb("Kontak", "/kontak/")],
  });
}

// ---------- 404 ----------
function notFound() {
  const body = `
<section class="hero compact"><div class="wrap" style="padding:110px 22px;text-align:center">
  <span class="eyebrow">404</span><h1>Halaman tidak ditemukan</h1>
  <p class="lead" style="margin:0 auto 26px">Mungkin halamannya sudah dipindah. Kembali ke beranda atau langsung tanya tim kami.</p>
  <div class="btn-row" style="justify-content:center"><a class="btn btn-gold" href="/">Ke beranda</a><a class="btn btn-wa" href="${wa(defaultWa)}" target="_blank" rel="noopener">${waIcon}Chat WhatsApp</a></div>
</div></section>`;
  return layout({ path: "/404.html", title: "Halaman tidak ditemukan | Akustik Armor", description: "Halaman tidak ditemukan.", body, current: "" });
}

// ---------- Tulis file ----------
const out = (p, html) => {
  mkdirSync(p.split("/").slice(0, -1).join("/") || ".", { recursive: true });
  writeFileSync(p, html);
  console.log("✓", p);
};
out("index.html", homePage());
for (const m of allPages) out(`${m.slug}/index.html`, materialPage(m));
out("tentang/index.html", aboutPage());
out("kontak/index.html", contactPage());
out("404.html", notFound());

const urls = ["/", ...allPages.map((m) => `/${m.slug}/`), "/tentang/", "/kontak/"];
const today = new Date().toISOString().slice(0, 10);
out(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${site.url}${u}</loc><lastmod>${today}</lastmod></url>`)
    .join("\n")}\n</urlset>\n`
);
out("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
