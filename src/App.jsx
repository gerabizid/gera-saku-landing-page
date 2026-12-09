import { useState } from 'react'

const WA_URL = 'https://wa.me/628111303098?text=' + encodeURIComponent('Halo Gera Saku, saya butuh bantuan.')
const APK = '/Gera-Saku.apk'
const APP_URL = 'https://gera-saku.vercel.app'

const rp = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID')
const num = 'font-mono tabular-nums whitespace-nowrap'

/* ---------- Kecil-kecil ---------- */

function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#61E3FC" />
        <path d="M9 13h14v10a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2z" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
        <path d="M12 13V11a4 4 0 0 1 8 0v2" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
        <circle cx="16" cy="19" r="1.6" fill="#0F172A" />
      </svg>
      <span className="text-[17px] font-bold tracking-tight text-slate-900">Gera Saku</span>
    </span>
  )
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 3v9m0 0-3.5-3.5M10 12l3.5-3.5M4 16h12" />
    </svg>
  )
}

const btnPrimary = 'inline-flex items-center justify-center gap-2 rounded-md bg-[#61E3FC] px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-[#3fd6f3]'
const btnSecondary = 'inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-900'
const label = 'font-mono text-[11px] uppercase tracking-wider text-slate-500'

/* ---------- Navbar ---------- */

function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href="#top" aria-label="Gera Saku, ke atas"><Logo /></a>
        <nav aria-label="Utama" className="hidden gap-8 text-sm font-medium text-slate-600 md:flex">
          <a href="#fitur" className="hover:text-slate-900">Fitur</a>
          <a href="#simulasi" className="hover:text-slate-900">Simulasi HPP</a>
          <a href="#pasang" className="hover:text-slate-900">Cara Pasang</a>
        </nav>
        <div className="flex items-center gap-2">
          <a href={APP_URL} target="_blank" rel="noopener noreferrer" className={`${btnSecondary} hidden sm:inline-flex`}>Buka Web App</a>
          <a href={APK} download="Gera-Saku.apk" className={btnPrimary}><DownloadIcon /> Download APK</a>
        </div>
      </div>
    </header>
  )
}

/* ---------- Mockup interaktif ---------- */

const TX = [
  ['Nasi ayam geprek x2', 36000],
  ['Es teh x3', 15000],
  ['Paket hemat A', 28000],
]

