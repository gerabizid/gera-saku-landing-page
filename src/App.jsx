import { useEffect, useRef, useState } from 'react'

const APK = '/Gera-Saku.apk'
const APP_URL = 'https://gera-saku.vercel.app/'
const WA_URL = 'https://wa.me/628111303098?text=' + encodeURIComponent('Halo Gera Saku, saya butuh bantuan.')

const rp = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID')
const num = 'font-mono tabular-nums whitespace-nowrap'
const label = 'font-mono text-[11px] uppercase tracking-wider text-slate-500'
const btnPrimary = 'inline-flex items-center justify-center gap-2 rounded-md bg-[#61E3FC] px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-[#3fd6f3]'
const btnSecondary = 'inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-900'
const h2 = 'mt-4 max-w-2xl text-3xl font-extrabold leading-tight tracking-[-0.03em] text-slate-900 sm:text-4xl'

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
  // warna cyan juga lewat inline style supaya tetap tampil di pratinjau yang tidak mengenal class arbitrer
  const style = className.includes('bg-[#61E3FC]') ? { backgroundColor: '#61E3FC', color: '#0f172a' } : undefined
  return <a href={APP_URL} target="_blank" rel="noopener noreferrer" className={className} style={style}>{children}</a>
}

function SectionHead({ kicker, title, text, dark }) {
  return (
    <>
      <p className={`${label} ${dark ? '!text-slate-400' : ''}`}>{kicker}</p>
      <h2 className={`${h2} ${dark ? '!text-white' : ''}`}>{title}</h2>
      {text && <p className={`mt-4 max-w-2xl ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{text}</p>}
    </>
  )
}

/* ---------- Navbar ---------- */

function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href="#top" aria-label="Gera Saku, ke atas" className="flex shrink-0 items-center gap-2">
          <img src="/logo.png" alt="Gera Saku" className="h-7 w-7 shrink-0 object-contain" />
          <span className="whitespace-nowrap font-bold tracking-tight text-slate-900">Gera Saku</span>
        </a>
        <nav aria-label="Utama" className="hidden items-center gap-5 whitespace-nowrap text-sm text-slate-600 lg:flex xl:gap-6">
          <a href="#usaha" className="hover:text-slate-900">Jenis Usaha</a>
          <a href="#fitur" className="hover:text-slate-900">Fitur</a>
          <a href="#mulai" className="hover:text-slate-900">Cara Mulai</a>
          <a href="#biaya" className="hover:text-slate-900">Biaya</a>
          <a href="#faq" className="hover:text-slate-900">FAQ</a>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <AppLink className="whitespace-nowrap rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-700">Buka Web App</AppLink>
          <a href={APK} download="Gera-Saku.apk" className="hidden items-center gap-2 whitespace-nowrap rounded-lg bg-[#61E3FC] px-3.5 py-2 text-xs font-semibold text-slate-900 transition-colors hover:bg-[#3fd6f3] sm:inline-flex"><DownloadIcon /> Unduh APK</a>
        </div>
      </div>
    </header>
  )
}

/* ---------- 1. Hero + mockup HP ---------- */

// Contoh hitungan untuk mockup (data contoh, bukan data pengguna).
const BAHAN = [['Kopi', 2500], ['Susu', 3000], ['Gula aren', 1200], ['Cup & es', 1800]]
const HPP = BAHAN.reduce((t, [, v]) => t + v, 0)
const HARGA = 18000
const MARGIN = HARGA - HPP
const BEP = Math.ceil(3000000 / MARGIN)
const KASIR = [['Es kopi susu x2', 36000], ['Americano x1', 15000], ['Roti bakar x1', 12000]]
const SUBTOTAL = KASIR.reduce((t, [, v]) => t + v, 0)

function PhoneMock() {
  const [view, setView] = useState('kasir')
  return (
    <div>
      <div className="mx-auto w-full max-w-[300px] rounded-[2.25rem] border-[7px] border-slate-900 bg-slate-900 shadow-sm">
        <div className="mx-auto -mb-1 h-1.5 w-16 rounded-full bg-slate-700" />
        <div className="mt-1.5 overflow-hidden rounded-[1.6rem] bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
            <span className="text-sm font-bold text-slate-900">{view === 'kasir' ? 'Kasir' : 'Kalkulator HPP'}</span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">{view === 'kasir' ? 'Shift pagi' : 'Es kopi susu'}</span>
          </div>
          {view === 'kasir' ? (
            <div>
              <ul className="divide-y divide-slate-200 text-xs">
                {KASIR.map(([n, v]) => (
                  <li key={n} className="flex items-center justify-between gap-2 px-4 py-2.5"><span className="text-slate-700">{n}</span><span className={`${num} text-slate-900`}>{rp(v)}</span></li>
                ))}
              </ul>
              <dl className="space-y-1 border-t border-slate-200 px-4 py-3 text-xs">
                <div className="flex justify-between text-slate-500"><dt>Subtotal</dt><dd className={num}>{rp(SUBTOTAL)}</dd></div>
                <div className="flex justify-between text-slate-500"><dt>Diskon</dt><dd className={num}>− {rp(3000)}</dd></div>
                <div className="flex justify-between text-sm font-semibold text-slate-900"><dt>Total</dt><dd className={num}>{rp(SUBTOTAL - 3000)}</dd></div>
              </dl>
              <div className="px-4 pb-4">
                <div className="flex gap-1.5 text-[11px] font-semibold">
                  <span className="flex-1 border border-slate-300 py-2 text-center text-slate-600">Tunai</span>
                  <span className="flex-1 border border-slate-900 bg-slate-900 py-2 text-center text-white">QRIS</span>
                </div>
                <div className="mt-2 bg-[#61E3FC] py-2.5 text-center text-xs font-semibold text-slate-900">Bayar dengan QRIS toko</div>
              </div>
            </div>
          ) : (
            <div>
              <ul className="divide-y divide-slate-200 text-xs">
                {BAHAN.map(([n, v]) => (
                  <li key={n} className="flex items-center justify-between px-4 py-2.5"><span className="text-slate-700">{n}</span><span className={`${num} text-slate-900`}>{rp(v)}</span></li>
                ))}
              </ul>
              <dl className="space-y-1 border-t border-slate-200 px-4 py-3 text-xs">
                <div className="flex justify-between font-semibold text-slate-900"><dt>HPP per cup</dt><dd className={num}>{rp(HPP)}</dd></div>
                <div className="flex justify-between text-slate-600"><dt>Harga jual</dt><dd className={num}>{rp(HARGA)}</dd></div>
                <div className="flex justify-between text-slate-600"><dt>Margin</dt><dd className={num}>{rp(MARGIN)} ({((MARGIN / HARGA) * 100).toFixed(1).replace('.', ',')}%)</dd></div>
              </dl>
              <div className="mx-4 mb-4 border border-slate-200 bg-slate-50 p-3 text-xs">
                <p className={label}>Titik balik modal (BEP)</p>
                <p className={`mt-1 text-sm font-semibold text-slate-900 ${num}`}>{BEP.toLocaleString('id-ID')} cup / bulan</p>
                <p className="mt-0.5 text-[11px] text-slate-500">Biaya tetap {rp(3000000)} / bulan</p>
              </div>
            </div>
          )}
        </div>
      </div>
      <div role="group" aria-label="Tampilan contoh" className="mx-auto mt-5 flex w-full max-w-[300px] border border-slate-300 text-sm font-semibold">
        {[['kasir', 'Kasir'], ['hpp', 'Ringkasan HPP']].map(([v, name]) => (
          <button key={v} onClick={() => setView(v)} aria-pressed={view === v} className={`flex-1 px-3 py-2.5 transition-colors ${view === v ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 hover:text-slate-900'}`}>{name}</button>
        ))}
      </div>
      <p className="mt-2 text-center text-xs text-slate-500">Data contoh.</p>
    </div>
  )
}

