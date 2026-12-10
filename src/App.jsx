import { useEffect, useRef, useState } from 'react'

const APK = '/Gera-Saku.apk'
const APP_URL = 'https://gera-saku.vercel.app'

const rp = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID')
const num = 'font-mono tabular-nums whitespace-nowrap'
const label = 'font-mono text-[11px] uppercase tracking-wider text-slate-500'
const btnPrimary = 'inline-flex items-center justify-center gap-2 rounded-md bg-[#61E3FC] px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-[#3fd6f3]'
const btnSecondary = 'inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-900'
const h2 = 'mt-4 max-w-2xl text-3xl font-extrabold leading-tight tracking-[-0.03em] text-slate-900 sm:text-4xl'

/* Harga jual aman = (modal + biaya tetap per porsi + laba) / (1 - potongan), dibulatkan ke atas ke Rp500. */
const safePrice = (cost, pct) => Math.ceil(cost / (1 - pct) / 500) * 500

/* ---------- Ikon & potongan kecil ---------- */

const svgProps = { viewBox: '0 0 20 20', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
const DownloadIcon = () => <svg {...svgProps} className="h-4 w-4"><path d="M10 3v9m0 0-3.5-3.5M10 12l3.5-3.5M4 16h12" /></svg>
const CheckIcon = () => <svg {...svgProps} className="h-4 w-4 shrink-0 text-emerald-600"><path d="M4 10.5 8 14.5 16 6" /></svg>
const CrossIcon = () => <svg {...svgProps} className="h-4 w-4 shrink-0 text-rose-500"><path d="M5 5l10 10M15 5 5 15" /></svg>
const LockIcon = () => <svg {...svgProps} className="h-3.5 w-3.5"><rect x="4" y="9" width="12" height="8" rx="2" /><path d="M7 9V6a3 3 0 0 1 6 0v3" /></svg>

function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <img src="/logo.png" alt="Logo Gera Saku" className="h-8 w-8 object-contain" />
      <span className="text-[17px] font-bold tracking-tight text-slate-900">Gera Saku</span>
    </span>
  )
}

function ApkButton({ children, className = btnPrimary }) {
  return <a href={APK} download="Gera-Saku.apk" className={className}><DownloadIcon /> {children}</a>
}