function Mockup() {
  const [owner, setOwner] = useState(true)
  return (
    <div className="border border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <span className="text-sm font-semibold text-slate-900">Ringkasan hari ini</span>
        <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-500">
          <span className="h-1.5 w-1.5 rounded-full bg-[#61E3FC] ring-1 ring-slate-900/20" /> Shift pagi berjalan
        </span>
      </div>

      <div className="grid grid-cols-2 divide-x divide-slate-200 border-b border-slate-200">
        <div className="p-3 sm:p-4">
          <p className={label}>Omzet</p>
          <p className={`mt-1 text-base font-semibold sm:text-xl text-slate-900 ${num}`}>{rp(1248000)}</p>
          <p className={`mt-1 text-xs text-slate-500 ${num}`}>47 transaksi</p>
        </div>
        <div className="p-3 sm:p-4">
          <p className={label}>Laba bersih</p>
          {owner ? (
            <p className={`mt-1 text-base font-semibold sm:text-xl text-slate-900 ${num}`}>{rp(412500)}</p>
          ) : (
            <p className={`mt-1 text-base font-semibold sm:text-xl text-slate-400 ${num}`}>Rp ••••••</p>
          )}
          <p className="mt-1 text-xs text-slate-500">{owner ? 'Terbuka (PIN owner)' : 'Terkunci, butuh PIN owner'}</p>
        </div>
      </div>

      <ul className="divide-y divide-slate-200 border-b border-slate-200 text-sm">
        {TX.map(([name, amount]) => (
          <li key={name} className="flex items-center justify-between gap-3 px-4 py-2.5">
            <span className="text-slate-700">{name}</span>
            <span className={`text-slate-900 ${num}`}>{rp(amount)}</span>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between gap-3 p-4">
        <div role="group" aria-label="Mode tampilan" className="inline-flex border border-slate-300 text-sm font-semibold">
          {[[true, 'Owner'], [false, 'Kasir']].map(([val, name]) => (
            <button
              key={name}
              onClick={() => setOwner(val)}
              aria-pressed={owner === val}
              className={`px-4 py-2 transition-colors ${owner === val ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 hover:text-slate-900'}`}
            >
              {name}
            </button>
          ))}
        </div>
        <p className="text-right text-xs text-slate-500">Data contoh</p>
      </div>
    </div>
  )
}

/* ---------- Hero ---------- */

function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl gap-12 px-4 pb-20 pt-12 sm:px-6 sm:pt-20 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-7">
        <p className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 border border-slate-200 bg-white px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-600">
          <span>v1.0</span><span aria-hidden="true">•</span><span>Ringan 1.8 MB</span><span aria-hidden="true">•</span><span>Bisa Offline</span>
        </p>
        <h1 className="mt-6 text-[2.35rem] font-extrabold leading-[1.05] tracking-[-0.035em] text-slate-900 sm:text-6xl">
          Kasir cepat, stok terjaga, dan hitung HPP anti-boncos—dalam satu saku.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Karyawan tetap bisa melayani pembeli, tapi laba bersih cuma terlihat oleh owner. Uang di laci dicocokkan tiap shift, dan harga jual dihitung setelah komisi aplikasi.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={APK} download="Gera-Saku.apk" className={`${btnPrimary} px-5 py-3`}><DownloadIcon /> Download APK Android (1.8 MB)</a>
          <a href={APP_URL} target="_blank" rel="noopener noreferrer" className={`${btnSecondary} px-5 py-3`}>Coba Langsung di Browser</a>
        </div>
        <p className="mt-4 max-w-xl text-xs leading-relaxed text-slate-500">
          Kalau muncul peringatan "sumber tidak dikenal" saat memasang di luar Play Store, pilih <b className="font-semibold text-slate-700">Tetap Download</b> atau <b className="font-semibold text-slate-700">Izinkan</b>.
        </p>
      </div>
      <div className="lg:col-span-5">
        <Mockup />
      </div>
    </section>
  )
}

/* ---------- Simulasi HPP ---------- */

function MoneyInput({ id, value, onChange }) {
  return (
    <div className="mt-1.5 flex items-center border border-slate-300 bg-white focus-within:border-slate-900">
      <span className="pl-3 font-mono text-sm text-slate-500">Rp</span>
      <input
        id={id}
        inputMode="numeric"
        value={value ? value.toLocaleString('id-ID') : ''}
        placeholder="0"
        onChange={(e) => onChange(Number(e.target.value.replace(/\D/g, '').slice(0, 9)) || 0)}
        className={`w-full bg-transparent px-2 py-2.5 text-base text-slate-900 outline-none ${num}`}
      />
    </div>
  )
}

function PercentInput({ id, value, onChange, max = 100 }) {
  return (
    <div className="mt-1.5 flex items-center border border-slate-300 bg-white focus-within:border-slate-900">
      <input
        id={id}
        inputMode="decimal"
        value={value}
        onChange={(e) => {
          const n = parseFloat(e.target.value.replace(',', '.'))
          onChange(Number.isFinite(n) ? Math.min(Math.max(n, 0), max) : 0)
        }}
        className={`w-full bg-transparent px-3 py-2.5 text-base text-slate-900 outline-none ${num}`}
      />
      <span className="pr-3 font-mono text-sm text-slate-500">%</span>
    </div>
  )
}

function Simulator() {
  const [modal, setModal] = useState(12000)
  const [markup, setMarkup] = useState(30)
  const [komisi, setKomisi] = useState(20)
  const [layanan, setLayanan] = useState(5)

  const potonganPct = (komisi + layanan) / 100
  const valid = potonganPct < 1 && modal > 0
  const hargaKasir = modal * (1 + markup / 100)
  // shortcut: pembulatan ke Rp500 terdekat ke atas, ganti kalau kamu pakai kelipatan lain
  const hargaOjol = valid ? Math.ceil(hargaKasir / (1 - potonganPct) / 500) * 500 : 0
  const potongan = hargaOjol * potonganPct
  const bersih = hargaOjol - potongan
  const laba = bersih - modal

  const Row = ({ k, v, strong }) => (
    <div className="flex items-baseline justify-between gap-4 border-b border-slate-200 py-3 last:border-b-0">
      <dt className="text-sm text-slate-600">{k}</dt>
      <dd className={`${num} ${strong ? 'text-xl font-semibold text-slate-900 sm:text-2xl' : 'text-base text-slate-900'}`}>{v}</dd>
    </div>
  )

  return (
    <section id="simulasi" className="border-y border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className={label}>Simulasi HPP & Markup Ojol</p>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.03em] text-slate-900 sm:text-4xl">Cek harga jual di aplikasi sebelum daftar.</h2>
          <p className="mt-4 text-slate-600">Masukkan modal per porsi dan potongan aplikasi. Hasilnya harga jual yang masih menyisakan laba setelah dipotong.</p>

          <div className="mt-8 space-y-5">
            <div>
              <label htmlFor="modal" className="text-sm font-semibold text-slate-900">Modal bahan baku per porsi</label>
              <MoneyInput id="modal" value={modal} onChange={setModal} />
            </div>
            <div>
              <label htmlFor="markup" className="text-sm font-semibold text-slate-900">Target laba (markup dari modal)</label>
              <PercentInput id="markup" value={markup} onChange={setMarkup} max={500} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">Komisi aplikasi</p>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {[15, 20, 25, 30].map((k) => (
                  <button key={k} onClick={() => setKomisi(k)} aria-pressed={komisi === k} className={`border px-3.5 py-2 font-mono text-sm transition-colors ${komisi === k ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-300 text-slate-700 hover:border-slate-900'}`}>{k}%</button>
                ))}
              </div>
              <p className="mt-2 text-xs text-slate-500">Isi sesuai potongan di aplikasi yang kamu pakai. Angka di atas hanya pilihan cepat.</p>
            </div>
            <div>
              <label htmlFor="layanan" className="text-sm font-semibold text-slate-900">Biaya layanan lain</label>
              <PercentInput id="layanan" value={layanan} onChange={setLayanan} />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 lg:pl-8">
          <div className="border border-slate-900 bg-slate-50 p-5 sm:p-8" aria-live="polite">
            {valid ? (
              <dl>
                <Row k="Harga jual di kasir sendiri" v={rp(hargaKasir)} />
                <Row k={`Harga jual aman di aplikasi`} v={rp(hargaOjol)} strong />
                <Row k={`Potongan ${(komisi + layanan).toLocaleString('id-ID')}%`} v={`− ${rp(potongan)}`} />
                <Row k="Uang yang kamu terima" v={rp(bersih)} />
                <Row k="Laba bersih per porsi" v={rp(laba)} strong />
              </dl>
            ) : (
              <p className="py-6 text-sm text-slate-600">Isi modal lebih dari nol, dan pastikan total potongan di bawah 100%.</p>
            )}
          </div>
          <p className="mt-3 text-xs text-slate-500">Harga dibulatkan ke atas ke Rp 500 terdekat. Belum termasuk biaya kemasan dan ongkos tenaga kerja.</p>
        </div>
      </div>
    </section>
  )
}