function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl gap-14 px-4 pb-20 pt-10 sm:px-6 sm:pt-16 lg:grid-cols-12 lg:items-center lg:gap-10">
      <div className="lg:col-span-7">
        <h1 className="text-[2.1rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-slate-900 sm:text-5xl lg:text-[3.35rem]">
          Aplikasi Kasir Saku, Hitung HPP, & Keuangan UMKM — Langsung dari HP.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Catat penjualan, hitung modal HPP & BEP otomatis, pantau kasbon pelanggan, hingga cetak invoice berlogo toko sendiri. Ringan di browser HP maupun desktop.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <AppLink className={`${btnPrimary} px-5 py-3`}>Buka Aplikasi Gratis</AppLink>
          <AppLink className={`${btnSecondary} px-5 py-3`}>Coba Mode Demo</AppLink>
        </div>
        <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
          <span>Gratis untuk mulai</span><span aria-hidden="true" className="text-slate-300">•</span>
          <span>Tanpa kartu kredit</span><span aria-hidden="true" className="text-slate-300">•</span>
          <span>Bisa langsung coba akun demo</span>
        </p>
      </div>
      <div className="lg:col-span-5"><PhoneMock /></div>
    </section>
  )
}

/* ---------- 2. Cocok untuk berbagai jenis usaha ---------- */

