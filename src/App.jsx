import { useEffect, useRef, useState } from 'react'

const APK = '/Gera-Saku.apk'
const APP_URL = 'https://gera-saku.vercel.app/'
const WA_URL = 'https://wa.me/628111303098?text=' + encodeURIComponent('Halo Gera Saku, saya butuh bantuan.')

const rp = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID')
const num = 'font-mono tabular-nums whitespace-nowrap'
const label = 'font-mono text-[11px] uppercase tracking-wider text-slate-500'
const btnBase = 'inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors'
const btnPrimary = `${btnBase} bg-[#2A2E39] text-white hover:bg-[#1c1f27]`
const btnSecondary = `${btnBase} border border-slate-300 bg-white text-slate-900 hover:border-slate-900`
const btnCyan = `${btnBase} bg-[#61E3FC] text-slate-900 hover:bg-[#3fd6f3]`
const h2 = 'mt-3 max-w-2xl text-3xl font-extrabold leading-tight tracking-[-0.03em] text-slate-900 sm:text-4xl'

// Warna tombol juga lewat inline style supaya tetap tampil di pratinjau yang tidak mengenal class arbitrer.
const INLINE = {
  'bg-[#2A2E39]': { backgroundColor: '#2A2E39', color: '#ffffff' },
  'bg-[#61E3FC]': { backgroundColor: '#61E3FC', color: '#0f172a' },
}
const inlineStyle = (cls) => Object.entries(INLINE).find(([k]) => cls.includes(k))?.[1]

/* ---------- Ikon & potongan kecil ---------- */

const svgProps = { viewBox: '0 0 20 20', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
const DownloadIcon = () => <svg {...svgProps} className="h-4 w-4"><path d="M10 3v9m0 0-3.5-3.5M10 12l3.5-3.5M4 16h12" /></svg>
const CheckIcon = ({ className = 'text-emerald-600' }) => <svg {...svgProps} className={`h-4 w-4 shrink-0 ${className}`}><path d="M4 10.5 8 14.5 16 6" /></svg>

function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <img src="/logo.png" alt="Logo Gera Saku" className="h-8 w-8 object-contain" />
      <span className="text-[17px] font-bold tracking-tight text-slate-900">Gera Saku</span>
    </span>
  )
}

function AppLink({ children, className = btnSecondary }) {
  return <a href={APP_URL} target="_blank" rel="noopener noreferrer" className={className} style={inlineStyle(className)}>{children}</a>
}

function SectionHead({ kicker, title, text }) {
  return (
    <>
      <p className={label}>{kicker}</p>
      <h2 className={h2}>{title}</h2>
      {text && <p className="mt-4 max-w-2xl text-slate-600">{text}</p>}
    </>
  )
}

/* ---------- Navbar ---------- */

function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href="#top" aria-label="Gera Saku, ke atas" className="flex shrink-0 items-center gap-2">
          <img src="/logo.png" alt="Gera Saku" className="h-7 w-7 shrink-0 object-contain" />
          <span className="whitespace-nowrap font-bold tracking-tight text-slate-900">Gera Saku</span>
        </a>
        <nav aria-label="Utama" className="hidden items-center gap-7 whitespace-nowrap text-sm text-slate-600 md:flex">
          <a href="#fitur" className="hover:text-slate-900">Fitur</a>
          <a href="#mulai" className="hover:text-slate-900">Cara Pakai</a>
          <a href="#biaya" className="hover:text-slate-900">Harga</a>
          <a href="#faq" className="hover:text-slate-900">FAQ</a>
        </nav>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <AppLink className="whitespace-nowrap px-2 py-2 text-sm font-medium text-slate-700 hover:text-slate-900">Masuk</AppLink>
          <AppLink className="whitespace-nowrap rounded-lg bg-[#2A2E39] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1c1f27] sm:text-sm">Mulai Gratis</AppLink>
        </div>
      </div>
    </header>
  )
}

/* ---------- 1. Hero + mini POS ---------- */

const MENU = [['Es Kopi Susu Gula Aren', 18000], ['Roti Bakar Coklat', 15000], ['Matcha Latte', 22000]]

