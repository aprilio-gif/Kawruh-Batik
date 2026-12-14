/* Menganalisis foto batik dan menampilkan 3 kemungkinan motif beserta persentase.
   Dipakai scan.html dan kamera.html. Butuh pengenal.js (window.pengenalBatik) dan motif.js (MOTIF). */
(function () {
  var IKON_AWAS = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l10 18H2L12 3z"/><path d="M12 10v5M12 18.5v.01"/></svg>';
  var PERINGATAN = 'Hasil ini hanya perkiraan komputer dan bisa kurang akurat, terutama untuk motif yang mirip atau foto yang kurang jelas. Angka persen menunjukkan seberapa yakin model, bukan jaminan benar. Cocokkan juga dengan halaman Motif khas Yogyakarta.';
  var nomor = 0;

  // Kartu ringkas motif (popup) dimuat sekali saat hasil pertama tampil
  function muatKartu() {
    if (window.bukaKartuMotif || document.getElementById('skrip-kartu-motif')) return;
    var s = document.createElement('script');
    s.id = 'skrip-kartu-motif';
    s.src = 'kartu-motif.js';
    document.head.appendChild(s);
  }

  function el(tag, kelas, teks) {
    var e = document.createElement(tag);
    if (kelas) e.className = kelas;
    if (teks != null) e.textContent = teks;
    return e;
  }

  // pengenal.js adalah module sehingga baru siap sesudah halaman selesai dimuat
  function tungguPengenal() {
    return new Promise(function (selesai) {
      var n = 0;
      (function cek() {
        if (window.pengenalBatik || n++ > 50) selesai(window.pengenalBatik || null);
        else setTimeout(cek, 100);
      })();
    });
  }

  function singkat(id) {
    var m = (window.MOTIF || []).filter(function (x) { return x.id === id; })[0];
    return m ? m.singkat : '';
  }

  function kartu(wadah) {
    wadah.hidden = false;
    wadah.textContent = '';
    var k = el('div', 'hs-kartu');
    wadah.appendChild(k);
    return k;
  }

  function peringatan() {
    var a = el('div', 'hs-awas');
    a.setAttribute('role', 'note');
    a.insertAdjacentHTML('beforeend', IKON_AWAS);
    a.appendChild(el('span', null, PERINGATAN));
    return a;
  }

  function tampilHasil(k, h) {
    k.textContent = '';
    k.appendChild(el('p', 'hs-label', h.yakin ? 'Kemungkinan terbesar' : 'Belum yakin'));
    k.appendChild(el('h2', 'hs-judul', h.yakin ? h.nama : 'Motif belum bisa dipastikan'));
    k.appendChild(el('p', 'hs-teks', h.yakin
      ? (h.singkat || '')
      : 'Coba foto lebih dekat dan lebih terang, dengan kain memenuhi bingkai. Ini tiga tebakan terdekat.'));

    k.appendChild(el('p', 'hs-label', '3 kemungkinan'));
    var ul = el('ol', 'hs-daftar');
    h.top.forEach(function (t, i) {
      var li = el('li', i === 0 && h.yakin ? 'pertama' : '');
      var baris = el('div', 'hs-baris');
      baris.appendChild(el('b', null, (i + 1) + '. ' + t.nama));
      var persen = Math.round(t.p * 100);
      baris.appendChild(el('span', null, persen + '%'));
      li.appendChild(baris);
      var batang = el('div', 'hs-batang');
      var isi = el('i');
      isi.style.width = Math.max(persen, 2) + '%';
      batang.appendChild(isi);
      li.appendChild(batang);
      var s = singkat(t.id);
      if (s) li.appendChild(el('small', null, s));
      if (t.id !== 'lainnya') {
        var a = el('a', null, 'Lihat makna ' + t.nama);
        a.href = 'motifjogja.html?motif=' + encodeURIComponent(t.id);   // cadangan kalau kartu belum termuat
        a.setAttribute('data-motif', t.id);                              // diurus kartu-motif.js (popup)
        li.appendChild(a);
      }
      ul.appendChild(li);
    });
    k.appendChild(ul);
    k.appendChild(peringatan());
  }

  /* analisisBatik(blob, wadah): blob = foto, wadah = elemen tempat hasil ditulis */
  window.analisisBatik = function (blob, wadah) {
    var saya = ++nomor;
    var k = kartu(wadah);
    var st = el('div', 'hs-status');
    st.appendChild(el('span', 'hs-putar'));
    var tt = el('div');
    tt.appendChild(el('div', null, 'Menganalisis foto…'));
    tt.appendChild(el('div', 'hs-kecil', 'Tunggu.'));
    st.appendChild(tt);
    k.appendChild(st);
    wadah.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    return tungguPengenal()
      .then(function (f) { return f ? f(blob) : null; })
      .then(function (h) {
        if (saya !== nomor) return;            // sudah ada foto yang lebih baru
        if (!h) {
          k.textContent = '';
          k.appendChild(el('h2', 'hs-judul', 'Pengenalan motif belum aktif'));
          k.appendChild(el('p', 'hs-teks', 'Model belum bisa dimuat (periksa sambungan internet). Sementara itu, cocokkan fotomu dengan motif di halaman Motif khas Yogyakarta.'));
          var a = el('a', 'btn emas', 'Lihat motif khas Yogyakarta');
          a.href = 'motifjogja.html';
          k.appendChild(a);
          return;
        }
        tampilHasil(k, h);
        muatKartu();
        wadah.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      })
      .catch(function () {
        if (saya !== nomor) return;
        k.textContent = '';
        k.appendChild(el('h2', 'hs-judul', 'Terjadi kendala'));
        k.appendChild(el('p', 'hs-teks', 'Foto belum bisa dianalisis. Coba pilih atau ambil foto lain.'));
      });
  };

  /* Layar loading: tampil di scan.html selama model diunduh/disiapkan */
  (function layarMuat() {
    if (!document.getElementById('pilihan')) return;          // hanya di scan.html
    var o = el('div', 'muat-layar');
    o.setAttribute('role', 'status');
    o.setAttribute('aria-live', 'polite');
    o.innerHTML =
      '<div class="muat-isi">' +
        '<span class="muat-putar" aria-hidden="true"></span>' +
        '<h2>Menyiapkan pengenal batik</h2>' +
        '<p class="muat-ket">Sedang mengunduh model.</p>' +
        '<div class="muat-batang"><i></i></div>' +
        '<p class="muat-persen">0%</p>' +
        '<button class="muat-lewati" type="button" hidden>Lewati dulu</button>' +
      '</div>';
    var isi = o.querySelector('.muat-batang i'), pct = o.querySelector('.muat-persen'), lewati = o.querySelector('.muat-lewati');
    document.body.appendChild(o);
    document.documentElement.classList.add('kunci');

    var selesai = false;
    function tutup() {
      if (selesai) return;
      selesai = true;
      document.documentElement.classList.remove('kunci');
      o.classList.add('selesai');
      setTimeout(function () { o.remove(); }, 400);
    }
    function ubah(s) {
      if (!s) return;
      isi.style.width = s.persen + '%';
      pct.textContent = s.persen + '%';
      if (s.fase === 'siap' || s.fase === 'gagal') tutup();
    }
    window.addEventListener('modelstatus', function (e) { ubah(e.detail); });
    ubah(window.statusModel);
    lewati.addEventListener('click', tutup);
    setTimeout(function () { lewati.hidden = false; }, 15000);
  })();
})();