/* ---------- Fitur (bento) ---------- */

function Card({ no, title, text, span, children }) {
  return (
    <article className={`flex flex-col border border-slate-200 bg-white p-6 sm:p-7 ${span}`}>
      <span className={label}>{no}</span>
      <h3 className="mt-4 text-xl font-bold tracking-tight text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
      <div className="mt-auto pt-6">{children}</div>
    </article>
  )
}

function Features() {
  return (
    <section id="fitur" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <p className={label}>Fitur Operasional</p>
      <h2 className="mt-4 max-w-2xl text-3xl font-extrabold leading-tight tracking-[-0.03em] text-slate-900 sm:text-4xl">Empat hal yang bikin toko tetap rapi.</h2>
      <div className="mt-10 grid gap-4 md:grid-cols-12">
        <Card no="01" span="md:col-span-7" title="Mode Kasir & Kunci PIN Owner" text="Karyawan tetap bisa transaksi tanpa melihat total laba bersih pemilik. Buka laporan laba harus pakai PIN owner.">
          <div className="flex gap-2 font-mono text-xs">
            <span className="border border-slate-300 px-2.5 py-1.5 text-slate-700">Kasir: transaksi</span>
            <span className="border border-slate-900 bg-slate-900 px-2.5 py-1.5 text-white">Owner: + laba (PIN)</span>
          </div>
        </Card>
        <Card no="02" span="md:col-span-5" title="Rekapan Shift & Cek Selisih Laci" text="Hitung uang fisik di laci lawan catatan sistem. Alasan void tercatat untuk diaudit.">
          <dl className={`space-y-1.5 text-sm ${num}`}>
            <div className="flex justify-between"><dt className="text-slate-500">Sistem</dt><dd>{rp(1048000)}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Fisik</dt><dd>{rp(1038000)}</dd></div>
            <div className="flex justify-between border-t border-slate-200 pt-1.5 font-semibold"><dt>Selisih</dt><dd>− {rp(10000)}</dd></div>
          </dl>
        </Card>
        <Card no="03" span="md:col-span-5" title="Kalkulator HPP, BEP & Markup Ojol" text="Hitung modal, titik impas, dan harga jual yang aman setelah potongan komisi marketplace.">
          <a href="#simulasi" className="text-sm font-semibold text-slate-900 underline decoration-[#61E3FC] decoration-2 underline-offset-4">Coba simulasinya</a>
        </Card>
        <Card no="04" span="md:col-span-7" title="Ringan & Siap Offline (APK / PWA)" text="Tetap lancar di HP Android spek standar. Ukuran APK sekitar 1.8 MB.">
          <p className={`${label} text-slate-700`}>APK 1.8 MB • Offline • Android & iPhone</p>
        </Card>
      </div>
    </section>
  )
}

