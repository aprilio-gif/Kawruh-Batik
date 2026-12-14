/* Kartu ringkas motif batik (popup). Dipakai di beranda (Motif Unggulan) dan hasil scan.
   Cara pakai: beri atribut data-motif="id-motif" pada elemen/tautan apa pun, mis. <figure data-motif="kawung">.
   Atau panggil langsung: bukaKartuMotif('kawung').
   Butuh motif.js (variabel MOTIF) sudah dimuat sebelum kartu dibuka. */
(function () {
  if (window.bukaKartuMotif) return;

  var CSS = '\
.km{position:fixed;inset:0;z-index:2500;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.6);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);opacity:0;visibility:hidden;transition:opacity .25s ease,visibility 0s .25s}\
.km.muncul{opacity:1;visibility:visible;transition:opacity .25s ease,visibility 0s}\
.km-kartu{display:flex;flex-direction:column;width:100%;max-width:420px;max-height:calc(100svh - 32px);overflow:hidden;border-radius:22px;background:var(--krem,#f6ead8);color:var(--coklat-tua,#5c3317);box-shadow:0 20px 50px rgba(0,0,0,.4);transform:translateY(18px) scale(.98);transition:transform .3s cubic-bezier(.32,.72,0,1)}\
.km.muncul .km-kartu{transform:none}\
.km-isi{overflow-y:auto;overscroll-behavior:contain}\
.km-gambar{aspect-ratio:4/3;background:linear-gradient(145deg,var(--coklat,#8a4f24),var(--coklat-tua,#5c3317))}\
.km-gambar img{display:block;width:100%;height:100%;object-fit:cover}\
.km-gambar img.rusak{display:none}\
.km-teks{padding:18px 20px 8px}\
.km-teks h2{font-family:"Cinzel Decorative",serif;font-size:1.5rem;line-height:1.2}\
.km-sg{margin:4px 0 10px;font-weight:600;color:var(--coklat,#8a4f24)}\
.km-mk{line-height:1.65;font-size:.95rem}\
.km-lanjut{display:inline-block;margin-top:10px;font-weight:700;font-size:.92rem;color:var(--coklat,#8a4f24);text-decoration:underline;text-underline-offset:3px}\
.km-aksi{display:flex;flex-wrap:wrap;gap:10px;padding:14px 20px calc(18px + env(safe-area-inset-bottom));border-top:1px solid rgba(92,51,23,.12);background:var(--krem,#f6ead8)}\
.km-btn{flex:1 1 140px;padding:.8rem 1.2rem;border:1px solid transparent;border-radius:999px;font:inherit;font-weight:600;text-align:center;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .2s ease}\
.km-btn:active{transform:scale(.96)}\
.km-btn.utama{background:var(--coklat,#8a4f24);color:#fff}\
.km-btn.garis{background:none;color:var(--coklat-tua,#5c3317);border-color:rgba(92,51,23,.4)}\
[data-motif]{cursor:pointer}';

  var st = document.createElement('style');
  st.textContent = CSS;
  document.head.appendChild(st);

  var wrap = null, terakhir = null;
  function $(s) { return wrap.querySelector(s); }

  function bangun() {
    if (wrap) return;
    wrap = document.createElement('div');
    wrap.className = 'km';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-labelledby', 'km-nama');
    wrap.innerHTML =
      '<div class="km-kartu">' +
        '<div class="km-isi">' +
          '<div class="km-gambar"><img alt=""></div>' +
          '<div class="km-teks">' +
            '<h2 id="km-nama"></h2><p class="km-sg"></p><p class="km-mk"></p>' +
            '<a class="km-lanjut" href="motifjogja.html">Baca selengkapnya</a>' +
          '</div>' +
        '</div>' +
        '<div class="km-aksi">' +
          '<a class="km-btn utama" href="motifjogja.html">Lihat motif lain</a>' +
          '<button class="km-btn garis" type="button">Kembali</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(wrap);
    var img = $('.km-gambar img');
    img.addEventListener('error', function () { img.classList.add('rusak'); });
    $('.km-btn.garis').addEventListener('click', tutup);
    wrap.addEventListener('click', function (e) { if (e.target === wrap) tutup(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && wrap.classList.contains('muncul')) tutup();
    });
  }

  function tutup() {
    if (!wrap) return;
    wrap.classList.remove('muncul');
    document.documentElement.classList.remove('kunci');
    if (terakhir && terakhir.focus) terakhir.focus({ preventScroll: true });
  }

  window.bukaKartuMotif = function (id, pemicu) {
    var m = (window.MOTIF || []).filter(function (x) { return x.id === id; })[0];
    if (!m) return false;
    bangun();
    terakhir = pemicu || null;
    var img = $('.km-gambar img');
    img.classList.remove('rusak');
    img.src = m.gambar;
    img.alt = 'Batik ' + m.nama;
    $('#km-nama').textContent = m.nama;
    $('.km-sg').textContent = m.singkat;
    $('.km-mk').textContent = m.makna;
    $('.km-lanjut').href = 'motifjogja.html?motif=' + encodeURIComponent(m.id);
    $('.km-isi').scrollTop = 0;
    wrap.classList.add('muncul');
    document.documentElement.classList.add('kunci');
    $('.km-btn.garis').focus({ preventScroll: true });
    return true;
  };

  // Klik (atau Enter/Spasi) pada elemen ber-atribut data-motif
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-motif]');
    if (t && window.bukaKartuMotif(t.getAttribute('data-motif'), t)) e.preventDefault();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var t = e.target.closest && e.target.closest('[data-motif]');
    if (t && t.tagName !== 'A' && t.tagName !== 'BUTTON' && window.bukaKartuMotif(t.getAttribute('data-motif'), t)) e.preventDefault();
  });
})();
