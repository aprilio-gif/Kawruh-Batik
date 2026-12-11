// ---------- Elemen ----------
const body = document.body;
const root = document.documentElement;
const tombol = document.getElementById('tombol');
const searchbtn = document.getElementById('searchbtn');
const menu = document.getElementById('menu');
const searchb = document.getElementById('searchb');
const scrim = document.getElementById('scrim');
const form = document.getElementById('searchform');
const q = document.getElementById('q');
const klir = document.getElementById('klir');
const batal = document.getElementById('batal');
const label = document.getElementById('label');
const hasil = document.getElementById('hasil');
const kosong = document.getElementById('kosong');

let active = null;

// ---------- Buka / tutup panel ----------
function kunci(on) {
  root.classList.toggle('kunci', on);
  body.classList.toggle('kunci', on);
}

function buka(nama) {
  active = nama;
  menu.classList.toggle('muncul', nama === 'menu');
  searchb.classList.toggle('muncul', nama === 'search');
  scrim.classList.toggle('muncul', nama === 'search');
  tombol.classList.toggle('open', nama === 'menu');
  tombol.setAttribute('aria-expanded', String(nama === 'menu'));
  searchbtn.setAttribute('aria-expanded', String(nama === 'search'));
  kunci(true);
  if (nama === 'search') q.focus({ preventScroll: true });
}

function tutup() {
  active = null;
  menu.classList.remove('muncul');
  searchb.classList.remove('muncul');
  scrim.classList.remove('muncul');
  tombol.classList.remove('open');
  tombol.setAttribute('aria-expanded', 'false');
  searchbtn.setAttribute('aria-expanded', 'false');
  kunci(false);
  q.blur();
  q.value = '';
  saring('');
}

tombol.addEventListener('click', () => { active ? tutup() : buka('menu'); });
searchbtn.addEventListener('click', () => buka('search'));
batal.addEventListener('click', tutup);
scrim.addEventListener('click', tutup);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && active) tutup();
});

// ---------- Animasi bertahap link menu ----------
menu.querySelectorAll('a').forEach((a, i) => a.style.setProperty('--i', i));

// ---------- Tautan cepat (diambil dari menu) + pencarian motif batik ----------
const panah =
  '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" ' +
  'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M5 12h14M13 6l6 6-6 6"/></svg>';

const tautanCepat = Array.from(menu.querySelectorAll('a')).map(a => ({
  teks: a.textContent.trim(),
  href: a.getAttribute('href')
}));

function barisBaru(i, href, judul, sub) {
  const li = document.createElement('li');
  li.style.setProperty('--n', i);
  const link = document.createElement('a');
  link.href = href;
  const kiri = document.createElement('span');
  kiri.className = 'kiri';
  const nm = document.createElement('span');
  nm.append(...judul);
  kiri.appendChild(nm);
  if (sub) {
    const kecil = document.createElement('small');
    kecil.textContent = sub;
    kiri.appendChild(kecil);
  }
  link.appendChild(kiri);
  link.insertAdjacentHTML('beforeend', panah);
  li.appendChild(link);
  return li;
}

function tebal(asli, kata) {
  const i = asli.toLowerCase().indexOf(kata);
  if (i < 0) return [asli];
  const b = document.createElement('b');
  b.textContent = asli.slice(i, i + kata.length);
  return [asli.slice(0, i), b, asli.slice(i + kata.length)];
}

// Data motif ada di motif.js; dimuat otomatis kalau halaman belum memuatnya.
let antreMotif = null;
function muatMotif(selesai) {
  if (window.MOTIF) return selesai();
  if (antreMotif) { antreMotif.push(selesai); return; }
  antreMotif = [selesai];
  const s = document.createElement('script');
  s.src = 'motif.js';
  const lanjut = () => { const a = antreMotif; antreMotif = null; a.forEach(f => f()); };
  s.onload = lanjut;
  s.onerror = lanjut;
  document.head.appendChild(s);
}

function cariMotif(kata) {
  return (window.MOTIF || [])
    .map(m => {
      const nama = m.nama.toLowerCase();
      let skor = 0;
      if (nama.startsWith(kata)) skor = 3;
      else if (nama.includes(kata)) skor = 2;
      else if ((m.singkat + ' ' + m.makna).toLowerCase().includes(kata)) skor = 1;
      return { m, skor };
    })
    .filter(x => x.skor > 0)
    .sort((x, y) => y.skor - x.skor)
    .map(x => x.m);
}

// ---------- Kosong = tautan cepat; ada teks = cari motif batik ----------
function saring(teks) {
  const kata = teks.trim().toLowerCase();
  hasil.textContent = '';
  hasil.classList.toggle('mengetik', !!kata);
  let ada = 0;
  if (!kata) {
    tautanCepat.forEach((t, i) => { hasil.appendChild(barisBaru(i, t.href, [t.teks])); ada++; });
    label.textContent = 'Tautan Cepat';
  } else {
    cariMotif(kata).forEach((m, i) => {
      hasil.appendChild(barisBaru(i, 'motifjogja.html?motif=' + encodeURIComponent(m.id), tebal(m.nama, kata), m.singkat));
      ada++;
    });
    label.textContent = 'Motif batik';
  }
  label.hidden = ada === 0;
  kosong.textContent = 'Tidak ada motif batik yang cocok.';
  kosong.hidden = ada > 0;
  klir.hidden = q.value === '';
}

q.addEventListener('input', () => muatMotif(() => saring(q.value)));

klir.addEventListener('click', () => {
  q.value = '';
  saring('');
  q.focus();
});

// Enter -> buka hasil pertama
form.addEventListener('submit', e => {
  e.preventDefault();
  const pertama = hasil.querySelector('li a');
  if (pertama) window.location.href = pertama.href;
});

saring('');
muatMotif(() => saring(q.value));