/* ---------- Pasang ---------- */

function Lane({ tag, title, steps }) {
  return (
    <div className="border border-slate-200 bg-white p-6 sm:p-7">
      <p className={label}>{tag}</p>
      <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-900">{title}</h3>
      <ol className="mt-5 divide-y divide-slate-200 border-t border-slate-200">
        {steps.map((s, i) => (
          <li key={i} className="flex gap-4 py-3.5 text-sm text-slate-700">
            <span className="font-mono text-slate-400">0{i + 1}</span><span>{s}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Install() {
  return (
    <section id="pasang" className="border-t border-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <p className={label}>Cara Pasang</p>
        <h2 className="mt-4 max-w-2xl text-3xl font-extrabold leading-tight tracking-[-0.03em] text-slate-900 sm:text-4xl">Dua jalur, pilih yang paling gampang.</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <Lane tag="Jalur A / Android" title="Pasang APK" steps={['Tap Download APK dan tunggu file selesai diunduh.', 'Buka file Gera-Saku.apk. Kalau muncul peringatan sumber tidak dikenal, pilih Izinkan.', 'Tap Pasang, lalu buka Gera Saku dari layar utama.']} />
          <Lane tag="Jalur B / Browser" title="Tambahkan ke Layar Utama" steps={['Buka Web App Gera Saku di Chrome (Android) atau Safari (iPhone).', 'Android: menu titik tiga, lalu Instal aplikasi / Tambahkan ke layar utama. iPhone: tombol Bagikan, lalu Tambah ke Layar Utama.', 'Buka dari ikon baru di layar utama, seperti aplikasi biasa.']} />
        </div>
      </div>
    </section>
  )
}

/* ---------- Footer ---------- */

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <Logo />
          <p className="mt-4 text-sm text-slate-600">Gera Saku — by Project GERA</p>
          <a href="https://lynk.id/projectgera" target="_blank" rel="noopener noreferrer" className="mt-1 inline-block font-mono text-sm text-slate-900 underline decoration-[#61E3FC] decoration-2 underline-offset-4">lynk.id/projectgera</a>
        </div>
        <div className="flex flex-col gap-2 md:items-end">
          <a href={WA_URL} target="_blank" rel="noopener noreferrer" className={btnSecondary}>Bantuan via WhatsApp <span className={`${num} font-normal text-slate-500`}>+62 811-1303-098</span></a>
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">© 2026 Project GERA</p>
        </div>
      </div>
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
        <Simulator />
        <Features />
        <Install />
      </main>
      <Footer />
    </div>
  )
}
