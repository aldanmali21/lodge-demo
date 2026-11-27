import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft, BedDouble, Maximize2, Users, Check, Clock, ShieldCheck, Smartphone, BadgePercent, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { ugx } from './util'

// Rooms pages for a pitch site: /stay/<slug>/rooms (all rooms) and /stay/<slug>/rooms/<room> (one room).
export const roomSlug = (r) => r.type.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
const hasBreakfast = (L) => L.amenities.some(a => /breakfast/i.test(a))

function Specs({ r, className = '' }) {
  return (
    <div className={`flex flex-wrap gap-x-5 gap-y-2 text-sm text-st-ink/65 ${className}`}>
      <span className="flex items-center gap-1.5"><BedDouble className="w-4 h-4" />{r.beds}</span>
      {r.size && <span className="flex items-center gap-1.5"><Maximize2 className="w-4 h-4" />{r.size}</span>}
      <span className="flex items-center gap-1.5"><Users className="w-4 h-4" />Up to {r.capacity}</span>
    </div>
  )
}

export function RoomsIndex({ L, onBook }) {
  const from = Math.min(...L.rooms.map(r => r.ugx))
  const cover = L.rooms[0].photos[0]
  return (
    <main>
      <section className="relative min-h-[62vh] md:min-h-[70vh] flex items-end overflow-hidden">
        <img src={cover} alt="" className="absolute inset-0 w-full h-full object-cover st-kenburns" />
        <div className="absolute inset-0 bg-gradient-to-t from-st-ink/85 via-st-ink/35 to-st-ink/30" />
        <div className="relative max-w-7xl mx-auto px-5 pb-14 md:pb-20 pt-40 w-full text-white">
          <p data-reveal className="text-xs tracking-[.3em] uppercase text-st-glow font-semibold mb-5">Rooms & suites</p>
          <h1 data-reveal className="serif text-5xl md:text-8xl font-light leading-[.92]">Rest well at<br /><span className="italic text-st-glow">{L.short}.</span></h1>
          <p data-reveal style={{ '--d': '120ms' }} className="mt-6 text-white/80 max-w-xl text-lg">{L.rooms.length} room types, from <strong className="text-white">{ugx(from)}</strong> a night{hasBreakfast(L) ? ', breakfast included' : ''}. Book here and pay a 30% deposit by Mobile Money.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 py-20 md:py-28 grid md:grid-cols-2 gap-8 md:gap-10">
        {L.rooms.map((r, k) => (
          <article key={r.type} data-reveal style={{ '--d': `${(k % 2) * 120}ms` }} className="group rounded-[32px] overflow-hidden bg-st-sand/60 flex flex-col">
            <Link to={`/stay/${L.slug}/rooms/${roomSlug(r)}`} className="relative block h-72 md:h-96 overflow-hidden">
              <img src={r.photos[0]} alt={r.type} className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
              <span className="absolute top-5 left-5 px-3 py-1.5 rounded-full bg-st-paper/90 text-xs font-semibold">{r.photos.length} photo{r.photos.length > 1 ? 's' : ''}</span>
            </Link>
            <div className="p-7 md:p-9 flex flex-col flex-1">
              <h2 className="serif text-3xl md:text-4xl font-light">{r.type}</h2>
              <Specs r={r} className="mt-3" />
              <p className="mt-4 text-st-ink/70 leading-relaxed">{r.blurb}</p>
              <div className="mt-auto pt-7 flex flex-wrap items-end justify-between gap-4">
                <div><p className="text-xs text-st-ink/55">per night from</p><p className="serif text-3xl text-st-lake">{ugx(r.ugx)}</p></div>
                <div className="flex gap-2">
                  <Link to={`/stay/${L.slug}/rooms/${roomSlug(r)}`} className="px-5 py-3 rounded-full border border-st-ink/20 font-semibold hover:bg-st-ink hover:text-st-paper transition">View room</Link>
                  <button onClick={() => onBook(r.type)} className="st-btn px-5 py-3 rounded-full bg-st-accent text-white font-semibold flex items-center gap-2">Reserve <ArrowRight className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <InEveryStay L={L} />
    </main>
  )
}

function InEveryStay({ L }) {
  const promise = [
    [BadgePercent, 'Best price here', 'No booking-site commission, so booking direct costs you less.'],
    [Smartphone, 'Pay by Mobile Money', 'MTN MoMo, Airtel Money or card. A 30% deposit holds your room.'],
    [ShieldCheck, 'Free cancellation', 'Up to 48 hours before arrival.'],
    [Clock, `Check-in from ${L.checkIn}`, `Check-out by ${L.checkOut}.`],
  ]
  return (
    <section className="bg-st-lake text-st-paper py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-[.9fr_1.1fr] gap-12">
        <div>
          <p data-reveal className="text-xs tracking-[.3em] uppercase text-st-glow font-semibold mb-5">In every stay</p>
          <h2 data-reveal className="serif text-4xl md:text-6xl font-light leading-[.95]">Everything you <span className="italic text-st-glow">need.</span></h2>
          <div data-reveal className="mt-8 flex flex-wrap gap-2">{L.amenities.map(a => <span key={a} className="px-3.5 py-2 rounded-full bg-white/10 text-sm">{a}</span>)}</div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {promise.map(([I, t, d], k) => (
            <div key={t} data-reveal style={{ '--d': `${k * 80}ms` }} className="rounded-[24px] bg-white/[.06] border border-white/10 p-6">
              <I className="w-6 h-6 text-st-glow" /><p className="serif text-2xl mt-4">{t}</p><p className="text-st-paper/70 text-sm mt-2">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function RoomDetail({ L, room, onBook }) {
  const r = L.rooms.find(x => roomSlug(x) === room)
  const [lb, setLb] = useState(-1)
  if (!r) return <Navigate to={`/stay/${L.slug}/rooms`} replace />
  const others = L.rooms.filter(x => x !== r)
  const ph = r.photos
  return (
    <main className="pt-32 md:pt-36">
      <section className="max-w-7xl mx-auto px-5">
        <Link to={`/stay/${L.slug}/rooms`} className="inline-flex items-center gap-2 text-sm font-semibold text-st-ink/60 hover:text-st-ink"><ArrowLeft className="w-4 h-4" />All rooms</Link>
        <div className={`mt-6 grid gap-3 h-[52vh] md:h-[68vh] ${ph.length > 1 ? 'md:grid-cols-[2fr_1fr]' : ''}`}>
          <button onClick={() => setLb(0)} className="relative rounded-[28px] overflow-hidden group"><img src={ph[0]} alt={r.type} className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" /></button>
          {ph.length > 1 && (
            <div className="hidden md:grid gap-3" style={{ gridTemplateRows: `repeat(${Math.min(2, ph.length - 1)}, 1fr)` }}>
              {ph.slice(1, 3).map((src, j) => (
                <button key={src} onClick={() => setLb(j + 1)} className="relative rounded-[28px] overflow-hidden group">
                  <img src={src} alt="" className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                  {j === 1 && ph.length > 3 && <span className="absolute inset-0 bg-st-ink/45 grid place-items-center text-white font-semibold">+{ph.length - 3} more</span>}
                </button>
              ))}
            </div>
          )}
        </div>
        {ph.length > 1 && <button onClick={() => setLb(0)} className="md:hidden mt-3 text-sm font-semibold underline underline-offset-4">See all {ph.length} photos</button>}
      </section>

      <section className="max-w-7xl mx-auto px-5 py-14 md:py-20 grid lg:grid-cols-[1.4fr_.8fr] gap-12 items-start">
        <div>
          <p data-reveal className="text-xs tracking-[.3em] uppercase text-st-accent font-semibold mb-4">{L.name}</p>
          <h1 data-reveal className="serif text-5xl md:text-7xl font-light leading-[.95]">{r.type}</h1>
          <Specs r={r} className="mt-5 text-base" />
          <p data-reveal className="mt-8 text-lg leading-relaxed text-st-ink/75 max-w-2xl">{r.blurb}</p>
          <h2 data-reveal className="serif text-3xl mt-12">This room includes</h2>
          <ul data-reveal className="mt-5 grid sm:grid-cols-2 gap-3">
            {[...r.perks, ...L.amenities.filter(a => !r.perks.some(p => p.toLowerCase().split(/\W+/).some(w => w.length > 3 && a.toLowerCase().includes(w)))).slice(0, 6)].map(x => (
              <li key={x} className="flex items-center gap-3"><span className="w-7 h-7 rounded-full bg-st-sand grid place-items-center"><Check className="w-4 h-4 text-st-lake" /></span>{x}</li>
            ))}
          </ul>
          <h2 data-reveal className="serif text-3xl mt-12">Good to know</h2>
          <ul data-reveal className="mt-5 divide-y divide-st-ink/10 border-y border-st-ink/10 text-[15px]">
            <li className="py-3 flex justify-between gap-4"><span>Check-in</span><span className="text-st-ink/60">from {L.checkIn}</span></li>
            <li className="py-3 flex justify-between gap-4"><span>Check-out</span><span className="text-st-ink/60">by {L.checkOut}</span></li>
            <li className="py-3 flex justify-between gap-4"><span>Deposit</span><span className="text-st-ink/60">30% now, the rest on arrival</span></li>
            <li className="py-3 flex justify-between gap-4"><span>Cancellation</span><span className="text-st-ink/60">Free up to 48 hours before</span></li>
          </ul>
        </div>
        <aside className="lg:sticky lg:top-24 rounded-[32px] bg-st-sand/70 p-7 md:p-8">
          <p className="text-xs text-st-ink/55">per night from</p>
          <p className="serif text-5xl text-st-lake mt-1">{ugx(r.ugx)}</p>
          <p className="text-sm text-st-ink/60 mt-2">Taxes included{hasBreakfast(L) ? ', breakfast included' : ''}.</p>
          <button onClick={() => onBook(r.type)} className="st-btn mt-7 w-full py-4 rounded-full bg-st-accent text-white font-semibold flex items-center justify-center gap-2">Reserve this room <ArrowRight className="w-4 h-4" /></button>
          <Link to={`/stay/${L.slug}/contact`} className="mt-3 w-full py-4 rounded-full border border-st-ink/20 font-semibold flex items-center justify-center hover:bg-st-ink hover:text-st-paper transition">Ask a question</Link>
          <ul className="mt-7 space-y-2.5 text-sm text-st-ink/70">
            <li className="flex gap-2"><Check className="w-4 h-4 text-st-lake mt-0.5" />Pay by MTN MoMo, Airtel Money or card</li>
            <li className="flex gap-2"><Check className="w-4 h-4 text-st-lake mt-0.5" />Confirmation in under two minutes</li>
            <li className="flex gap-2"><Check className="w-4 h-4 text-st-lake mt-0.5" />Best price when you book direct</li>
          </ul>
        </aside>
      </section>

      {others.length > 0 && (
        <section className="bg-st-sand/60 py-20 md:py-24">
          <div className="max-w-7xl mx-auto px-5">
            <h2 data-reveal className="serif text-4xl md:text-5xl font-light mb-10">Other <span className="italic text-st-lake">rooms</span></h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {others.map((o, k) => (
                <Link key={o.type} to={`/stay/${L.slug}/rooms/${roomSlug(o)}`} data-reveal style={{ '--d': `${k * 80}ms` }} className="group rounded-[28px] overflow-hidden bg-st-paper">
                  <div className="h-56 overflow-hidden"><img src={o.photos[0]} alt={o.type} className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" /></div>
                  <div className="p-6 flex items-end justify-between gap-3"><div><p className="serif text-2xl">{o.type}</p><p className="text-sm text-st-ink/60 mt-1">from {ugx(o.ugx)}</p></div><ArrowRight className="w-5 h-5 transition group-hover:translate-x-1" /></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {lb >= 0 && (
        <div className="fixed inset-0 z-[70] bg-black/90 grid place-items-center" onClick={() => setLb(-1)}>
          <img src={ph[lb]} alt="" className="max-w-[92vw] max-h-[82vh] object-contain rounded-xl" onClick={e => e.stopPropagation()} />
          <p className="absolute bottom-6 text-white/70 text-sm">{lb + 1} / {ph.length}</p>
          <button className="absolute top-5 right-5 w-12 h-12 rounded-full bg-white/10 text-white grid place-items-center" aria-label="Close"><X /></button>
          {ph.length > 1 && <>
            <button onClick={e => { e.stopPropagation(); setLb((lb + ph.length - 1) % ph.length) }} className="absolute left-4 w-12 h-12 rounded-full bg-white/10 text-white grid place-items-center" aria-label="Previous"><ChevronLeft /></button>
            <button onClick={e => { e.stopPropagation(); setLb((lb + 1) % ph.length) }} className="absolute right-4 w-12 h-12 rounded-full bg-white/10 text-white grid place-items-center" aria-label="Next"><ChevronRight /></button>
          </>}
        </div>
      )}
    </main>
  )
}
