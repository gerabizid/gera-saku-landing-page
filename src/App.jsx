import { useEffect, useRef, useState } from 'react'
import { Check, Download, Menu, X } from 'lucide-react'

const APK = '/Gera-Saku.apk'
const APP_URL = 'https://gera-saku.vercel.app/'
const WA_URL = 'https://wa.me/628111303098?text=' + encodeURIComponent('Halo Gera Saku, saya butuh bantuan.')

const rp = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID')
const num = 'font-mono tabular-nums whitespace-nowrap'
const label = 'font-mono text-[11px] uppercase tracking-wider text-slate-500'
const btnBase = 'inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors'
const btnPrimary = `${btnBase} bg-[#0F172A] text-white hover:bg-[#1e293b]`
const btnSecondary = `${btnBase} border border-[#CBD5E1] bg-white text-slate-900 hover:border-slate-900`
const h2 = 'mt-3 max-w-2xl text-3xl font-extrabold leading-tight tracking-[-0.03em] text-slate-900 sm:text-4xl'

// Warna tombol juga lewat inline style supaya tetap tampil di pratinjau yang tidak mengenal class arbitrer.
const INLINE = {
  'bg-[#0F172A]': { backgroundColor: '#0F172A', color: '#ffffff' },
}
const inlineStyle = (cls) => Object.entries(INLINE).find(([k]) => cls.includes(k))?.[1]

/* ---------- Potongan kecil ---------- */

const DownloadIcon = () => <Download aria-hidden="true" className="h-4 w-4" />
const CheckIcon = ({ className = 'text-emerald-600' }) => <Check aria-hidden="true" strokeWidth={2.5} className={`h-4 w-4 shrink-0 ${className}`} />
const CyanDot = () => <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: '#61E3FC' }} />

function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <img src="/logo.png" alt="Logo Gera Saku" className="h-8 w-8 object-contain" />
      <span className="text-[17px] font-bold tracking-tight text-slate-900">Gera Saku</span>
    </span>
  )
}

function AppLink({ children, className = btnSecondary, ...rest }) {
  return <a href={APP_URL} target="_blank" rel="noopener noreferrer" className={className} style={inlineStyle(className)} {...rest}>{children}</a>
}

function SectionHead({ kicker, title }) {
  return (
    <>
      <p className={label}>{kicker}</p>
      <h2 className={h2}>{title}</h2>
    </>
  )
}

// Frame HP berisi screenshot asli dari /public/screens. Kalau file belum ada, tampil kotak penanda.
function PhoneFrame({ src, alt, eager = false, className = '' }) {
  const [bad, setBad] = useState(false)
  return (
    <div className={`overflow-hidden rounded-[1.6rem] border-[5px] border-[#0F172A] bg-[#0F172A] shadow-sm ${className}`}>
      {bad ? (
        <div className="grid aspect-[9/19] place-items-center bg-slate-100 p-3 text-center text-xs text-slate-500">Screenshot belum ada: {src}</div>
      ) : (
        <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} onError={() => setBad(true)} className="block h-auto w-full bg-white" />
      )}
    </div>
  )
}

/* ---------- Navbar ---------- */

const NAV = [['#fitur', 'Fitur'], ['#usaha', 'Jenis Usaha'], ['#mulai', 'Cara Pakai'], ['#biaya', 'Harga'], ['#faq', 'FAQ']]

function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href="#top" aria-label="Gera Saku, ke atas" className="flex shrink-0 items-center gap-2">
          <img src="/logo.png" alt="Gera Saku" className="h-7 w-7 shrink-0 object-contain" />
          <span className="whitespace-nowrap font-bold tracking-tight text-slate-900">Gera Saku</span>
        </a>
        <nav aria-label="Utama" className="hidden items-center gap-7 whitespace-nowrap text-sm text-slate-600 lg:flex">
          {NAV.map(([href, name]) => <a key={href} href={href} className="hover:text-slate-900">{name}</a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <AppLink className="hidden whitespace-nowrap px-2 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 sm:inline-block">Masuk</AppLink>
          <AppLink className="whitespace-nowrap rounded-lg bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1e293b] sm:text-sm">Buka Gratis</AppLink>
          <button onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? 'Tutup menu' : 'Buka menu'} className="grid h-9 w-9 place-items-center border border-slate-300 text-slate-900 lg:hidden">
            {open ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav id="menu-mobile" aria-label="Menu seluler" hidden={!open} className="border-t border-slate-200 bg-white lg:hidden">
        <ul className="mx-auto max-w-6xl divide-y divide-slate-100 px-4 sm:px-6">
          {NAV.map(([href, name]) => <li key={href}><a href={href} onClick={() => setOpen(false)} className="block py-3.5 text-sm font-medium text-slate-800">{name}</a></li>)}
          <li><AppLink className="block py-3.5 text-sm font-medium text-slate-800">Masuk</AppLink></li>
        </ul>
      </nav>
    </header>
  )
}

