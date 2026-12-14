/* Pengenal motif batik di browser (tanpa server).
   Butuh file model-batik.json di folder yang sama (dibuat oleh latih_batik.ipynb).
   Kalau file itu belum ada, window.pengenalBatik mengembalikan null dan scan.html
   tampil seperti biasa (hanya foto). Model DINOv2-small (~25 MB) diunduh sekali lalu di-cache browser. */

const URL_TF = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2';

// Softmax dari bobot hasil pelatihan -> daftar {id, p} dari yang paling mungkin
export function hitung(f, m) {
  const z = m.W.map((w, i) => w.reduce((s, v, j) => s + v * f[j], m.b[i]));
  const mx = Math.max(...z);
  const e = z.map(v => Math.exp(v - mx));
  const t = e.reduce((a, b) => a + b, 0);
  return e.map((v, i) => ({ id: m.labels[i], p: v / t })).sort((a, b) => b.p - a.p);
}

// Fitur = [token CLS, rata-rata token patch], dinormalkan (sama persis dengan notebook)
export function ambilFitur(dims, data) {
  const N = dims[1], D = dims[2];
  const f = new Float32Array(2 * D);
  for (let j = 0; j < D; j++) f[j] = data[j];
  for (let t = 1; t < N; t++) for (let j = 0; j < D; j++) f[D + j] += data[t * D + j];
  for (let j = 0; j < D; j++) f[D + j] /= (N - 1);
  let n = 0;
  for (let j = 0; j < 2 * D; j++) n += f[j] * f[j];
  n = Math.sqrt(n) || 1;
  for (let j = 0; j < 2 * D; j++) f[j] /= n;
  return f;
}

// Status unduhan model, dibaca layar loading di scan.html (window.statusModel + event "modelstatus")
const status = { fase: 'unduh', persen: 0 };
const berkas = {};
function lapor(fase) {
  if (fase) status.fase = fase;
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('modelstatus', { detail: status }));
}
function progres(p) {
  if (p.status === 'progress' && p.file && p.total) {
    berkas[p.file] = { l: p.loaded, t: p.total };
    let l = 0, t = 0;
    for (const k in berkas) { l += berkas[k].l; t += berkas[k].t; }
    status.persen = Math.max(status.persen, Math.min(99, Math.round(l / t * 100)));
    lapor();
  }
}

let siap = null;
function muat() {
  if (!siap) siap = (async () => {
    const res = await fetch('model-batik.json', { cache: 'no-cache' });
    if (!res.ok) throw new Error('model-batik.json belum ada');
    const m = await res.json();
    const T = await import(URL_TF);
    const proses = await T.AutoProcessor.from_pretrained(m.model, { progress_callback: progres });
    const net = await T.AutoModel.from_pretrained(m.model, { dtype: m.dtype || 'q8', progress_callback: progres });
    status.persen = 100;
    lapor('siap');
    return { m, T, proses, net };
  })();
  return siap;
}

function info(id) {
  const k = (window.MOTIF || []).find(x => x.id === id);
  if (k) return { nama: k.nama, singkat: k.singkat };
  return id === 'lainnya' ? { nama: 'Bukan motif yang dikenal', singkat: '' } : { nama: id, singkat: '' };
}

async function pengenalBatik(blob) {
  let s;
  try { s = await muat(); } catch (e) { console.warn('Pengenal batik belum aktif:', e.message); return null; }
  const gambar = await s.T.RawImage.fromBlob(blob);
  const out = await s.net(await s.proses(gambar));
  const h = out.last_hidden_state;
  const top = hitung(ambilFitur(h.dims, h.data), s.m).slice(0, 3).map(x => ({ id: x.id, nama: info(x.id).nama, p: x.p }));
  const a = top[0];
  return { id: a.id, nama: a.nama, singkat: info(a.id).singkat, top, yakin: a.id !== 'lainnya' && a.p >= (s.m.ambang ?? 0.6) };
}

if (typeof window !== 'undefined') {
  window.pengenalBatik = pengenalBatik;
  window.statusModel = status;
  muat().catch(() => lapor('gagal'));   // mulai unduh model di latar belakang saat halaman dibuka
}