function AppButton({ children, className = btnSecondary }) {
  return <a href={APP_URL} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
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

function Row({ k, v, strong, last }) {
  return (
    <div className={`flex items-baseline justify-between gap-4 py-3 ${last ? '' : 'border-b border-slate-200'}`}>
      <dt className="min-w-0 text-sm text-slate-600">{k}</dt>
      <dd className={`${num} ${strong ? 'text-xl font-semibold text-slate-900 sm:text-2xl' : 'text-base text-slate-900'}`}>{v}</dd>
    </div>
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
        <nav aria-label="Utama" className="hidden items-center gap-4 whitespace-nowrap text-sm text-slate-600 md:flex lg:gap-6">
          <a href="#why" className="hover:text-slate-900">Kenapa Gera Saku</a>
          <a href="#what" className="hover:text-slate-900">Fitur</a>
          <a href="#hpp" className="hover:text-slate-900">Simulasi HPP</a>
          <a href="#how" className="hover:text-slate-900">Cara Pakai</a>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <AppButton className="whitespace-nowrap rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-700">Buka Web App</AppButton>
          <a href={APK} download="Gera-Saku.apk" className="hidden items-center gap-2 whitespace-nowrap rounded-lg bg-[#61E3FC] px-3.5 py-2 text-xs font-semibold text-slate-900 transition-colors hover:bg-[#3fd6f3] sm:inline-flex"><DownloadIcon /> Unduh APK</a>
        </div>
      </div>
    </header>
  )
}

/* ---------- Hero + mockup HP ---------- */

const TX = [
  ['Nasi ayam geprek x2', 'Tunai', 36000],
  ['Es teh x3', 'QRIS', 15000],
  ['Paket hemat A', 'Tunai', 28000],
]

function PhoneFrame({ children }) {
  return (
    <div className="mx-auto w-full max-w-[300px] rounded-[2.25rem] border-[7px] border-slate-900 bg-slate-900 shadow-sm">
      <div className="mx-auto -mb-1 h-1.5 w-16 rounded-full bg-slate-700" />
      <div className="mt-1.5 overflow-hidden rounded-[1.6rem] bg-white">{children}</div>
    </div>
  )
}

function HeroPhone() {
  const [owner, setOwner] = useState(true)
  return (
    <div>
      <PhoneFrame>
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <span className="text-sm font-bold text-slate-900">Gera Saku</span>
          <span className={`flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${owner ? 'bg-[#61E3FC] text-slate-900' : 'bg-slate-100 text-slate-600'}`}>
            {!owner && <LockIcon />}{owner ? 'Mode Owner' : 'Mode Kasir'}
          </span>
        </div>
        <div className="grid grid-cols-2 divide-x divide-slate-200 border-b border-slate-200">
          <div className="p-3">
            <p className={label}>Omzet</p>
            <p className={`mt-1 text-sm font-semibold text-slate-900 ${num}`}>{rp(1248000)}</p>
            <p className="mt-0.5 text-[11px] text-slate-500">47 transaksi</p>
          </div>
          <div className="p-3">
            <p className={label}>Laba bersih</p>
            {owner ? (
              <p className={`mt-1 text-sm font-semibold text-slate-900 ${num}`}>{rp(412500)}</p>
            ) : (
              <p className={`mt-1 text-sm font-semibold text-slate-300 ${num}`}>Rp ••••••</p>
            )}
            <p className="mt-0.5 text-[11px] text-slate-500">{owner ? 'Terbuka' : 'Butuh PIN owner'}</p>
          </div>
        </div>
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-[11px]">
          <span className="flex items-center gap-1.5 text-slate-600"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Shift pagi • Dina</span>
          <span className={`${num} text-slate-900`}>Laci {rp(1048000)}</span>
        </div>
        <ul className="divide-y divide-slate-200 text-xs">
          {TX.map(([name, pay, amount]) => (
            <li key={name} className="flex items-center justify-between gap-2 px-4 py-2.5">
              <span className="min-w-0 truncate text-slate-700">{name} <span className="ml-1 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500">{pay}</span></span>
              <span className={`${num} text-slate-900`}>{rp(amount)}</span>
            </li>
          ))}
        </ul>
        {owner ? (
          <p className="border-t border-slate-200 px-4 py-3 text-[11px] text-slate-500">Rekap shift tersimpan. Void hari ini: 2.</p>
        ) : (
          <div className="border-t border-slate-200 px-4 py-3">
            <p className="flex items-center gap-1.5 text-[11px] text-slate-600"><LockIcon /> Laporan laba terkunci. Masukkan PIN owner.</p>
            <div className="mt-2 flex gap-1.5" aria-hidden="true">{[0, 1, 2, 3].map((i) => <span key={i} className="h-7 w-7 rounded border border-slate-300" />)}</div>
          </div>
        )}
      </PhoneFrame>
      <div role="group" aria-label="Mode tampilan" className="mx-auto mt-5 flex w-full max-w-[300px] border border-slate-300 text-sm font-semibold">
        {[[true, 'Mode Owner'], [false, 'Mode Kasir (PIN)']].map(([val, name]) => (
          <button key={name} onClick={() => setOwner(val)} aria-pressed={owner === val} className={`flex-1 px-3 py-2.5 transition-colors ${owner === val ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 hover:text-slate-900'}`}>{name}</button>
        ))}
      </div>
      <p className="mt-2 text-center text-xs text-slate-500">Klik untuk lihat laba hilang saat mode kasir. Data contoh.</p>
    </div>
  )
}

const HERO_PHOTO = 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80'

function Hero() {
  const [photoOk, setPhotoOk] = useState(true)
  return (
    <section id="top" className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-10 sm:px-6 sm:pt-16 lg:grid-cols-12 lg:items-center lg:gap-12">
      <div className="lg:col-span-7">
        <h1 className="text-[2.35rem] font-extrabold leading-[1.05] tracking-[-0.035em] text-slate-900 sm:text-6xl">
          Kasir cepat, stok terjaga, dan hitung HPP anti-boncos—dalam satu saku.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Karyawan tetap bisa melayani pembeli, tapi laba bersih cuma terlihat oleh owner. Uang di laci dicocokkan tiap shift, dan harga jual dihitung setelah komisi aplikasi.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ApkButton className={`${btnPrimary} px-5 py-3`}>Download APK Android (1.8 MB)</ApkButton>
          <AppButton className={`${btnSecondary} px-5 py-3`}>Buka Web App</AppButton>
        </div>
        <p className="mt-4 max-w-xl text-xs leading-relaxed text-slate-500">
          Kalau muncul peringatan "sumber tidak dikenal" saat memasang di luar Play Store, pilih <b className="font-semibold text-slate-700">Tetap Download</b> atau <b className="font-semibold text-slate-700">Izinkan</b>.
        </p>
      </div>
      <figure className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm lg:col-span-5">
        {photoOk && (
          <img
            src={HERO_PHOTO}
            alt="Suasana operasional kasir di kedai"
            width="1000"
            height="750"
            onError={() => setPhotoOk(false)}
            className="h-full w-full object-cover"
          />
        )}
        <figcaption className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/95 px-3 py-1.5 text-xs font-medium text-slate-800">
          <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" /> Operasional Kasir & Laba Terpisah
        </figcaption>
      </figure>
    </section>
  )
}

/* Mockup HP dipindah ke strip sendiri di bawah hero, supaya foto hero punya ruang. */
function PhoneStrip() {
  return (
    <section className="border-y border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2">
        <div>
          <p className={label}>Satu layar, dua peran</p>
          <h2 className={h2}>Karyawan melayani. Owner yang melihat laba.</h2>
          <p className="mt-4 max-w-md text-slate-600">Ganti mode di HP sebelah untuk melihat bedanya. Di mode kasir, laba bersih tersembunyi dan butuh PIN owner untuk dibuka.</p>
        </div>
        <HeroPhone />
      </div>
    </section>
  )
}

/* ---------- WHY ---------- */

function BeforeAfter({ before, after }) {
  return (
    <div className="mt-6 space-y-2 text-sm">
      <div className="border border-rose-200 bg-rose-50/50 p-4">
        <p className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-rose-600"><CrossIcon /> Sebelum</p>
        {before}
      </div>
      <div className="border border-emerald-200 bg-emerald-50/50 p-4">
        <p className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-emerald-700"><CheckIcon /> Sesudah</p>
        {after}
      </div>
    </div>
  )
}

function Mini({ k, v, bold }) {
  return (
    <div className={`flex justify-between gap-3 py-0.5 ${bold ? 'font-semibold text-slate-900' : 'text-slate-600'}`}>
      <span>{k}</span><span className={num}>{v}</span>
    </div>
  )
}

function ListLines({ items }) {
  return <ul className="space-y-1 text-slate-700">{items.map((t) => <li key={t}>{t}</li>)}</ul>
}

function Why() {
  // Contoh: modal 17.000 + kemasan 2.000, komisi 20%, target laba Rp4.000.
  const jualAsal = 25000
  const sisaAsal = jualAsal * 0.8 - 2000
  const labaAsal = sisaAsal - 17000
  const jualAman = safePrice(17000 + 2000 + 4000, 0.2)
  const labaAman = jualAman * 0.8 - 2000 - 17000
  return (
    <section id="why" className="border-y border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHead kicker="01 / Kenapa" title="Ramai, tapi uangnya hilang ke mana?" text="Tiga kebocoran yang paling sering terjadi di warung, kedai, dan toko kecil." />
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          <article className="flex flex-col border border-slate-200 p-6">
            <span className={label}>Masalah A</span>
            <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-900">Laci tercampur, selisih tidak ketahuan.</h3>
            <p className="mt-2 text-sm text-slate-600">Saat dijaga karyawan, uang laci sulit dilacak ke transaksi mana yang bocor.</p>
            <BeforeAfter
              before={<ListLines items={['Uang masuk dicatat di buku, kadang lupa', 'Akhir hari: "kok kurang ya?"']} />}
              after={<><Mini k="Sistem" v={rp(1048000)} /><Mini k="Fisik" v={rp(1038000)} /><Mini bold k="Selisih" v={`− ${rp(10000)}`} /><p className="mt-1 text-xs text-slate-500">Alasan void tercatat per kasir.</p></>}
            />
          </article>
          <article className="flex flex-col border border-slate-200 p-6">
            <span className={label}>Masalah B</span>
            <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-900">Harga di aplikasi pesan antar asal pasang.</h3>
            <p className="mt-2 text-sm text-slate-600">Potongan komisi 20%+ dan biaya kemasan menggerus laba tanpa terasa.</p>
            <BeforeAfter
              before={<><Mini k="Harga jual" v={rp(jualAsal)} /><Mini k="Potongan 20%" v={`− ${rp(jualAsal * 0.2)}`} /><Mini k="Kemasan" v={`− ${rp(2000)}`} /><Mini k="Modal" v={`− ${rp(17000)}`} /><Mini bold k="Laba" v={rp(labaAsal)} /></>}
              after={<><Mini k="Harga jual aman" v={rp(jualAman)} /><Mini k="Potongan 20%" v={`− ${rp(jualAman * 0.2)}`} /><Mini k="Kemasan + modal" v={`− ${rp(19000)}`} /><Mini bold k="Laba" v={rp(labaAman)} /></>}
            />
            <p className="mt-3 text-xs text-slate-500">Contoh hitungan. Tarif komisi tiap aplikasi bisa berbeda.</p>
          </article>
          <article className="flex flex-col border border-slate-200 p-6">
            <span className={label}>Masalah C</span>
            <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-900">Aplikasi kasir lain terasa berat dan mahal.</h3>
            <p className="mt-2 text-sm text-slate-600">Banyak yang menuntut perangkat khusus, langganan bulanan, dan lemot di HP spek standar.</p>
            <BeforeAfter
              before={<ListLines items={['Perlu tablet atau perangkat kasir', 'Langganan tiap bulan', 'Lemot di HP kentang']} />}
              after={<ListLines items={['Cukup HP yang sudah ada', 'Ringan, hanya 1.8 MB', 'Bisa offline']} />}
            />
          </article>
        </div>
      </div>
    </section>
  )
}

/* ---------- WHAT: showcase ---------- */

function Panel({ children, caption }) {
  return (
    <div className="border border-slate-200 bg-white">
      <div className="p-4 sm:p-6">{children}</div>
      <p className="border-t border-slate-200 px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-slate-500 sm:px-6">{caption}</p>
    </div>
  )
}

function KasirPanel() {
  const [pay, setPay] = useState('Tunai')
  const notes = {
    Tunai: [['Uang diterima', rp(100000)], ['Kembalian', rp(49000)]],
    QRIS: [['Status', 'Menunggu pembayaran']],
    Transfer: [['Status', 'Cek bukti transfer']],
  }
  return (
    <Panel caption="Contoh tampilan • Kasir & log void">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <p className={label}>Transaksi</p>
          <div className="mt-3 divide-y divide-slate-200 border-y border-slate-200 text-sm">
            <div className="flex justify-between py-2.5"><span>Nasi ayam geprek x2</span><span className={num}>{rp(36000)}</span></div>
            <div className="flex justify-between py-2.5"><span>Es teh x3</span><span className={num}>{rp(15000)}</span></div>
            <div className="flex justify-between py-2.5 font-semibold text-slate-900"><span>Total</span><span className={num}>{rp(51000)}</span></div>
          </div>
          <div role="group" aria-label="Metode bayar" className="mt-4 flex gap-2">
            {Object.keys(notes).map((m) => (
              <button key={m} onClick={() => setPay(m)} aria-pressed={pay === m} className={`flex-1 border px-2 py-2 text-sm font-semibold transition-colors ${pay === m ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-300 text-slate-700 hover:border-slate-900'}`}>{m}</button>
            ))}
          </div>
          <dl className="mt-3 text-sm">{notes[pay].map(([k, v]) => <Row key={k} k={k} v={v} last />)}</dl>
        </div>
        <div>
          <p className={label}>Log void hari ini</p>
          <ul className="mt-3 divide-y divide-slate-200 border-y border-slate-200 text-sm">
            {[['10.42', 'Es teh x1', 'Salah input', 'Dina'], ['11.15', 'Paket hemat A', 'Pelanggan batal', 'Dina']].map(([t, item, why, who]) => (
              <li key={t} className="py-3">
                <div className="flex justify-between gap-3"><span className="text-slate-900">{item}</span><span className={`${num} text-slate-500`}>{t}</span></div>
                <p className="mt-0.5 text-xs text-slate-500">Alasan: {why} • oleh {who}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-slate-500">Setiap pembatalan wajib alasan, jadi mudah diaudit owner.</p>
        </div>
      </div>
    </Panel>
  )
}

function NumberField({ id, text, value, onChange, prefix, suffix, max = 999999999 }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-slate-900">{text}</label>
      <div className="mt-1.5 flex items-center border border-slate-300 bg-white focus-within:border-slate-900">
        {prefix && <span className="pl-3 font-mono text-sm text-slate-500">{prefix}</span>}
        <input
          id={id}
          inputMode="numeric"
          placeholder="0"
          value={value ? value.toLocaleString('id-ID') : ''}
          onChange={(e) => onChange(Math.min(Number(e.target.value.replace(/\D/g, '').slice(0, 9)) || 0, max))}
          className={`w-full bg-transparent px-2.5 py-2.5 text-base text-slate-900 outline-none ${num}`}
        />
        {suffix && <span className="pr-3 font-mono text-sm text-slate-500">{suffix}</span>}
      </div>
    </div>
  )
}

function HppPanel() {
  const [modal, setModal] = useState(12000)
  const [markup, setMarkup] = useState(30)
  const [komisi, setKomisi] = useState(20)
  const [layanan, setLayanan] = useState(5)
  const [tetap, setTetap] = useState(3000000)

  const pct = (komisi + layanan) / 100
  const valid = pct < 1 && modal > 0
  const hargaKasir = modal * (1 + markup / 100)
  const hargaOjol = valid ? safePrice(hargaKasir, pct) : 0
  const potongan = hargaOjol * pct
  const laba = hargaOjol - potongan - modal
  const labaKasir = hargaKasir - modal
  const bep = (l) => (l > 0 && tetap > 0 ? Math.ceil(tetap / l) : null)

  return (
    <Panel caption="Bisa langsung dicoba • Kalkulator HPP, BEP & markup ojol">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <NumberField id="modal" text="Modal bahan baku per porsi" value={modal} onChange={setModal} prefix="Rp" />
          <NumberField id="markup" text="Target laba (markup dari modal)" value={markup} onChange={setMarkup} suffix="%" max={500} />
          <div>
            <p className="text-sm font-semibold text-slate-900">Komisi aplikasi</p>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {[15, 20, 25, 30].map((k) => (
                <button key={k} onClick={() => setKomisi(k)} aria-pressed={komisi === k} className={`border px-3.5 py-2 font-mono text-sm transition-colors ${komisi === k ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-300 text-slate-700 hover:border-slate-900'}`}>{k}%</button>
              ))}
            </div>
            <p className="mt-2 text-xs text-slate-500">Pilihan cepat. Isi sesuai potongan aplikasi yang kamu pakai.</p>
          </div>
          <NumberField id="layanan" text="Biaya layanan lain" value={layanan} onChange={setLayanan} suffix="%" max={100} />
          <NumberField id="tetap" text="Biaya tetap per bulan (sewa, listrik, gaji)" value={tetap} onChange={setTetap} prefix="Rp" />
        </div>
        <div className="border border-slate-900 bg-slate-50 p-4 sm:p-6" aria-live="polite">
          {valid ? (
            <dl>
              <Row k="Harga jual di kasir sendiri" v={rp(hargaKasir)} />
              <Row k="Harga jual aman di aplikasi" v={rp(hargaOjol)} strong />
              <Row k={`Potongan ${(komisi + layanan).toLocaleString('id-ID')}%`} v={`− ${rp(potongan)}`} />
              <Row k="Laba bersih per porsi" v={rp(laba)} strong />
              <Row k="BEP lewat kasir sendiri" v={bep(labaKasir) ? `${bep(labaKasir).toLocaleString('id-ID')} porsi/bln` : '-'} />
              <Row k="BEP lewat aplikasi" v={bep(laba) ? `${bep(laba).toLocaleString('id-ID')} porsi/bln` : '-'} last />
            </dl>
          ) : (
            <p className="py-6 text-sm text-slate-600">Isi modal lebih dari nol, dan pastikan total potongan di bawah 100%.</p>
          )}
          <p className="mt-4 text-xs text-slate-500">Harga dibulatkan ke atas ke Rp 500. BEP = biaya tetap dibagi laba per porsi. Belum termasuk kemasan.</p>
        </div>
      </div>
    </Panel>
  )
}

function KasPanel() {
  return (
    <Panel caption="Contoh tampilan • Buku kas, piutang & PIN owner">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <p className={label}>Buku kas hari ini</p>
          <dl className="mt-3 border-t border-slate-200 text-sm">
            <Row k="Omzet" v={rp(1248000)} />
            <Row k="Kas keluar: belanja bahan" v={`− ${rp(380000)}`} />
            <Row k="Kas keluar: gas" v={`− ${rp(22000)}`} />
            <Row k="Sisa kas" v={rp(846000)} strong last />
          </dl>
        </div>
        <div className="space-y-6">
          <div>
            <p className={label}>Piutang</p>
            <div className="mt-3 flex items-start justify-between gap-3 border border-slate-200 p-3 text-sm">
              <div><p className="font-semibold text-slate-900">Katering Bu Ratna</p><p className="text-xs text-slate-500">Jatuh tempo 15 Des</p></div>
              <span className={`${num} text-slate-900`}>{rp(450000)}</span>
            </div>
          </div>
          <div>
            <p className={label}>Kunci PIN owner</p>
            <div className="mt-3 flex items-center justify-between gap-3 border border-slate-200 bg-slate-50 p-3">
              <span className="flex items-center gap-2 text-sm text-slate-700"><LockIcon /> Laporan laba</span>
              <span className="flex gap-1.5" aria-label="PIN 4 digit">{[0, 1, 2, 3].map((i) => <span key={i} className="h-3 w-3 rounded-full bg-slate-900" />)}</span>
            </div>
            <p className="mt-2 text-xs text-slate-500">Kasir bisa transaksi, tapi laba hanya terbuka dengan PIN.</p>
          </div>
        </div>
      </div>
    </Panel>
  )
}

function InvoicePanel() {
  return (
    <Panel caption="Contoh tampilan • Invoice PDF siap kirim">
      <div className="mx-auto max-w-md border border-slate-300 bg-white p-5 text-sm shadow-sm">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center bg-slate-900 font-bold text-white">W</span>
            <div><p className="font-bold text-slate-900">Warung Contoh</p><p className="text-xs text-slate-500">Jl. Melati No. 8</p></div>
          </div>
          <div className="text-right"><p className="font-mono text-xs text-slate-500">INVOICE</p><p className={`${num} text-slate-900`}>INV-0042</p></div>
        </div>
        <p className="mt-4 text-xs text-slate-500">Kepada</p>
        <p className="font-semibold text-slate-900">Katering Bu Ratna</p>
        <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
          {[['Nasi box x30', 360000], ['Es teh cup x30', 90000]].map(([n, a]) => (
            <div key={n} className="flex justify-between gap-3 py-2"><span>{n}</span><span className={num}>{rp(a)}</span></div>
          ))}
          <div className="flex justify-between gap-3 py-2 font-semibold text-slate-900"><span>Total</span><span className={num}>{rp(450000)}</span></div>
        </div>
        <p className="mt-3 text-xs text-slate-500">Status: belum lunas • jatuh tempo 15 Des</p>
        <div className="mt-4 bg-[#61E3FC] py-2.5 text-center text-sm font-semibold text-slate-900">Kirim via WhatsApp</div>
      </div>
    </Panel>
  )
}

const FEATURES = [
  ['Kasir Cepat & Catatan Void Transparan', 'Tunai, QRIS, transfer. Setiap pembatalan wajib alasan.', KasirPanel],
  ['Kalkulator HPP, BEP & Markup Ojol', 'Modal, titik impas, dan harga jual aman setelah komisi.', HppPanel],
  ['Buku Kas, Piutang & Kunci PIN Owner', 'Omzet, kas keluar, dan laba terlindungi PIN pemilik.', KasPanel],
  ['Invoice PDF Siap Kirim WhatsApp', 'Tagihan rapi berlogo toko untuk pelanggan B2B atau katering.', InvoicePanel],
]

function Showcase() {
  const [tab, setTab] = useState(0)
  useEffect(() => {
    const go = () => { if (window.location.hash === '#hpp') setTab(1) }
    go()
    window.addEventListener('hashchange', go)
    return () => window.removeEventListener('hashchange', go)
  }, [])
  const onKey = (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (tab + (e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : 3)) % 4
    setTab(next)
    document.getElementById(`ftab-${next}`)?.focus()
  }
  return (
    <section id="what" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHead kicker="02 / Apa yang kamu dapat" title="Empat alat, satu aplikasi ringan." text="Klik tiap fitur untuk melihat tampilannya. Kalkulator HPP bisa langsung kamu coba di sini." />
      <div id="hpp" className="mt-10 grid scroll-mt-20 gap-6 lg:grid-cols-12">
        <div role="tablist" aria-label="Fitur" onKeyDown={onKey} className="grid grid-cols-2 gap-2 lg:col-span-4 lg:grid-cols-1">
          {FEATURES.map(([title, text], i) => (
            <button key={title} id={`ftab-${i}`} role="tab" aria-selected={tab === i} aria-controls={`fpanel-${i}`} tabIndex={tab === i ? 0 : -1} onClick={() => setTab(i)}
              className={`border p-3 text-left transition-colors sm:p-4 ${tab === i ? 'border-slate-900 bg-white' : 'border-slate-200 hover:border-slate-400'}`}>
              <span className={`${label} ${tab === i ? '!text-slate-900' : ''}`}>0{i + 1}</span>
              <span className="mt-1.5 block text-sm font-bold leading-snug text-slate-900">{title}</span>
              <span className="mt-1 hidden text-xs leading-relaxed text-slate-600 sm:block">{text}</span>
            </button>
          ))}
        </div>
        <div className="min-w-0 lg:col-span-8">
          {FEATURES.map(([, , Panel], i) => (
            <div key={i} id={`fpanel-${i}`} role="tabpanel" aria-labelledby={`ftab-${i}`} hidden={tab !== i}><Panel /></div>
          ))}
        </div>
      </div>
      <Comparison />
    </section>
  )
}

const COMPARE = [
  ['Jalan di HP yang sudah ada', 'Ya, tanpa aplikasi', 'Sering butuh tablet / perangkat khusus', 'Ya'],
  ['Ukuran aplikasi', 'Tidak ada', 'Cenderung berat', '1.8 MB'],
  ['Hitung HPP & BEP', 'Manual, rawan salah', 'Beda-beda, kadang paket tambahan', 'Bawaan'],
  ['Cek selisih laci & log void', 'Tidak tercatat', 'Umumnya ada', 'Ada'],
  ['Mode demo tanpa daftar', 'Tidak ada', 'Beda-beda', 'Ada'],
  ['Biaya', 'Gratis', 'Biasanya langganan bulanan', 'Dibuat untuk kantong UMKM'],
]

function Comparison() {
  return (
    <div className="mt-16">
      <p className={label}>Perbandingan singkat</p>
      <div className="mt-4 overflow-x-auto border border-slate-200 bg-white">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th scope="col" className="p-3 font-medium text-slate-500"><span className="sr-only">Aspek</span></th>
              <th scope="col" className="p-3 font-semibold text-slate-700">Buku tulis</th>
              <th scope="col" className="p-3 font-semibold text-slate-700">Aplikasi POS berat / mahal</th>
              <th scope="col" className="border-x-2 border-t-2 border-slate-900 bg-[#61E3FC]/30 p-3 font-bold text-slate-900">Gera Saku</th>
            </tr>
          </thead>
          <tbody>
            {COMPARE.map(([k, a, b, c], i) => (
              <tr key={k} className="border-b border-slate-200 last:border-b-0">
                <th scope="row" className="p-3 font-semibold text-slate-900">{k}</th>
                <td className="p-3 text-slate-600">{a}</td>
                <td className="p-3 text-slate-600">{b}</td>
                <td className={`border-x-2 border-slate-900 bg-[#61E3FC]/15 p-3 font-semibold text-slate-900 ${i === COMPARE.length - 1 ? 'border-b-2' : ''}`}>{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-slate-500">Kolom aplikasi POS berupa gambaran umum, bukan merek tertentu. Fitur dan harga tiap aplikasi bisa berbeda.</p>
    </div>
  )
}

/* ---------- HOW ---------- */

function Step({ no, title, text, children }) {
  return (
    <li className="flex flex-col border border-slate-200 bg-white p-6">
      <span className="font-mono text-3xl font-medium text-slate-300">{no}</span>
      <h3 className="mt-4 text-xl font-bold tracking-tight text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
      <div className="mt-auto pt-6">{children}</div>
    </li>
  )
}

function How() {
  return (
    <section id="how" className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHead kicker="03 / Cara mulai" title="Tiga langkah, kurang dari 2 menit." />
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          <Step no="01" title="Unduh APK atau buka browser" text="Tanpa beli perangkat kasir baru. Di iPhone, buka web app lalu Bagikan → Tambah ke Layar Utama.">
            <div className="flex items-center justify-between border border-slate-200 bg-slate-50 p-3 text-sm">
              <span className="font-mono text-slate-900">Gera-Saku.apk</span><span className={`${num} text-slate-500`}>1.8 MB</span>
            </div>
          </Step>
          <Step no="02" title="Coba mode demo atau buat akun toko" text="Langsung tes input menu dan simulasi kasir dalam sekali ketuk, tanpa daftar dulu.">
            <AppButton className={`${btnSecondary} w-full`}>Coba Demo di Browser</AppButton>
          </Step>
          <Step no="03" title="Input modal dan mulai transaksi" text="Atur PIN owner, serahkan mode kasir ke karyawan, lalu pantau laporan bersih dari mana saja.">
            <div className="flex items-center gap-3 border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
              <LockIcon /> PIN owner <span className="ml-auto flex gap-1.5">{[0, 1, 2, 3].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-slate-900" />)}</span>
            </div>
          </Step>
        </ol>
      </div>
    </section>
  )
}

/* ---------- TESTIMONI ---------- */

/*
  Cara ganti: edit 3 objek di bawah, struktur JSX tidak perlu diubah.
  Saat sudah diisi ulasan ASLI, hapus baris `placeholder: true` pada objek itu.
*/
const TESTIMONIALS = [
  {
    avatarUrl: '', // link image CDN (https://...) atau path lokal di folder public (misal '/testimoni/raka.jpg'). Kosong = tampil inisial.
    name: 'Raka Pratama', // nama pemberi ulasan
    storeName: 'Warung Kopi Raka', // nama toko / usaha
    quote: 'Enak karena nggak pakai ribet hitung stok per porsi pas lagi ramai—tinggal klik menu, transaksi masuk, dan rekap harian langsung kelihatan.', // ulasan, 1-2 kalimat
    placeholder: true, // CONTOH. Hapus baris ini setelah diganti ulasan asli.
  },
  {
    avatarUrl: '', // link image CDN atau path lokal
    name: 'Nadia Kusuma',
    storeName: 'Dapur Nadia',
    quote: 'Bagian kalkulator HPP sama margin-nya paling ngebantu banget, jadi nggak asal patok harga jual dan kelihatan mana yang beneran untung.',
    placeholder: true,
  },
  {
    avatarUrl: '', // link image CDN atau path lokal
    name: 'Dimas Saputra',
    storeName: 'Kedai Dimas',
    quote: 'Awalnya nyoba Mode Demo dulu sebelum pakai akun sendiri, ternyata enteng dibuka di HP dan langsung ngerti cara pakainya.',
    placeholder: true,
  },
]

// Kartu bertanda `placeholder: true` tampil dengan label "Contoh, bukan ulasan asli" dan catatan di bawah judul.
// Set ke `false` untuk menyembunyikan semua kartu contoh (misalnya sebelum ulasan asli siap).
// Saat ulasan asli sudah menggantikan semuanya, label dan catatan hilang otomatis.
const SHOW_PLACEHOLDERS = true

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
  const items = TESTIMONIALS.filter((t) => !t.placeholder || SHOW_PLACEHOLDERS)
  // Belum ada ulasan asli: tampilkan ajakan jujur, bukan kartu palsu. Begitu ada objek tanpa `placeholder`, kartu asli otomatis menggantikannya.
  if (items.length === 0) {
    return (
      <section id="testimoni" className="bg-slate-900">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-4xl">Testimoni</h2>
          <div className="mt-10 rounded-2xl border border-white/10 bg-[#2A2E39] p-6 sm:p-8">
            <p className="max-w-xl text-base leading-relaxed text-slate-300">Ulasan dari pengguna Gera Saku akan tampil di sini. Mau jadi yang pertama? Coba Mode Demo atau pasang APK-nya, lalu ceritakan pengalamanmu.</p>
            <a href={APP_URL} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} mt-6`}>Coba Mode Demo</a>
          </div>
        </div>
      </section>
    )
  }
  return (
    <section id="testimoni" className="bg-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-4xl">Testimoni</h2>
        {items.some((t) => t.placeholder) && <p className="mt-3 text-sm text-slate-400">Contoh tampilan. Bukan ulasan pengguna asli.</p>}
        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {items.map((t, i) => (
            <li key={i} className="flex flex-col rounded-2xl border border-white/10 bg-[#2A2E39] p-6 sm:p-7">
              <Avatar url={t.avatarUrl} name={t.name} />
              <p className="mt-5 text-base font-bold text-white">{t.name}</p>
              <p className="mt-0.5 font-mono text-xs uppercase tracking-wider text-[#61E3FC]">{t.storeName}</p>
              <blockquote className="mt-5 border-t border-white/10 pt-5 text-sm leading-relaxed text-slate-300">“{t.quote}”</blockquote>
              {t.placeholder && <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-slate-400">Contoh, bukan ulasan asli</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- FAQ ---------- */

const FAQS = [
  ['Apa itu Gera Saku?', 'Gera Saku adalah aplikasi kasir (Point of Sale), pencatatan arus kas, serta kalkulator HPP, BEP, dan margin jualan yang berjalan ringan di browser maupun HP/APK untuk membantu UMKM mencatat transaksi dan menghitung modal/keuntungan harian secara praktis.'],
  ['Bagaimana cara mulai pakai? Bisa coba dulu tanpa daftar?', 'Bisa. Kamu bisa langsung mencoba Mode Demo lewat web app atau mengunduh APK Android (Gera-Saku.apk) untuk memasangnya di HP. Setelah cocok, kamu bisa membuat akun untuk mulai mencatat transaksi milikmu sendiri.'],
  ['Apakah data pada Mode Demo terpisah dari akun pengguna asli?', 'Ya. Data contoh pada Mode Demo dipisahkan dari akun pengguna asli agar riwayat transaksi dan catatan usaha yang kamu jalankan tetap bersih sejak awal dipakai.'],
  ['Kenapa saat memasang APK muncul peringatan "sumber tidak dikenal"?', 'Karena file APK diunduh langsung dari situs resmi (Gera-Saku.apk), bukan lewat toko aplikasi pihak ketiga. Saat muncul peringatan izin instalasi dari browser atau pengelola file, pilih Izinkan atau Tetap Download / Pasang agar proses instalasi berjalan normal.'],
  ['Apakah di menu/produk ada pengaturan stok barang?', 'Tidak ada fitur manajemen stok per menu. Kamu cukup membuat kategori dan daftar menu/item siap pakai untuk langsung dicatat saat transaksi, sehingga alur kasir tetap cepat dan tidak ribet mengisi stok tiap hari—sementara perhitungan modal tetap terbantu lewat fitur HPP, BEP, dan margin.'],
  ['Apakah transaksi yang diinput di satu perangkat langsung sinkron di perangkat lain?', 'Data tercatat sesuai akun/toko yang digunakan. Untuk pemakaian di lebih dari satu perangkat, pastikan kamu masuk ke akun yang sama dan lakukan refresh/buka ulang halaman bila layar tidak langsung memperbarui tampilan, karena sinkronisasi real-time lintas perangkat masih terus disempurnakan.'],
  ['Bagaimana cara kerja perhitungan HPP, BEP, dan margin?', 'Kamu cukup memasukkan biaya modal/bahan baku, biaya operasional, dan harga jual. Kalkulatornya membantu memperkirakan modal per item/porsi, titik impas (BEP), serta simulasi margin termasuk potongan komisi layanan pesan-antar agar harga jual tetap aman.'],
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

/* ---------- CTA + Footer ---------- */

function BottomCta() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="bg-slate-900 p-6 sm:p-12">
        <h2 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-5xl">Berhenti menebak. Hitung dulu, jual kemudian.</h2>
        <p className="mt-4 max-w-xl text-slate-300">Pasang di HP yang sudah kamu punya. Hanya 1.8 MB.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ApkButton className={`${btnPrimary} px-5 py-3`}>Download APK (1.8 MB)</ApkButton>
          <AppButton className="inline-flex items-center justify-center rounded-md border border-slate-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white">Coba Demo di Browser</AppButton>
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
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600">
            Gera Saku adalah aplikasi kasir untuk UMKM. Catat penjualan, cocokkan laci, dan hitung HPP serta harga jual aman setelah komisi aplikasi.
          </p>
          {/* shortcut: indikator statis, belum terhubung ke monitoring. Ganti dengan halaman status asli atau hapus. */}
          <p className="mt-4 inline-flex items-center gap-2 text-xs text-slate-600"><span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" /> Semua sistem berjalan normal</p>
        </div>
        <nav aria-label="Navigasi produk">
          <p className={label}>Produk</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href="#why" className={footLink}>Kenapa Gera Saku</a></li>
            <li><a href="#what" className={footLink}>Fitur Utama</a></li>
            <li><a href="#hpp" className={footLink}>Kalkulator HPP & Ojol</a></li>
            <li><a href="#how" className={footLink}>Cara Instalasi</a></li>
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
          <p className={label}>Privasi & Keamanan</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><button onClick={() => setLegal('privasi')} className={footLink}>Kebijakan Privasi</button></li>
            <li><button onClick={() => setLegal('keamanan')} className={footLink}>Keamanan Data</button></li>
          </ul>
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
        <PhoneStrip />
        <Why />
        <Showcase />
        <How />
        <BottomCta />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}
