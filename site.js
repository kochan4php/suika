// Language, theme, reveal on scroll, and the newest release read from GitLab.
const ID = {
  nav_what: "Fungsinya", nav_safety: "Keamanan", nav_dl: "Unduh", nav_docs: "Dokumen",
  h1a: "Temukan yang memakan diskmu.", h1b: "Lalu habisi sampai tuntas.",
  lede: "SUIKA menggambar setiap file dan folder sebagai kotak seukuran yang dipakainya: yang besar merah, yang kecil hijau. Lihat bebannya sekali pandang, lalu kirim ke Recycle Bin.",
  cta: "Unduh untuk Windows", cta2: "Lihat cara kerjanya",
  fine: "Gratis dan open source · Windows 10 dan 11 · tanpa hak administrator · tidak ada yang keluar dari PC-mu",
  w_h: "Disk-mu, jadi satu gambar.",
  w_sub: "Tidak perlu menggali daftar. Yang terbesar di disk adalah kotak terbesar di layar, jadi sekali lihat kamu tahu ke mana ruangnya pergi.",
  b1h: "Bersih-bersih dalam beberapa klik",
  b1p: "Daftar siap pakai mencari file terbesar, yang lama dan besar, folder kosong, salinan, cache, dan folder yang bisa dibuat ulang. Centang yang mau dibuang, atau Pilih semua.",
  b2h: "item dalam sekitar 180 MB",
  b2p: "Semua drive satu komputer, disimpan di file yang dibaca Windows sesuai kebutuhan, jadi SUIKA hemat memori.",
  b3h: "Terbuka di tempat terakhirmu",
  b3p: "Peta terakhir sebuah folder langsung terbuka. Sebagai administrator, drive dibaca dari tabel filenya dalam hitungan detik dan diperbarui dari change journal.",
  b4h: "Warnai sesukamu",
  b4p: "Menurut ukuran, porsi folder, jenis file, perubahan sejak pemindaian terakhir, atau usia. Ada warna oranye dan biru untuk mata buta warna.",
  b5h: "Rust asli, tanpa webview",
  b5p: "Dibuat dengan Rust dan iced, digambar di kartu grafis, dalam bahasa Inggris dan Indonesia, tema gelap dan terang. Lima dependensi, dan installer di bawah 5 MB.",
  b6h: "Cari, bandingkan, ekspor",
  b6p: "Cari menurut nama, akhiran atau ukuran, lihat yang membesar sejak pemindaian terakhir, temukan duplikat, dan simpan daftar sebagai spreadsheet atau peta sebagai halaman web.",
  s_h: "Ia bertanya dulu sebelum menghapus apa pun.",
  s_sub: "Alat disk yang menghapus harus jadi program paling hati-hati di PC-mu.",
  s1h: "Recycle Bin dulu", s1p: "Delete memindahkan ke Recycle Bin setelah dialog yang mencantumkan setiap item, dan Ctrl+Z mengembalikannya.",
  s2h: "Hapus permanen itu merah", s2p: "Hanya Shift+Delete yang melewati Recycle Bin, lewat dialog merah yang bilang tidak bisa dibatalkan.",
  s3h: "Dicek ke disk", s3p: "Setiap item dicek sesaat sebelum dihapus. Kalau berubah sejak pemindaian, dibiarkan.",
  s4h: "Tak menyentuh Windows", s4p: "Folder di layar, seluruh drive, dan yang disimpan Windows untuk dirinya tidak bisa dihapus. Link dan junction tidak pernah diikuti.",
  s5h: "Tanpa telemetri", s5p: "Satu-satunya pemakaian jaringan adalah cek update sehari sekali, yang bisa kamu matikan. Tidak ada data tentangmu atau filemu yang dikirim.",
  s6h: "Tetap di foldernya sendiri", s6p: "Ia menulis hanya ke folder datanya sendiri, dan ke file yang kamu sebut saat mengekspor.",
  s_cap: "Dialog hapus permanen: merah, dan menyebut bahwa tidak ada jalan kembali.",
  d_h: "Dapatkan SUIKA", d_sub: "Setiap file dibuat dari rilis bertag dan dicantumkan di bawah dengan SHA-256-nya.",
  rec: "DIREKOMENDASIKAN",
  d1p: "Terpasang untukmu sendiri, tanpa hak administrator. Menambah Start dan “Open in suika” ke menu Explorer.",
  d2h: "Portabel (zip)", d2p: "suika.exe, lisensi, dan README. Tidak ada yang dipasang.", dl: "Unduh",
  d_note: "Windows 10 (1607 atau lebih baru) dan 11, 64-bit. Build belum ditandatangani digital, jadi SmartScreen Windows bisa meminta konfirmasi. Windows on Arm dan sistem lain: bangun dari sumbernya.",
  d_all: "Semua rilis dan catatan rilis",
  f_tag: "Temukan yang memakan diskmu. Lalu habisi sampai tuntas.", f_free: "Gratis, open source, lisensi MIT.",
  f_prod: "Produk", f_proj: "Proyek", f_req: "Persyaratan", f_docs: "Dokumen", f_src: "Kode sumber",
  f_r1: "Windows 10 (1607+) dan 11, 64-bit", f_r2: "Terpasang tanpa hak administrator", f_r3: "Tanpa telemetri",
  f_copy: "© 2026 kontributor suika · Lisensi MIT", f_r: "Suika itu semangka dalam bahasa Jepang: hijau di luar, merah di dalam.",
  back: "← Kembali ke beranda", tab_overview: "Ringkasan", tab_changelog: "Changelog", tab_releases: "Rilis",
  tab_development: "Pengembangan", tab_packaging: "Pengemasan", tab_license: "Lisensi",
  latest: "TERBARU", notes: "Catatan rilis", rel_sub: "Semua versi SUIKA, yang terbaru di atas, dengan unduhannya.",
};

