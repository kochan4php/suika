// SUIKA site: theme, language, the nav, and the downloads read from GitLab's public release API.
(function () {
  "use strict";
  var root = document.documentElement;
  var API = "https://gitlab.com/api/v4/projects/85922726/releases?per_page=100";
  // SHA-256 of the files built here; a version not listed shows none.
  var SUMS = {
    "0.7.2": { "setup.exe": "40d2669a33c56c0e0d87f08ec2918eacef4578205f7130e93036971126ba2019", "portable.zip": "d3c816413cc9aa645de57e1d9277a8b443bd7ae038a104584962932cf551ab03" },
    "0.7.1": { "setup.exe": "18283c742e4f077c8fa56d064eadf8e8046bb47aa58e40808c0073601c2dda44", "portable.zip": "0f36dc5c4d77a1ad458d058a41d12913f8135d843aba29d9f7a88ae64214d1f3" },
    "0.7.0": { "setup.exe": "e83103d6fe25837354720550ac307ebe338b45c135a9304124fbfbf75b02bad4", "portable.zip": "84815167bad4c4c32da9049f18f4e0f0cda678d3c7032a88bb40542e66b2a4f2" },
    "0.6.1": { "setup.exe": "4ddc885ad1c167a6d257fe5d52334b802c5369e7c9142c1d1988fae21ce0dae4" }
  };
  var ID = {
    nav_what: "Fungsinya", nav_safe: "Keamanan", nav_download: "Unduh", nav_rel: "Rilis",
    h1a: "Temukan yang memakan diskmu.", h1b: "Lalu habisi sampai tuntas.",
    lede: "SUIKA menggambar setiap file dan folder sebagai kotak seukuran yang dipakainya: yang besar merah, yang kecil hijau. Lihat bebannya sekali pandang, lalu kirim ke Recycle Bin.",
    cta_default: "Unduh untuk Windows", cta_all: "Lihat cara kerjanya",
    cta_note: "Gratis dan open source · Windows 10 dan 11 · tanpa hak administrator · tidak ada yang keluar dari PC-mu",
    shot_caption: "Aplikasinya: Rust asli, tanpa webview.",
    what_h: "Satu gambar untuk seluruh disk-mu.",
    r1_h: "Bersih-bersih dalam beberapa klik",
    r1_p: "Daftar siap pakai mencari file terbesar, yang lama dan besar, folder kosong, salinan, cache, dan folder yang bisa dibuat ulang. Centang yang mau dibuang, atau Pilih semua, dan semuanya menunggu jawaban “ya” darimu.",
    r2_h: "Hemat memori, cepat terbuka",
    r2_p: "Semua drive satu komputer, 4,7 juta item, memakan sekitar 180 MB, disimpan di file yang dibaca Windows sesuai kebutuhan. Peta terakhir sebuah folder langsung terbuka; sebagai administrator, drive dibaca dari tabel filenya dalam hitungan detik dan diperbarui dari change journal.",
    r3_h: "Warnai sesukamu",
    r3_p: "Menurut ukuran, porsi folder, jenis file, perubahan sejak pemindaian terakhir, atau usia. Ada warna oranye dan biru sebagai pengganti merah dan hijau.",
    r4_h: "Aplikasi, bukan situs web",
    r4_p: "Rust dan iced, digambar di kartu grafis: tanpa webview, lima dependensi, installer di bawah 5 MB. Dalam bahasa Inggris dan Indonesia, tema gelap dan terang.",
    safe_h: "Ia bertanya dulu sebelum menghapus apa pun.",
    s1_h: "Recycle Bin dulu", s1_p: "Delete memindahkan ke Recycle Bin setelah dialog yang mencantumkan setiap item, dan Ctrl+Z mengembalikannya.",
    s2_h: "Hapus permanen itu merah", s2_p: "Hanya Shift+Delete yang melewati Recycle Bin, lewat dialog merah yang bilang tidak bisa dibatalkan.",
    s3_h: "Dicek ke disk", s3_p: "Setiap item dicek sesaat sebelum dihapus. Kalau berubah sejak pemindaian, dibiarkan.",
    s4_h: "Tak menyentuh Windows", s4_p: "Folder di layar, seluruh drive, dan yang disimpan Windows untuk dirinya tidak bisa dihapus. Link dan junction tidak pernah diikuti.",
    s5_h: "Tanpa telemetri", s5_p: "Satu-satunya pemakaian jaringan adalah cek update sehari sekali, yang bisa kamu matikan. Tidak ada data tentangmu atau filemu yang dikirim.",
    s6_h: "Tetap di foldernya sendiri", s6_p: "Ia menulis hanya ke folder datanya sendiri, dan ke file yang kamu sebut saat mengekspor.",
    dl_h: "Unduh SUIKA", dl_loading: "Mencari rilis terbaru…", dl_latest: "Rilis terbaru: {v}",
    dl_all: "Semua versi dan catatan rilis",
    verify_h: "Cek sebuah file",
    verify_p: "Di PowerShell, Get-FileHash menampilkan nilai yang sama. Build belum ditandatangani digital, jadi SmartScreen Windows bisa meminta konfirmasi. Windows on Arm dan sistem lain: bangun dari sumbernya:",
    build_link: "Membangun", file_setup: "Installer Windows (setup.exe)", file_portable: "Portabel (zip)",
    file_setup_d: "Terpasang untukmu sendiri, tanpa hak administrator. · Direkomendasikan", file_portable_d: "suika.exe, lisensi, dan README. Tidak ada yang dipasang.",
    dl: "Unduh", copy: "salin", copied: "tersalin",
    f_tag: "Temukan yang memakan diskmu. Lalu habisi sampai tuntas.", foot: "Suika itu semangka dalam bahasa Jepang: hijau di luar, merah di dalam.",
    f_product: "Produk", f_docs: "Dokumen", f_project: "Proyek", f_releases: "Rilis", f_changelog: "Changelog", f_install: "Pasang", f_use: "Pakai",
    f_license: "Lisensi", f_issues: "Isu", f_source: "Kode sumber", f_copy: "© 2026 kontributor suika · Lisensi MIT",
    crumb: "Kembali ke beranda", dc_readme: "Ringkasan", dc_changelog: "Changelog", dc_license: "Lisensi",
    all_h: "Setiap versi", all_lede: "Semua rilis SUIKA, yang terbaru di atas, dengan catatan dan unduhannya.",
    notes: "Catatan rilis", latest: "Terbaru"
  };
  var EN = { dl_latest: "Latest release: {v}", dl: "Download", copy: "copy", copied: "copied", file_setup: "Windows installer (setup.exe)", file_portable: "Portable (zip)", file_setup_d: "Installs for you alone, no administrator rights. · Recommended", file_portable_d: "suika.exe, the licence and the README. Nothing is installed." };
  document.querySelectorAll("[data-i18n]").forEach(function (e) { EN[e.dataset.i18n] = e.innerHTML; });
  var lang = localStorage.getItem("suika-lang") || ((navigator.language || "").toLowerCase().indexOf("id") === 0 ? "id" : "en");
  function t(k, v) { var s = (lang === "id" ? ID[k] : EN[k]) || EN[k] || k; return v ? s.replace("{v}", v) : s; }
  function applyLang() {
    root.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (e) { var s = (lang === "id" ? ID : EN)[e.dataset.i18n]; if (s !== undefined) e.innerHTML = s; });
    var b = document.getElementById("lang");
    b.textContent = lang === "en" ? "ID" : "EN";
    b.setAttribute("aria-label", lang === "en" ? "Bahasa Indonesia" : "English");
    renderFiles();
  }
  document.getElementById("lang").addEventListener("click", function () {
    lang = lang === "en" ? "id" : "en";
    try { localStorage.setItem("suika-lang", lang); } catch (e) {}
    applyLang();
  });

  // Theme: every colour fades together, then the class comes off.
  var fade;
  function setTheme(next) {
    root.classList.add("theming");
    root.dataset.theme = next;
    clearTimeout(fade);
    fade = setTimeout(function () { root.classList.remove("theming"); }, 500);
  }
  document.getElementById("theme").addEventListener("click", function () {
    var next = root.dataset.theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("suika-theme", next); } catch (e) {}
  });
  addEventListener("storage", function (e) {
    if (e.key === "suika-theme" && e.newValue) setTheme(e.newValue);
    if (e.key === "suika-lang" && e.newValue) { lang = e.newValue; applyLang(); }
  });

  // Header shadow once scrolled, the section in view in the nav, and a quiet reveal.
  var top = document.querySelector(".top");
  addEventListener("scroll", function () { top.classList.toggle("stuck", scrollY > 8); }, { passive: true });
  var links = {};
  document.querySelectorAll("nav.main a[href^='#']").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting || !links[e.target.id]) return;
      Object.keys(links).forEach(function (k) { links[k].classList.toggle("on", k === e.target.id); });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } });
  }, { threshold: 0.05 });
  document.querySelectorAll(".rows li, .safe h2, .safe dl > div, .band h2, .verify, .rel").forEach(function (el, i) {
    el.classList.add("reveal");
    el.style.setProperty("--d", (i % 2) * 0.08 + "s");
    seen.observe(el);
  });
  setTimeout(function () { document.querySelectorAll(".reveal").forEach(function (e) { if (e.getBoundingClientRect().top < innerHeight) e.classList.add("in"); }); }, 700);

  // Downloads, from the release API.
  var releases = null;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function link(l) { return l.direct_asset_url || l.url; }
  function row(version, l) {
    var kind = /-portable\.zip$/.test(l.name) ? "portable.zip" : "setup.exe";
    var sum = (SUMS[version] || {})[kind];
    var rec = kind === "setup.exe";
    return '<div class="file' + (rec ? " rec" : "") + '"><div><b>' + t(rec ? "file_setup" : "file_portable") + "</b><small>" + t(rec ? "file_setup_d" : "file_portable_d") +
      '</small></div><div class="hash">' + esc(l.name) + (sum ? "<br>SHA-256 " + sum + '<button type="button" data-sum="' + sum + '">' + t("copy") + "</button>" : "") +
      '</div><a class="btn' + (rec ? " primary" : "") + '" href="' + esc(link(l)) + '">' + t("dl") + "</a></div>";
  }
  function files(rel) {
    var v = rel.tag_name.replace(/^v/, "");
    return rel.assets.links.filter(function (l) { return /-setup\.exe$|-portable\.zip$/.test(l.name) && !/-arm64-/.test(l.name); })
      .sort(function (a) { return /setup/.test(a.name) ? -1 : 1; }).map(function (l) { return row(v, l); }).join("");
  }
  function renderFiles() {
    if (!releases || !releases.length) return;
    var list = document.getElementById("dl-list");
    if (list) {
      var v = releases[0].tag_name.replace(/^v/, "");
      list.innerHTML = files(releases[0]);
      list.removeAttribute("aria-busy");
      document.getElementById("dl-version").textContent = t("dl_latest", "v" + v);
      var cmd = document.getElementById("verify-cmd");
      if (cmd) cmd.textContent = "Get-FileHash .\\suika-" + v + "-setup.exe -Algorithm SHA256";
      document.querySelectorAll(".ver").forEach(function (e) { e.textContent = "v" + v; });
    }
    document.querySelectorAll(".rel[data-v]").forEach(function (box) {
      var rel = releases.filter(function (r) { return r.tag_name === "v" + box.dataset.v; })[0];
      var target = box.querySelector(".files");
      if (rel && target) target.innerHTML = files(rel);
    });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-sum]");
    if (!b) return;
    navigator.clipboard.writeText(b.dataset.sum).then(function () { b.textContent = t("copied"); setTimeout(function () { b.textContent = t("copy"); }, 1400); });
  });
  if (document.getElementById("dl-list") || document.querySelector(".rel[data-v]")) {
    fetch(API).then(function (r) { return r.json(); }).then(function (r) { if (Array.isArray(r) && r.length) { releases = r; renderFiles(); } }).catch(function () {});
  }
  applyLang();
  // Images load after the first layout and push a section off its anchor: go there again.
  addEventListener("load", function () { if (location.hash.length > 1) { var s = document.querySelector(location.hash); if (s) s.scrollIntoView(); } });
})();