const BUSINESS = [
  { name: 'Kedai Kopi & Minuman', text: 'Atur resep & takaran bahan baku di kalkulator HPP, pantau margin per cup, dan terima pembayaran QRIS kustom.', chips: ['Kalkulator HPP', 'Margin per cup', 'QRIS kustom'] },
  { name: 'Warung Makan & Katering', text: 'Catat transaksi jam sibuk dengan cepat, kelola pesanan harian, dan cetak nota/invoice PDF untuk pesanan katering.', chips: ['Kasir jam sibuk', 'Pesanan harian', 'Invoice PDF'] },
  { name: 'Toko Kelontong & Retail', text: 'Pantau pemasukan-pengeluaran harian, diskon per transaksi, dan catat kasbon/piutang pelanggan tetap.', chips: ['Arus kas harian', 'Diskon per transaksi', 'Kasbon / piutang'] },
  { name: 'Toko Kue, Snack & Reseller', text: 'Hitung titik balik modal (BEP) tiap batch produksi dan kirim invoice digital berlogo brand sendiri lewat WhatsApp.', chips: ['BEP per batch', 'Invoice berlogo', 'Kirim via WhatsApp'] },
]

function BusinessTypes() {
  const [tab, setTab] = useState(0)
  const onKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (tab + (e.key === 'ArrowRight' ? 1 : 3)) % BUSINESS.length
    setTab(next)
    document.getElementById(`btab-${next}`)?.focus()
  }
  const b = BUSINESS[tab]
  return (
    <section id="usaha" className="border-y border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHead kicker="Jenis usaha" title="Cocok untuk berbagai jenis usaha." />
        <div role="tablist" aria-label="Jenis usaha" onKeyDown={onKey} className="mt-10 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {BUSINESS.map((x, i) => (
            <button key={x.name} id={`btab-${i}`} role="tab" aria-selected={tab === i} aria-controls="bpanel" tabIndex={tab === i ? 0 : -1} onClick={() => setTab(i)}
              className={`border p-3 text-left text-sm font-bold leading-snug transition-colors sm:p-4 ${tab === i ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 text-slate-900 hover:border-slate-400'}`}>
              <span className={`mb-1.5 block font-mono text-[11px] font-normal ${tab === i ? 'text-[#61E3FC]' : 'text-slate-400'}`}>0{i + 1}</span>{x.name}
            </button>
          ))}
        </div>
        <div id="bpanel" role="tabpanel" aria-labelledby={`btab-${tab}`} className="mt-4 border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <h3 className="text-2xl font-bold tracking-tight text-slate-900">{b.name}</h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">{b.text}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {b.chips.map((c) => <li key={c} className="border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs text-slate-700">{c}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ---------- 3. Fitur lengkap ---------- */

const FEATURE_GROUPS = [
  { title: 'Kasir POS Ringan & QRIS Kustom', text: 'Proses transaksi hitungan detik dari HP, atur diskon fleksibel, tampilkan kode QRIS toko sendiri, serta sistem PIN Kasir & PIN Owner lengkap dengan catatan alasan pembatalan (Void Log berhalaman).', span: 'lg:col-span-4' },
  { title: 'Kalkulator HPP & Analisis BEP Otomatis', text: 'Hitung modal per produk berdasarkan kategori bahan baku secara presisi sekaligus menghitung titik balik modal (Break-Even Point) agar penentuan harga jual tidak boncos.', span: 'lg:col-span-2' },
  { title: 'Arus Kas, Buku Piutang & Ekspor Laporan', text: 'Pantau pemasukan, pengeluaran operasional, dan catatan kasbon pelanggan secara real-time, lengkap dengan unduhan laporan bulanan maupun keseluruhan dalam format PDF & CSV.', span: 'lg:col-span-3' },
  { title: 'Invoice PDF Berlogo & Sinkronisasi Multi-Cabang', text: 'Cetak atau bagikan struk/invoice digital dengan logo toko kustom, didukung sinkronisasi cloud antar-perangkat secara real-time serta pengelolaan lebih dari satu cabang usaha.', span: 'lg:col-span-3' },
  { title: 'Mode Demo Terpisah & Bisa Dipasang (APK)', text: 'Pengguna baru bisa menjajal aplikasi memakai data demo tanpa mengotori pembukuan toko asli, serta bisa dipasang ke layar utama HP layaknya aplikasi native.', span: 'lg:col-span-6', actions: true },
]

function Features() {
  return (
    <section id="fitur" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHead kicker="Fitur" title="Fitur lengkap, sesuai alur kerja toko." />
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {FEATURE_GROUPS.map((f, i) => (
          <article key={f.title} className={`flex flex-col border border-slate-200 bg-white p-6 sm:p-7 ${f.span}`}>
            <span className={label}>0{i + 1}</span>
            <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-900">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.text}</p>
            {f.actions && (
              <div className="mt-auto flex flex-col gap-3 pt-5 sm:flex-row">
                <AppLink className={btnPrimary}>Coba di Browser</AppLink>
                <a href={APK} download="Gera-Saku.apk" className={btnSecondary}><DownloadIcon /> Install APK</a>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

/* ---------- 4. Cara mulai ---------- */

function How() {
  const steps = [
    ['Buka di Browser / Pasang di HP', <>Akses <span className="font-mono text-[#61E3FC]">gera-saku.vercel.app</span> tanpa perlu spek HP tinggi atau beli mesin kasir tambahan. Mau versi APK? <a href={APK} download="Gera-Saku.apk" className="underline decoration-[#61E3FC] underline-offset-4">Unduh APK Android</a>.</>],
    ['Coba Data Demo atau Input Menu Toko', 'Uji alur kasir pakai akun demo, atau langsung masukkan daftar produk dan HPP tokomu.'],
    ['Mulai Jualan & Pantau Laba Bersih', 'Catat setiap transaksi harian dan unduh laporan PDF/CSV kapan saja dibutuhkan.'],
  ]
  return (
    <section id="mulai" className="bg-[#181B22]">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHead dark kicker="Cara mulai" title="Mulai dalam 3 langkah sederhana." />
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map(([title, text], i) => (
            <li key={title} className="flex flex-col rounded-2xl border border-white/10 bg-[#2A2E39] p-6">
              <span className="font-mono text-3xl font-medium text-[#61E3FC]">0{i + 1}</span>
              <h3 className="mt-4 text-xl font-bold tracking-tight text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-slate-400">
          Memasang APK di luar Play Store? Kalau muncul peringatan "sumber tidak dikenal", pilih Tetap Download atau Izinkan.
        </p>
      </div>
    </section>
  )
}

/* ---------- 5. Soal biaya ---------- */

const PRO = {
  bulanan: { price: 'Rp 9.800', per: '/ bulan', normal: 'Rp 29.000 / bulan', badge: 'Promo Toko Awal', note: null, lead: 'Akses penuh ke:' },
  tahunan: { price: 'Rp 250.000', per: '/ tahun', normal: 'Rp 348.000 / tahun', badge: 'Hemat 28%', note: 'Hemat Rp 98.000 untuk operasional setahun penuh.', lead: 'Seluruh fitur Pro terbuka tanpa batas:' },
}
const PRO_FEATURES = ['Invoice PDF berlogo toko kustom', 'Ekspor laporan PDF & CSV bulanan/penuh', 'Keamanan PIN Owner & Void Log', 'Sinkronisasi real-time antar-perangkat', 'Dukungan multi-cabang']
const STARTER_FEATURES = ['Fitur kasir harian dasar', 'Pencatatan transaksi', 'Perhitungan HPP awal tanpa batas waktu']

function Pricing() {
  const [yearly, setYearly] = useState(false)
  const p = yearly ? PRO.tahunan : PRO.bulanan
  return (
    <section id="biaya" className="border-y border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHead kicker="Biaya" title="Soal Biaya, Biar Jelas" />
        <div className="mt-8 inline-flex border border-slate-300 text-sm font-semibold" role="group" aria-label="Periode tagihan">
          {[[false, 'Bulanan'], [true, 'Tahunan']].map(([v, name]) => (
            <button key={name} onClick={() => setYearly(v)} aria-pressed={yearly === v} className={`px-5 py-2.5 transition-colors ${yearly === v ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 hover:text-slate-900'}`}>{name}{v && <span className="ml-1.5 font-mono text-[11px] font-normal opacity-80">−28%</span>}</button>
          ))}
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <article className="flex flex-col border border-slate-200 bg-white p-6 sm:p-8">
            <h3 className="text-xl font-bold tracking-tight text-slate-900">Starter</h3>
            <p className="mt-4"><span className={`text-4xl font-extrabold tracking-tight text-slate-900 ${num}`}>Rp 0</span></p>
            <p className="mt-1 text-sm text-slate-500">Gratis</p>
            <ul className="mt-6 flex-1 space-y-3 text-sm text-slate-700">{STARTER_FEATURES.map((f) => <li key={f} className="flex gap-2.5"><CheckIcon />{f}</li>)}</ul>
            <AppLink className={`${btnSecondary} mt-8 w-full`}>Buka Aplikasi Gratis</AppLink>
          </article>
          <article className="relative flex flex-col border-2 border-slate-900 bg-white p-6 sm:p-8">
            <span className="absolute -top-3 left-6 bg-[#61E3FC] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-900">{p.badge}</span>
            <h3 className="text-xl font-bold tracking-tight text-slate-900">Pro {yearly ? 'Tahunan' : 'Bulanan'}</h3>
            <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
              <span className={`text-4xl font-extrabold tracking-tight text-slate-900 ${num}`}>{p.price}</span>
              <span className="text-sm text-slate-500">{p.per}</span>
            </p>
            <p className="mt-1 text-sm text-slate-500">Harga normal <s className={num}>{p.normal}</s></p>
            {p.note && <p className="mt-2 text-sm font-semibold text-emerald-700">{p.note}</p>}
            <p className="mt-6 text-sm font-semibold text-slate-900">{p.lead}</p>
            <ul className="mt-3 flex-1 space-y-3 text-sm text-slate-700">{PRO_FEATURES.map((f) => <li key={f} className="flex gap-2.5"><CheckIcon />{f}</li>)}</ul>
            <AppLink className={`${btnPrimary} mt-8 w-full`}>Buka Aplikasi</AppLink>
          </article>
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
    avatarUrl: '', // link image CDN atau path lokal
    name: 'Nama Pengguna',
    storeName: 'Nama Toko / Usaha',
    quote: 'Tulis ulasan asli pengguna di sini, 1-2 kalimat.',
  },
  {
    avatarUrl: '', // link image CDN atau path lokal
    name: 'Nama Pengguna',
    storeName: 'Nama Toko / Usaha',
    quote: 'Tulis ulasan asli pengguna di sini, 1-2 kalimat.',
  },
]

function Avatar({ url, name }) {
  const [broken, setBroken] = useState(false)
  if (url && !broken) {
    return <img src={url} alt={name} loading="lazy" onError={() => setBroken(true)} className="h-16 w-16 rounded-full border border-white/10 object-cover" />
  }
  return (
    <span aria-hidden="true" className="grid h-16 w-16 place-items-center rounded-full bg-[#61E3FC] text-2xl font-bold text-slate-900">
      {name.trim().charAt(0).toUpperCase() || '?'}
    </span>
  )
}

function Testimonials() {
  return (
    <section id="testimoni" className="bg-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-4xl">Testimoni</h2>
        <ul className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <li key={i} className="flex flex-col rounded-2xl border border-white/10 bg-[#2A2E39] p-6 sm:p-7">
              <Avatar url={t.avatarUrl} name={t.name} />
              <p className="mt-5 text-base font-bold text-white">{t.name}</p>
              <p className="mt-0.5 font-mono text-xs uppercase tracking-wider text-[#61E3FC]">{t.storeName}</p>
              <blockquote className="mt-5 border-t border-white/10 pt-5 text-sm leading-relaxed text-slate-300">“{t.quote}”</blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- FAQ ---------- */

const FAQS = [
  ['Apakah bisa dipakai penuh di HP?', 'Bisa. Gera Saku berjalan ringan di browser HP maupun desktop, dan bisa dipasang lewat APK Android. Tidak perlu HP spek tinggi atau mesin kasir tambahan.'],
  ['Apa bedanya Mode Demo dengan toko asli?', 'Mode Demo memakai data contoh yang dipisahkan dari akun pengguna asli, jadi pembukuan tokomu tetap bersih sejak awal. Setelah cocok, buat akun toko untuk mencatat transaksi milikmu sendiri.'],
  ['Bagaimana keamanan data dan PIN Owner?', 'Mode kasir tidak menampilkan laba bersih; laporan laba hanya terbuka dengan PIN Owner. Pembatalan transaksi tercatat di Void Log beserta alasannya, dan data toko tersimpan aman di cloud.'],
  ['Bagaimana cara upgrade ke paket Pro?', 'Masuk ke akun tokomu di aplikasi, lalu pilih paket Pro. Pilih Bulanan atau Tahunan sesuai kebutuhan; paket Tahunan lebih hemat.'],
  ['Apakah transaksi yang diinput di satu perangkat langsung sinkron di perangkat lain?', 'Data tercatat sesuai akun/toko yang digunakan. Untuk pemakaian di lebih dari satu perangkat, pastikan kamu masuk ke akun yang sama dan lakukan refresh/buka ulang halaman bila layar tidak langsung memperbarui tampilan, karena sinkronisasi real-time lintas perangkat masih terus disempurnakan.'],
  ['Apakah di menu/produk ada pengaturan stok barang?', 'Tidak ada fitur manajemen stok per menu. Kamu cukup membuat kategori dan daftar menu/item siap pakai untuk langsung dicatat saat transaksi, sementara perhitungan modal tetap terbantu lewat fitur HPP, BEP, dan margin.'],
]

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="border-t border-slate-200 bg-white">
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

const footLink = 'text-slate-600 transition-colors hover:text-slate-900'

function Footer() {
  const [legal, setLegal] = useState(null)
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600">Gera Saku adalah aplikasi kasir untuk UMKM. Catat penjualan, cocokkan laci, dan hitung HPP serta harga jual aman dari potongan.</p>
        </div>
        <nav aria-label="Navigasi produk">
          <p className={label}>Produk</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href="#usaha" className={footLink}>Jenis Usaha</a></li>
            <li><a href="#fitur" className={footLink}>Fitur</a></li>
            <li><a href="#mulai" className={footLink}>Cara Mulai</a></li>
            <li><a href="#biaya" className={footLink}>Biaya</a></li>
          </ul>
        </nav>
        <nav aria-label="Akses aplikasi">
          <p className={label}>Akses Aplikasi</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href={APP_URL} target="_blank" rel="noopener noreferrer" className={footLink}>Buka Web App</a></li>
            <li><a href={APK} download="Gera-Saku.apk" className={footLink}>Download APK Android</a></li>
            <li><a href={APP_URL} target="_blank" rel="noopener noreferrer" className={footLink}>Coba Mode Demo</a></li>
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
    <div className="min-h-screen scroll-smooth bg-[#F8FAFC] font-sans text-slate-600 antialiased [&_section[id]]:scroll-mt-20">
      <Navbar />
      <main>
        <Hero />
        <BusinessTypes />
        <Features />
        <How />
        <Pricing />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}
