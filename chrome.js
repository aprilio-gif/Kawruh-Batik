/* Header, menu layar penuh, dan kotak pencarian untuk SEMUA halaman.
   Mau tambah/ubah halaman di menu? Cukup ubah daftar `halaman` di bawah;
   menu dan "Tautan Cepat" pencarian ikut berubah otomatis. */
(function () {
  var halaman = [
    ['Beranda', 'index.html'],
    ['Kenal Batik', 'kenalbatik.html'],
    ['Motif khas Yogyakarta', 'motifjogja.html'],
    ['Proses Membatik', 'proses.html'],
    ['Game', 'kuis.html'],
    ['Scan Batik', 'scan.html'],
    ['Tentang Kami', 'tentang.html']
  ];

  // "Beranda-2.html" (nama hasil unduhan ganda) dianggap sama dengan "Beranda.html"
  var ini = (location.pathname.split('/').pop() || 'index.html').replace(/-\d+\.html$/, '.html');

  var tautan = halaman.map(function (h) {
    return '<a href="' + h[1] + '"' + (h[1] === ini ? ' aria-current="page"' : '') + '>' + h[0] + '</a>';
  }).join('\n    ');

  var html = `
  <header class="header">
    <a class="logo" href="index.html">Kawruh Batik</a>
    <div class="aksi">
      <button class="ikon" id="searchbtn" type="button" aria-label="Cari" aria-expanded="false" aria-controls="searchb">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5"/>
          <path d="M15.5 15.5L21 21"/>
        </svg>
      </button>
      <button class="ikon" id="tombol" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </header>

  <nav class="menu" id="menu" aria-label="Menu utama">
    ${tautan}
  </nav>

  <div class="scrim" id="scrim"></div>
  <div class="searchb" id="searchb" role="search">
    <div class="searchb-atas">
      <form class="field" id="searchform" action="#">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5"/>
          <path d="M15.5 15.5L21 21"/>
        </svg>
        <input id="q" type="search" placeholder="Cari motif batik" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" aria-label="Cari motif batik">
        <button class="klir" id="klir" type="button" aria-label="Hapus teks" hidden>
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M8 8l8 8M16 8l-8 8" stroke="#111827" stroke-width="2" stroke-linecap="round"/></svg>
        </button>
      </form>
      <button class="batal" id="batal" type="button">Batal</button>
    </div>
    <p class="label" id="label">Tautan Cepat</p>
    <ul class="hasil" id="hasil"></ul>
    <p class="kosong" id="kosong" hidden>Tidak ada hasil.</p>
  </div>
`;

  document.body.insertAdjacentHTML('afterbegin', html);

  // Mulai mengunduh model pengenal motif (scan batik) di latar belakang di SEMUA halaman,
  // setelah halaman selesai dimuat, supaya Scan Batik siap dipakai begitu dibuka.
  // scan.html dan kamera.html sudah memuat pengenal.js sendiri, jadi dilewati di sana.
  window.addEventListener('load', function () {
    function mulai() {
      if (document.querySelector('script[src$="pengenal.js"]')) return;
      var s = document.createElement('script');
      s.type = 'module';
      s.src = 'pengenal.js';
      document.head.appendChild(s);
    }
    if ('requestIdleCallback' in window) requestIdleCallback(mulai, { timeout: 3000 });
    else setTimeout(mulai, 1500);
  });
})();