function MiniPos() {
  const [qty, setQty] = useState([1, 0, 0])
  const [receipt, setReceipt] = useState(null)
  const change = (i, d) => setQty((q) => q.map((n, j) => (j === i ? Math.max(0, n + d) : n)))
  const lines = MENU.map(([name, price], i) => ({ name, price, n: qty[i] })).filter((l) => l.n > 0)
  const total = lines.reduce((t, l) => t + l.price * l.n, 0)
  const stepBtn = 'grid h-8 w-8 place-items-center border border-slate-300 bg-white text-base font-semibold text-slate-900 transition-colors hover:border-slate-900'
  return (
    <div className="mx-auto w-full max-w-sm border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <span className="text-sm font-bold text-slate-900">Kasir</span>
        <span className={label}>{receipt ? 'Struk' : 'Contoh interaktif'}</span>
      </div>
      {receipt ? (
        <div className="px-4 py-4">
          <ul className="divide-y divide-slate-200 text-sm">
            {receipt.lines.map((l) => (
              <li key={l.name} className="flex items-start justify-between gap-3 py-2.5">
                <span className="text-slate-700">{l.name} <span className="text-slate-400">x{l.n}</span></span>
                <span className={`${num} text-slate-900`}>{rp(l.price * l.n)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900"><span>Total</span><span className={num}>{rp(receipt.total)}</span></p>
          <p className="mt-3 text-xs text-slate-500">Simulasi. Tidak ada data yang tersimpan.</p>
          <button onClick={() => { setReceipt(null); setQty([1, 0, 0]) }} className={`${btnSecondary} mt-4 w-full`}>Transaksi Baru</button>
        </div>
      ) : (
        <div className="px-4 py-4">
          <ul className="divide-y divide-slate-200">
            {MENU.map(([name, price], i) => (
              <li key={name} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-snug text-slate-900">{name}</p>
                  <p className={`mt-0.5 text-xs text-slate-500 ${num}`}>{rp(price)}</p>
                </div>
                {qty[i] === 0 ? (
                  <button onClick={() => change(i, 1)} aria-label={`Tambah ${name}`} className={stepBtn}>+</button>
                ) : (
                  <div className="flex shrink-0 items-center gap-2">
                    <button onClick={() => change(i, -1)} aria-label={`Kurangi ${name}`} className={stepBtn}>−</button>
                    <span className={`w-5 text-center text-sm font-semibold text-slate-900 ${num}`} aria-label={`Jumlah ${name}`}>{qty[i]}</span>
                    <button onClick={() => change(i, 1)} aria-label={`Tambah ${name}`} className={stepBtn}>+</button>
                  </div>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center justify-between border-t border-slate-200 pt-4">
            <span className="text-sm text-slate-600">Subtotal</span>
            <span className={`text-lg font-bold text-slate-900 ${num}`} data-testid="subtotal">{rp(total)}</span>
          </div>
          <button disabled={total === 0} onClick={() => setReceipt({ lines, total })} className={`${btnPrimary} mt-4 w-full disabled:cursor-not-allowed disabled:opacity-40`} style={total === 0 ? { ...inlineStyle(btnPrimary), opacity: 0.4 } : inlineStyle(btnPrimary)}>Bayar / Cetak Struk</button>
        </div>
      )}
    </div>
  )
}

function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl gap-12 px-4 pb-20 pt-10 sm:px-6 sm:pt-16 lg:grid-cols-12 lg:items-center lg:gap-10">
      <div className="lg:col-span-7">
        <p className="inline-block border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700">Aplikasi Kasir & HPP UMKM <span aria-hidden="true" className="px-1 text-slate-300">•</span> Ringan di HP</p>
        <h1 className="mt-5 text-[2.1rem] font-extrabold leading-[1.1] tracking-[-0.035em] text-slate-900 sm:text-5xl lg:text-[3.1rem]">
          Kasir saku, hitung HPP, dan catatan keuangan usaha dalam satu tempat.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Catat transaksi harian, hitung modal resep biar nggak boncos, pantau kasbon pelanggan, sampai kirim invoice PDF berlogo toko sendiri. Langsung jalan dari browser HP.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <AppLink className={`${btnPrimary} px-5 py-3`}>Pakai Gratis Sekarang</AppLink>
          <AppLink className={`${btnSecondary} px-5 py-3`}>Coba Akun Demo</AppLink>
        </div>
        <ul className="mt-6 flex flex-col gap-2 text-sm text-slate-700 sm:flex-row sm:flex-wrap sm:gap-x-6">
          {['Gratis untuk mulai', 'Tanpa kartu kredit', 'Data tersimpan aman di cloud'].map((t) => <li key={t} className="flex items-center gap-2"><CheckIcon className="text-emerald-600" />{t}</li>)}
        </ul>
      </div>
      <div className="lg:col-span-5"><MiniPos /></div>
    </section>
  )
}

/* ---------- 2. Cocok untuk usaha apa saja ---------- */

const BUSINESS = [
  { name: 'Kedai Kopi & Minuman', points: [
    ['Resep dan takaran beda-beda', 'Masukkan bahan per resep di kalkulator HPP, jadi modal tiap cup kelihatan jelas.'],
    ['Harga jual sering ragu', 'Lihat margin per cup dan BEP sebelum menetapkan harga menu baru.'],
    ['Pembayaran QRIS', 'Tampilkan QRIS toko sendiri langsung saat pembeli bayar.'],
  ] },
  { name: 'Warung Makan & Katering', points: [
    ['Jam makan siang penuh antrean', 'Input pesanan cepat dari HP, diskon bisa nominal atau persen.'],
    ['Pesanan katering', 'Kirim invoice PDF rapi ke pemesan lewat WhatsApp.'],
    ['Pelanggan langganan ngutang', 'Catat kasbon di buku piutang supaya tidak lupa ditagih.'],
  ] },
  { name: 'Toko Kelontong & Retail', points: [
    ['Uang masuk dan keluar tiap hari', 'Catat pemasukan dan pengeluaran operasional di arus kas.'],
    ['Kasbon tetangga dan langganan', 'Buku piutang menyimpan siapa berutang berapa.'],
    ['Karyawan ikut jaga kasir', 'PIN Kasir dan PIN Owner memisahkan akses, pembatalan tercatat di Void Log.'],
  ] },
  { name: 'Toko Kue & Reseller', points: [
    ['Produksi per batch', 'Hitung HPP dan titik balik modal (BEP) tiap batch produksi.'],
    ['Pembeli minta tagihan', 'Invoice PDF berlogo toko sendiri, terlihat lebih profesional.'],
    ['Rekap akhir bulan', 'Unduh laporan bulanan atau keseluruhan dalam PDF dan CSV.'],
  ] },
]

function BusinessTypes() {
  const [tab, setTab] = useState(0)
  const onKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (tab + (e.key === 'ArrowRight' ? 1 : BUSINESS.length - 1)) % BUSINESS.length
    setTab(next)
    document.getElementById(`btab-${next}`)?.focus()
  }
  const b = BUSINESS[tab]
  return (
    <section id="usaha" className="border-y border-slate-200 bg-[#F8FAFC]">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHead kicker="Jenis usaha" title="Cocok untuk usaha apa saja?" />
        <div role="tablist" aria-label="Jenis usaha" onKeyDown={onKey} className="mt-10 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {BUSINESS.map((x, i) => (
            <button key={x.name} id={`btab-${i}`} role="tab" aria-selected={tab === i} aria-controls="bpanel" tabIndex={tab === i ? 0 : -1} onClick={() => setTab(i)}
              style={tab === i ? { backgroundColor: '#2A2E39', color: '#ffffff' } : undefined}
              className={`border p-3 text-left text-sm font-bold leading-snug transition-colors sm:p-4 ${tab === i ? 'border-[#2A2E39] bg-[#2A2E39] text-white' : 'border-slate-200 bg-white text-slate-900 hover:border-slate-400'}`}>
              {x.name}
            </button>
          ))}
        </div>
        <div id="bpanel" role="tabpanel" aria-labelledby={`btab-${tab}`} className="mt-4 border border-slate-200 bg-white p-6 sm:p-8">
          <h3 className="text-2xl font-bold tracking-tight text-slate-900">{b.name}</h3>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {b.points.map(([t, d], i) => (
              <li key={t}>
                <span className={label}>0{i + 1}</span>
                <p className="mt-2 font-semibold text-slate-900">{t}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ---------- 3. Fitur utama (baris bergantian) ---------- */

const FEATURE_GROUPS = [
  { title: 'Kasir POS Cepat & QRIS Toko Sendiri', text: 'Input pesanan cepat di jam ramai, atur diskon nominal atau persen, dan tampilkan gambar QRIS toko sendiri saat pembayaran. Ada proteksi PIN Kasir dan PIN Owner, lengkap dengan catatan alasan pembatalan (Void Log).' },
  { title: 'Kalkulator HPP & Hitung BEP Otomatis', text: 'Masukkan daftar bahan baku per kategori untuk menghitung modal asli per porsi atau produk, sekaligus tahu berapa unit yang harus terjual untuk balik modal (Break-Even Point).' },
  { title: 'Arus Kas, Buku Piutang & Laporan PDF/CSV', text: 'Catat pemasukan dan pengeluaran operasional harian, kelola daftar kasbon pelanggan agar tidak lupa ditagih, lalu unduh laporan bulanan maupun keseluruhan dalam format PDF dan CSV.' },
  { title: 'Invoice PDF Berlogo & Multi-Cabang', text: 'Kirim bukti transaksi rapi dengan logo toko kustom langsung ke WhatsApp pembeli. Data bisa sinkron antar-HP, dan satu akun bisa mengelola lebih dari satu cabang.' },
  { title: 'Mode Demo Terpisah & Bisa Dipasang di HP', text: 'Coba semua alur pakai data simulasi tanpa mencampur pembukuan toko asli. Kalau sudah cocok, pasang aplikasinya lewat APK Android.', actions: true },
]

function Features() {
  return (
    <section id="fitur" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHead kicker="Fitur" title="Fitur yang dipakai tiap hari di toko." />
      <div className="mt-10 border-t border-slate-200">
        {FEATURE_GROUPS.map((f, i) => (
          <article key={f.title} className="grid gap-4 border-b border-slate-200 py-8 md:grid-cols-2 md:gap-12 md:py-10">
            <div className={i % 2 ? 'md:order-2' : ''}>
              <span className={label}>0{i + 1}</span>
              <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">{f.title}</h3>
            </div>
            <div className={i % 2 ? 'md:order-1' : ''}>
              <p className="leading-relaxed text-slate-600">{f.text}</p>
              {f.actions && (
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <AppLink className={btnPrimary}>Coba di Browser</AppLink>
                  <a href={APK} download="Gera-Saku.apk" className={btnSecondary}><DownloadIcon /> Install APK</a>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ---------- 4. Mulai dalam 3 langkah ---------- */

function How() {
  const steps = [
    ['Buka dari Browser HP', <>Akses aplikasinya tanpa perlu beli mesin kasir khusus. Mau versi APK? <a href={APK} download="Gera-Saku.apk" className="underline decoration-[#61E3FC] decoration-2 underline-offset-4">Unduh APK Android</a>.<span className="mt-4 block"><AppLink className={btnPrimary}>Buka Aplikasi</AppLink></span></>],
    ['Tes Pakai Demo atau Isi Menu', 'Coba alur transaksi dengan data demo, atau langsung input produk dan modal HPP tokomu.'],
    ['Catat Jualan & Pantau Laba', 'Transaksi tercatat rapi setiap hari dan laporan siap diunduh kapan saja.'],
  ]
  return (
    <section id="mulai" className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHead kicker="Cara pakai" title="Mulai dalam 3 langkah." />
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map(([title, text], i) => (
            <li key={title} className="flex flex-col border border-slate-200 bg-white p-6">
              <span className="grid h-9 w-9 place-items-center border border-slate-300 font-mono text-sm font-semibold text-slate-900">{i + 1}</span>
              <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-slate-500">
          Memasang APK di luar Play Store? Kalau muncul peringatan "sumber tidak dikenal", pilih Tetap Download atau Izinkan.
        </p>
      </div>
    </section>
  )
}

/* ---------- 5. Soal biaya ---------- */

const PRO = {
  bulanan: { price: 'Rp 9.800', per: '/ bulan', normal: 'Rp 29.000 / bulan', badge: 'Promo Pendaftar Awal', note: null, lead: 'Membuka:' },
  tahunan: { price: 'Rp 250.000', per: '/ tahun', normal: 'Rp 348.000 / tahun', badge: 'Hemat 28%', note: 'Hemat Rp 98.000 untuk pemakaian setahun penuh.', lead: 'Seluruh fitur Pro aktif:' },
}
const PRO_FEATURES = ['Invoice PDF berlogo toko kustom', 'Ekspor laporan PDF & CSV bulanan/penuh', 'PIN Owner & Void Log', 'Sinkronisasi multi-perangkat', 'Multi-cabang']
const STARTER_FEATURES = ['Catat transaksi kasir harian', 'Perhitungan HPP dasar']

function ProCard({ p, name }) {
  return (
    <article className="relative flex flex-col border-2 border-[#2A2E39] bg-white p-6 sm:p-8">
      <span className="absolute -top-3 left-6 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-900" style={{ backgroundColor: '#61E3FC' }}>{p.badge}</span>
      <h3 className="text-xl font-bold tracking-tight text-slate-900">{name}</h3>
      <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
        <span className={`text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl ${num}`}>{p.price}</span>
        <span className="text-sm text-slate-500">{p.per}</span>
      </p>
      <p className="mt-1 text-sm text-slate-500">Harga normal <s className={num}>{p.normal}</s></p>
      {p.note && <p className="mt-2 text-sm font-semibold text-emerald-700">{p.note}</p>}
      <p className="mt-6 text-sm font-semibold text-slate-900">{p.lead}</p>
      <ul className="mt-3 flex-1 space-y-3 text-sm text-slate-700">{PRO_FEATURES.map((f) => <li key={f} className="flex gap-2.5"><CheckIcon />{f}</li>)}</ul>
      <AppLink className={`${btnPrimary} mt-8 w-full`}>Buka Aplikasi</AppLink>
    </article>
  )
}

function Pricing() {
  return (
    <section id="biaya" className="border-y border-slate-200 bg-[#F8FAFC]">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHead kicker="Harga" title="Soal Biaya, Biar Jelas" />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <article className="flex flex-col border border-slate-200 bg-white p-6 sm:p-8">
            <h3 className="text-xl font-bold tracking-tight text-slate-900">Starter</h3>
            <p className="mt-4"><span className={`text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl ${num}`}>Rp 0</span></p>
            <p className="mt-1 text-sm text-slate-500">Gratis</p>
            <p className="mt-6 text-sm font-semibold text-slate-900">Untuk mulai mencatat:</p>
            <ul className="mt-3 flex-1 space-y-3 text-sm text-slate-700">{STARTER_FEATURES.map((f) => <li key={f} className="flex gap-2.5"><CheckIcon />{f}</li>)}</ul>
            <AppLink className={`${btnSecondary} mt-8 w-full`}>Pakai Gratis</AppLink>
          </article>
          <ProCard p={PRO.bulanan} name="Pro Bulanan" />
          <ProCard p={PRO.tahunan} name="Pro Tahunan" />
        </div>
      </div>
    </section>
  )
}

/* ---------- TESTIMONI ---------- */

/*
  Cara ganti: edit 3 objek di bawah. Struktur JSX di bawahnya tidak perlu diubah.
  Tambah atau kurangi objek sesuka kamu (grid menyesuaikan).
*/
const TESTIMONIALS = [
  {
    avatarUrl: '', // link image CDN (https://...) atau path lokal di folder public (misal '/testimoni/rina.jpg'). Kosong = tampil inisial nama.
    name: 'Nama Pengguna', // nama pemberi ulasan (kartu 1: saran fokus Kalkulator HPP & BEP)
    storeName: 'Nama Toko / Usaha', // nama toko atau usaha
    quote: 'Tulis ulasan asli pengguna di sini, 1-2 kalimat.', // isi ulasan
  },
  {
    avatarUrl: '', // link image CDN atau path lokal (kartu 2: saran fokus kasir HP, QRIS kustom, catatan piutang)
    name: 'Nama Pengguna',
    storeName: 'Nama Toko / Usaha',
    quote: 'Tulis ulasan asli pengguna di sini, 1-2 kalimat.',
  },
  {
    avatarUrl: '', // link image CDN atau path lokal (kartu 3: saran fokus invoice PDF berlogo dan PIN Owner)
    name: 'Nama Pengguna',
    storeName: 'Nama Toko / Usaha',
    quote: 'Tulis ulasan asli pengguna di sini, 1-2 kalimat.',
  },
]

function Avatar({ url, name }) {
  const [broken, setBroken] = useState(false)
  if (url && !broken) {
    return <img src={url} alt={name} loading="lazy" onError={() => setBroken(true)} className="h-14 w-14 rounded-full border border-slate-200 object-cover" />
  }
  return (
    <span aria-hidden="true" className="grid h-14 w-14 place-items-center rounded-full border border-slate-200 bg-slate-100 text-xl font-bold text-slate-700">
      {name.trim().charAt(0).toUpperCase() || '?'}
    </span>
  )
}

function Testimonials() {
  return (
    <section id="testimoni" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.03em] text-slate-900 sm:text-4xl">Testimoni</h2>
        <ul className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <li key={i} className="flex flex-col border border-slate-200 bg-white p-6 sm:p-7">
              <Avatar url={t.avatarUrl} name={t.name} />
              <p className="mt-5 text-base font-bold text-slate-900">{t.name}</p>
              <p className="mt-0.5 font-mono text-xs uppercase tracking-wider text-slate-500">{t.storeName}</p>
              <blockquote className="mt-5 border-t border-slate-200 pt-5 text-sm leading-relaxed text-slate-600">“{t.quote}”</blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- FAQ ---------- */

const FAQS = [
  ['Apakah wajib instal aplikasi berat?', 'Tidak. Gera Saku jalan ringan di browser HP maupun desktop. Kalau mau, kamu juga bisa memasangnya lewat APK Android. Tidak perlu HP spek tinggi atau mesin kasir tambahan.'],
  ['Apakah data aman kalau ganti HP?', 'Data toko tersimpan di cloud dan terikat ke akunmu. Setelah ganti HP, masuk ke akun yang sama. Kalau data belum muncul, refresh atau buka ulang halaman, karena sinkronisasi lintas perangkat masih terus disempurnakan.'],
  ['Apa bedanya akun demo dengan toko asli?', 'Akun demo memakai data contoh yang dipisahkan dari pembukuan toko asli, jadi aman dipakai coba-coba. Setelah cocok, buat akun toko untuk mencatat transaksi milikmu sendiri.'],
  ['Bagaimana cara aktivasi paket Pro?', 'Masuk ke akun tokomu di aplikasi, lalu pilih paket Pro. Pilih Bulanan atau Tahunan sesuai kebutuhan; paket Tahunan lebih hemat.'],
  ['Apakah ada pengaturan stok barang per menu?', 'Tidak ada fitur manajemen stok per menu. Kamu cukup membuat kategori dan daftar menu siap pakai untuk dicatat saat transaksi, sementara perhitungan modal terbantu lewat fitur HPP, BEP, dan margin.'],
]

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="border-y border-slate-200 bg-[#F8FAFC]">
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.03em] text-slate-900 sm:text-4xl">FAQ</h2>
        <div className="mt-8 border-t border-slate-200">
          {FAQS.map(([q, a], i) => {
            const active = open === i
            return (
              <div key={q} className="border-b border-slate-200">
                <h3>
                  <button
                    id={`faq-q${i}`}
                    onClick={() => setOpen(active ? -1 : i)}
                    aria-expanded={active}
                    aria-controls={`faq-a${i}`}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-slate-900 transition-colors hover:text-slate-600"
                  >
                    <span>{q}</span>
                    <span aria-hidden="true" className={`grid h-7 w-7 shrink-0 place-items-center border font-mono text-base transition-colors ${active ? 'border-slate-900 bg-[#61E3FC]' : 'border-slate-300'}`}>{active ? '−' : '+'}</span>
                  </button>
                </h3>
                <div id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`} hidden={!active}>
                  <p className="max-w-2xl pb-6 text-sm leading-relaxed text-slate-600 sm:text-base">{a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// TODO: ganti dengan teks kebijakan resmi sebelum rilis. Ini ringkasan, bukan dokumen hukum.
const LEGAL = {
  privasi: ['Kebijakan Privasi', [
    'Data kasir dipisahkan dari laporan laba owner melalui PIN.',
    'Data toko tersimpan aman di cloud.',
  ]],
  keamanan: ['Keamanan Data', [
    'Mode kasir tidak menampilkan laba bersih. Laporan laba hanya terbuka dengan PIN owner.',
    'Data toko tersimpan aman di cloud.',
  ]],
}

function LegalDialog({ kind, onClose }) {
  const ref = useRef(null)
  const [title, paragraphs] = LEGAL[kind]
  useEffect(() => {
    const d = ref.current
    if (!d.open) d.showModal()
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-labelledby="legal-title"
      className="w-[calc(100%-2rem)] max-w-md rounded-2xl border border-slate-200 bg-white p-0 text-slate-600 backdrop:bg-slate-900/60"
    >
      <div className="p-6">
        <h2 id="legal-title" className="text-xl font-bold tracking-tight text-slate-900">{title}</h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed">{paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
        <button onClick={() => ref.current.close()} className={`${btnSecondary} mt-6 w-full`}>Tutup</button>
      </div>
    </dialog>
  )
}

/* ---------- CTA penutup ---------- */

function Cta() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="flex flex-col items-start justify-between gap-6 bg-[#2A2E39] p-8 sm:p-10 md:flex-row md:items-center" style={{ backgroundColor: '#2A2E39' }}>
        <div className="max-w-xl">
          <h2 className="text-2xl font-extrabold leading-tight tracking-[-0.02em] text-white sm:text-3xl">Coba dulu, gratis. Tanpa kartu kredit.</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">Buka dari browser HP, pakai akun demo, lalu isi menu tokomu kalau sudah cocok.</p>
        </div>
        <AppLink className={`${btnCyan} shrink-0 px-5 py-3`}>Buka Gera Saku Sekarang</AppLink>
      </div>
    </section>
  )
}

const footLink = 'text-slate-600 transition-colors hover:text-slate-900'

function Footer() {
  const [legal, setLegal] = useState(null)
  return (
    <footer className="border-t border-slate-200 bg-[#F8FAFC]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600">Gera Saku adalah aplikasi kasir untuk UMKM. Catat penjualan, cocokkan laci, dan hitung HPP serta harga jual aman dari potongan.</p>
          <p className="mt-3 max-w-xs text-xs text-slate-500">Bagian dari ekosistem Project Gera (Gera Resource).</p>
        </div>
        <nav aria-label="Navigasi produk">
          <p className={label}>Produk</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href="#usaha" className={footLink}>Jenis Usaha</a></li>
            <li><a href="#fitur" className={footLink}>Fitur</a></li>
            <li><a href="#mulai" className={footLink}>Cara Pakai</a></li>
            <li><a href="#biaya" className={footLink}>Harga</a></li>
          </ul>
        </nav>
        <nav aria-label="Akses aplikasi">
          <p className={label}>Akses Aplikasi</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href={APP_URL} target="_blank" rel="noopener noreferrer" className={footLink}>Buka Web App</a></li>
            <li><a href={APK} download="Gera-Saku.apk" className={footLink}>Download APK Android</a></li>
            <li><a href={APP_URL} target="_blank" rel="noopener noreferrer" className={footLink}>Coba Akun Demo</a></li>
          </ul>
        </nav>
        <div>
          <p className={label}>Bantuan & Privasi</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><button onClick={() => setLegal('privasi')} className={footLink}>Kebijakan Privasi</button></li>
            <li><button onClick={() => setLegal('keamanan')} className={footLink}>Keamanan Data</button></li>
          </ul>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer" className={`${btnSecondary} mt-6`}>Bantuan via WhatsApp</a>
        </div>
      </div>
      <div className="border-t border-slate-200">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© 2026 Gera Saku — Project GERA.</p>
          <p>Dirancang ringan untuk operasional UMKM Indonesia.</p>
        </div>
      </div>
      {legal && <LegalDialog key={legal} kind={legal} onClose={() => setLegal(null)} />}
    </footer>
  )
}

/* ---------- Halaman ---------- */

export default function App() {
  return (
    <div className="min-h-screen scroll-smooth bg-white font-sans text-slate-600 antialiased [&_section[id]]:scroll-mt-20">
      <Navbar />
      <main>
        <Hero />
        <BusinessTypes />
        <Features />
        <How />
        <Pricing />
        <Testimonials />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