/* ---------- 1. Hero ---------- */

function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl gap-14 px-4 pb-20 pt-10 sm:px-6 sm:pt-16 lg:grid-cols-12 lg:items-center lg:gap-10">
      <div className="lg:col-span-7">
        <p className="inline-block border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700">Aplikasi Kasir, HPP & Keuangan UMKM <span aria-hidden="true" className="px-1 text-slate-300">•</span> Ringan di HP</p>
        <h1 className="mt-5 text-[2.1rem] font-extrabold leading-[1.1] tracking-[-0.035em] text-slate-900 sm:text-5xl lg:text-[3.1rem]">
          Kasir saku, hitung HPP, dan catatan keuangan usaha dalam satu tempat.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Catat penjualan harian, hitung modal HPP biar nggak boncos, tagih piutang lewat WhatsApp, sampai cetak struk & invoice PDF berlogo toko sendiri. Langsung jalan dari browser HP.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <AppLink className={`${btnPrimary} px-5 py-3`}><CyanDot />Buka Aplikasi Gratis</AppLink>
          <AppLink className={`${btnSecondary} px-5 py-3`}>Coba Mode Demo</AppLink>
        </div>
        <ul className="mt-6 flex flex-col gap-2 text-sm text-slate-700 sm:flex-row sm:flex-wrap sm:gap-x-6">
          {['Gratis untuk mulai', 'Tanpa kartu kredit', 'Tersedia Mode Demo siap coba'].map((t) => <li key={t} className="flex items-center gap-2"><CheckIcon />{t}</li>)}
        </ul>
      </div>
      <div className="lg:col-span-5">
        <div className="relative mx-auto w-full max-w-[360px] pb-8">
          <PhoneFrame src="/screens/hp_02_beranda.png" alt="Beranda Gera Saku: omzet hari ini, laba bersih, dan target harian" eager className="relative z-10 w-[62%]" />
          <PhoneFrame src="/screens/hp_08_kasir.png" alt="Mode Kasir Gera Saku: grid menu dan keranjang belanja" eager className="absolute right-0 top-10 w-[56%]" />
          <p className="absolute bottom-0 left-0 z-20 flex items-center gap-2 border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 shadow-sm"><CyanDot />Margin Terukur & Laba Riil Otomatis</p>
        </div>
      </div>
    </section>
  )
}

/* ---------- 2. Intip tampilan asli aplikasi ---------- */

const SCREEN_TABS = [
  { name: 'Kasir POS & Struk WA', title: 'Kasir cepat, struk langsung ke WhatsApp', text: 'Pilih menu per kategori, bayar Tunai, QRIS, atau Transfer, lalu cetak struk atau kirim ke WhatsApp pelanggan. Rekapan shift juga bisa dikirim sekali tekan.', shots: [['/screens/hp_08_kasir.png', 'Mode Kasir dengan grid menu per kategori dan keranjang'], ['/screens/hp_10_kembalian.png', 'Struk pembayaran berhasil berlogo toko']] },
  { name: 'Kalkulator HPP & BEP', title: 'Tahu modal asli tiap menu', text: 'Kelompokkan menu per kategori, misalnya Kopi dan Toast. Lihat modal HPP, harga jual, persentase margin otomatis, sampai hitungan balik modal (BEP).', shots: [['/screens/hp_05_hpp.png', 'Kalkulator HPP dengan margin persen dan tab Balik Modal']] },
  { name: 'Buku Saku & Tagih Piutang', title: 'Saku, kas, dan piutang rapi', text: 'Pantau Saldo Saku Bersih, Laba Riil hari ini, dan daftar piutang belum lunas. Tombol Tagih WA mengirim pengingat sekali klik. Laporan bisa diekspor ke Excel (.CSV) atau PDF.', shots: [['/screens/hp_03_saku.png', 'Tab Saku dengan saldo, laba riil, dan total piutang']] },
  { name: 'Invoice PDF Berlogo', title: 'Invoice dan penawaran dari daftar menu', text: 'Buat penawaran atau invoice pelanggan langsung dari daftar menu HPP, pantau status Lunas atau Belum Lunas, lalu cetak PDF yang rapi dengan logo tokomu.', shots: [['/screens/hp_04_invoice.png', 'Tab Invoice dengan status Lunas dan Belum Lunas']] },
  { name: 'PIN Owner & Void Log', title: 'Aman saat toko dijaga karyawan', text: 'Kunci layar ke Mode Kasir saat toko dijaga karyawan. Setiap pembatalan transaksi tercatat lengkap dengan alasannya di Void Log.', shots: [['/screens/hp_11_riwayat.png', 'Riwayat hari ini dengan void transaksi dan catatan alasan'], ['/screens/hp_07_profil.png', 'Tab Profil dengan PIN Owner dan kunci layar']] },
]