const root = document.documentElement;
const EN = {};
document.querySelectorAll("[data-t]").forEach(e => EN[e.dataset.t] = e.innerHTML);

function setLang(l) {
  root.lang = l;
  localStorage.setItem("lang", l);
  document.querySelectorAll("[data-t]").forEach(e => {
    const v = (l === "id" ? ID : EN)[e.dataset.t];
    if (v !== undefined) e.innerHTML = v;
  });
  document.getElementById("lang").textContent = l === "en" ? "ID" : "EN";
}
setLang(localStorage.getItem("lang") || ((navigator.language || "").startsWith("id") ? "id" : "en"));
document.getElementById("lang").onclick = () => setLang(root.lang === "en" ? "id" : "en");

root.dataset.theme = localStorage.getItem("theme") || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
document.getElementById("theme").onclick = () => {
  const n = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = n;
  localStorage.setItem("theme", n);
};

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.01 });
document.querySelectorAll(".rv").forEach(e => io.observe(e));
// Whatever is in view is shown even if the observer is slow to say so.
setTimeout(() => document.querySelectorAll(".rv").forEach(e => { if (e.getBoundingClientRect().top < innerHeight) e.classList.add("in"); }), 600);

// Release data from GitLab's API; the links written in the page are the fallback.
const API = "https://gitlab.com/api/v4/projects/85922726/releases?per_page=100";
fetch(API).then(r => r.json()).then(releases => {
  if (!Array.isArray(releases) || !releases.length) return;
  const newest = releases[0];
  const v = newest.tag_name.replace(/^v/, "");
  document.querySelectorAll(".ver").forEach(e => e.textContent = "v" + v);
  const find = (rel, tail) => rel.assets.links.find(l => l.name.endsWith(tail));
  const link = l => l.direct_asset_url || l.url;
  const a1 = document.querySelector(".a1");
  if (a1) {
    const set = (a, n, l) => { if (!l) return; document.querySelector(a).href = link(l); document.querySelector(n).textContent = l.name; };
    set(".a1", ".n1", find(newest, "-setup.exe"));
    set(".a2", ".n2", find(newest, "-portable.zip"));
    if (v !== "0.7.1") {
      document.querySelectorAll(".hash").forEach(e => e.textContent = "SHA-256: see the changelog page");
      document.querySelector("pre").textContent = "Get-FileHash .\\suika-" + v + "-setup.exe -Algorithm SHA256";
    }
  }
  // The changelog page: each version's downloads.
  document.querySelectorAll(".dls[data-v]").forEach(box => {
    const rel = releases.find(r => r.tag_name === "v" + box.dataset.v);
    if (!rel) return;
    box.innerHTML = rel.assets.links
      .filter(l => /-setup\.exe$|-portable\.zip$/.test(l.name))
      .map(l => `<a class="btn" href="${link(l)}">${l.name}</a>`).join("");
  });
}).catch(() => {});

// Images load after the first layout and push a section off its anchor: go there again.
addEventListener("load", () => {
  if (location.hash.length > 1) document.querySelector(location.hash)?.scrollIntoView();
});