function ScreenExplorer() {
  const [tab, setTab] = useState(0)
  const onKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (tab + (e.key === 'ArrowRight' ? 1 : SCREEN_TABS.length - 1)) % SCREEN_TABS.length
    setTab(next)
    document.getElementById(`stab-${next}`)?.focus()
  }
  const t = SCREEN_TABS[tab]
  return (
    <section id="fitur" className="border-y border-slate-200 bg-[#F8FAFC]">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHead kicker="Fitur" title="Intip tampilan asli aplikasinya." />
        <div role="tablist" aria-label="Fitur utama" onKeyDown={onKey} className="mt-10 flex flex-wrap gap-2">
          {SCREEN_TABS.map((x, i) => (
            <button key={x.name} id={`stab-${i}`} role="tab" aria-selected={tab === i} aria-controls="spanel" tabIndex={tab === i ? 0 : -1} onClick={() => setTab(i)}
              style={tab === i ? { backgroundColor: '#0F172A', color: '#ffffff', boxShadow: 'inset 0 -3px 0 #61E3FC' } : undefined}
              className={`border px-4 py-2.5 text-sm font-semibold transition-colors ${tab === i ? 'border-[#0F172A] bg-[#0F172A] text-white' : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400'}`}>
              {x.name}
            </button>
          ))}
        </div>
        <div id="spanel" role="tabpanel" aria-labelledby={`stab-${tab}`} className="mt-4 grid items-center gap-8 border border-slate-200 bg-white p-6 sm:p-8 md:grid-cols-2 md:gap-12">
          <div>
            <h3 className="text-2xl font-bold tracking-tight text-slate-900">{t.title}</h3>
            <p className="mt-3 leading-relaxed text-slate-600">{t.text}</p>
          </div>
          <div className="flex items-start justify-center gap-4 rounded-sm bg-slate-50 p-5 sm:p-8">
            {t.shots.map(([src, alt]) => <PhoneFrame key={src} src={src} alt={alt} className={t.shots.length > 1 ? 'w-1/2 max-w-[190px]' : 'w-3/5 max-w-[230px]'} />)}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- 3. Jenis usaha + sentuhan manusia ---------- */

// GANTI DENGAN FOTO TOKO ASLI (path lokal di folder public, misal '/foto/toko.jpg', atau link CDN)
const FOTO_USAHA = 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80'

const BUSINESS = [
  { name: 'Kedai Kopi & Toast', masalah: 'Jual puluhan cup sehari, tapi untungnya berapa tidak pernah ketemu.', text: 'Hitung modal bahan baku per cup di kalkulator HPP, pantau margin keuntungan, dan terima pembayaran QRIS toko sendiri.' },
  { name: 'Warung Makan & Katering', masalah: 'Jam makan siang antre, nota masih ditulis tangan.', text: 'Input pesanan cepat saat jam makan siang, kelola pesanan harian, dan cetak invoice PDF rapi untuk pesanan katering.' },
  { name: 'Toko Kelontong & Retail', masalah: 'Uang masuk dan keluar campur, bon langganan tinggal ingatan.', text: 'Catat keluar-masuk kas harian, atur diskon per transaksi, dan simpan catatan piutang/kasbon pelanggan tetap.' },
  { name: 'Toko Kue & Reseller', masalah: 'Harga jual ikut perasaan, nota ke pembeli seadanya.', text: 'Hitung titik balik modal (BEP) per batch produksi dan kirim bukti transaksi digital berlogo brand sendiri lewat WhatsApp.' },
]

function BusinessTypes() {
  const [tab, setTab] = useState(0)
  const [fotoRusak, setFotoRusak] = useState(false)
  const onKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (tab + (e.key === 'ArrowRight' ? 1 : BUSINESS.length - 1)) % BUSINESS.length
    setTab(next)
    document.getElementById(`btab-${next}`)?.focus()
  }
  const b = BUSINESS[tab]
  return (
    <section id="usaha" className="border-b border-slate-200 bg-[#FBF9F5]">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHead kicker="Jenis usaha" title="Cocok untuk berbagai jenis usaha." />
        <div role="tablist" aria-label="Jenis usaha" onKeyDown={onKey} className="mt-10 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {BUSINESS.map((x, i) => (
            <button key={x.name} id={`btab-${i}`} role="tab" aria-selected={tab === i} aria-controls="bpanel" tabIndex={tab === i ? 0 : -1} onClick={() => setTab(i)}
              style={tab === i ? { backgroundColor: '#0F172A', color: '#ffffff', boxShadow: 'inset 0 -3px 0 #61E3FC' } : undefined}
              className={`border p-3 text-left text-sm font-bold leading-snug transition-colors sm:p-4 ${tab === i ? 'border-[#0F172A] bg-[#0F172A] text-white' : 'border-[#E7E2D8] bg-white text-slate-900 hover:border-slate-400'}`}>
              {x.name}
            </button>
          ))}
        </div>
        <div id="bpanel" role="tabpanel" aria-labelledby={`btab-${tab}`} className="mt-4 grid overflow-hidden border border-[#E7E2D8] bg-white md:grid-cols-5">
          {!fotoRusak && (
            <img src={FOTO_USAHA} alt="Suasana kedai kecil yang ramai pembeli" loading="lazy" onError={() => setFotoRusak(true)} className="h-56 w-full object-cover md:col-span-2 md:h-full md:min-h-[18rem]" />
          )}
          <div className={`p-6 sm:p-8 ${fotoRusak ? 'md:col-span-5' : 'md:col-span-3'}`}>
            <h3 className="text-2xl font-bold tracking-tight text-slate-900">{b.name}</h3>
            <p className={`mt-5 ${label}`}>Masalah yang sering ditemui</p>
            <blockquote className="mt-2 border-l-[3px] pl-4 text-lg font-semibold leading-snug text-slate-900" style={{ borderColor: '#61E3FC' }}>“{b.masalah}”</blockquote>
            <p className={`mt-5 ${label}`}>Yang dibantu Gera Saku</p>
            <p className="mt-2 leading-relaxed text-slate-600">{b.text}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- 4. Mulai dalam 3 langkah ---------- */

function How() {
  const steps = [
    ['Buka di Browser / Pasang di HP', <>Tanpa beli mesin kasir mahal. Mau versi APK? <a href={APK} download="Gera-Saku.apk" className="underline decoration-[#61E3FC] decoration-2 underline-offset-4">Unduh APK Android</a>.<span className="mt-4 block"><AppLink className={btnPrimary}>Buka Aplikasi</AppLink></span></>],
    ['Klik "Coba Mode Demo" atau Daftar Usaha Baru', 'Langsung jajal semua fitur dengan data demo, atau daftarkan usaha barumu.'],
    ['Mulai Jualan & Pantau Laba Riil', 'Catat jualan setiap hari dan lihat laba riil usahamu.'],
  ]
  return (
    <section id="mulai" className="bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <SectionHead kicker="Cara pakai" title="Mulai dalam 3 langkah." />
          <ol className="mt-10 space-y-4">
            {steps.map(([title, text], i) => (
              <li key={title} className="flex gap-5 border border-slate-200 bg-white p-5 sm:p-6">
                <span className="font-mono text-3xl font-medium text-slate-900">0{i + 1}</span>
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-slate-900">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-xl text-xs leading-relaxed text-slate-500">
            Memasang APK di luar Play Store? Kalau muncul peringatan "sumber tidak dikenal", pilih Tetap Download atau Izinkan.
          </p>
        </div>
        <div className="lg:col-span-5">
          <PhoneFrame src="/screens/hp_01_login.png" alt="Halaman login Gera Saku dengan tombol Coba Mode Demo" className="mx-auto w-3/5 max-w-[250px]" />
        </div>
      </div>
    </section>
  )
}

/* ---------- 5. Soal biaya ---------- */

const PRO = {
  bulanan: { price: 'Rp 9.800', per: '/ bulan', normal: 'Rp 29.000 / bulan', badge: 'Promo Pendaftar Awal', note: 'Promo untuk 100 toko awal.', lead: 'Membuka:' },
  tahunan: { price: 'Rp 250.000', per: '/ tahun', normal: 'Rp 348.000 / tahun', badge: 'Hemat 28%', note: 'Hemat Rp 98.000 untuk operasional setahun penuh.', lead: 'Seluruh fitur Pro aktif:' },
}
const PRO_FEATURES = ['Logo invoice toko kustom', 'Ekspor laporan Excel (.CSV) & PDF bulanan/penuh', 'Kunci Layar Mode Kasir & PIN Owner', 'Sinkronisasi multi-perangkat', 'Hingga 5 slot cabang']
const STARTER_FEATURES = ['Kasir harian', 'Pencatatan transaksi', 'Perhitungan HPP dasar tanpa batas waktu', '0 slot cabang']

function ProCard({ p, name }) {
  return (
    <article className="relative flex flex-col border-2 border-[#0F172A] bg-white p-6 sm:p-8">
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
  ['Apakah harus instal aplikasi berat di HP?', 'Tidak. Gera Saku jalan ringan di browser HP maupun desktop. Kalau mau, kamu juga bisa memasangnya lewat APK Android. Tidak perlu HP spek tinggi atau mesin kasir tambahan.'],
  ['Apa bedanya Mode Demo dan akun usaha?', 'Mode Demo memakai data contoh yang dipisahkan dari pembukuan toko asli, jadi aman dipakai coba-coba. Setelah cocok, daftar usaha baru untuk mencatat transaksi milikmu sendiri.'],
  ['Apakah data penjualan aman kalau ganti HP?', 'Data toko tersimpan di cloud dan terikat ke akunmu. Setelah ganti HP, masuk ke akun yang sama. Kalau data belum muncul, refresh atau buka ulang halaman, karena sinkronisasi lintas perangkat masih terus disempurnakan.'],
  ['Bagaimana cara kerja PIN Owner dan Kunci Layar Mode Kasir?', 'Saat toko dijaga karyawan, layar dikunci ke Mode Kasir dan laporan laba tidak ikut terlihat. Membukanya butuh PIN Owner. Pembatalan transaksi tercatat di Void Log beserta alasannya.'],
  ['Bagaimana cara aktivasi lisensi Pro Rp 9.800/bulan atau Rp 250.000/tahun?', 'Lisensi Pro diaktifkan lewat akun usahamu di aplikasi, di tab Profil. Pilih Bulanan atau Tahunan sesuai kebutuhan; paket Tahunan lebih hemat.'],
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

const footLink = 'text-slate-600 transition-colors hover:text-slate-900'

function Footer() {
  const [legal, setLegal] = useState(null)
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-1 text-xs font-medium text-slate-500">by Project GERA</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600">Gera Saku adalah aplikasi kasir untuk UMKM. Catat penjualan, cocokkan laci, dan hitung HPP serta harga jual aman dari potongan.</p>
          <AppLink className={`${btnPrimary} mt-5`}><CyanDot />Buka Gera Saku Sekarang</AppLink>
        </div>
        <nav aria-label="Navigasi produk">
          <p className={label}>Produk</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href="#fitur" className={footLink}>Fitur</a></li>
            <li><a href="#usaha" className={footLink}>Jenis Usaha</a></li>
            <li><a href="#mulai" className={footLink}>Cara Pakai</a></li>
            <li><a href="#biaya" className={footLink}>Harga</a></li>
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
          <p>© 2026 Gera Saku — by Project GERA.</p>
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
        <ScreenExplorer />
        <BusinessTypes />
        <How />
        <Pricing />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}
