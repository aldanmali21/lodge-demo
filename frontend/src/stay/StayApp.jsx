import { memo, useEffect, useMemo, useRef, useState } from 'react'
import { useParams, Navigate, Link, useLocation } from 'react-router-dom'
import Contact from './Contact'
import { RoomsIndex, RoomDetail, roomSlug } from './RoomsPages'
import { ArrowRight, ArrowUpRight, BedDouble, Maximize2, Users, Star, MapPin, Phone, Mail, Plus, Minus, X, ChevronLeft, ChevronRight, Wifi, Coffee, Plane, ShieldCheck, Smartphone, BadgePercent, Clock, LayoutDashboard } from 'lucide-react'
import { LODGES } from './lodges'
import BookingDrawer from './BookingDrawer'
import { CONNECTED } from './lodgely'
import { ugx, toInputDate, addDays } from './util'
import './stay.css'

// Public pitch website template. One page, every section driven by the lodge's entry in lodges.js.
// Bookings go to the same in-browser lodge system as the demo dashboard (/dashboard?lodge=<slug>).
export default function StayApp({ page }) {
  const { slug, room } = useParams()
  const L = LODGES[slug]
  if (!L) return <Navigate to={`/stay/${Object.keys(LODGES)[0]}`} replace />
  return <Site key={(page || 'home') + (room || '')} L={L} page={page} room={room} />
}

function useReveal(dep) {
  useEffect(() => {
    const els = document.querySelectorAll('.stay [data-reveal], .stay .st-mask')
    const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) } }), { threshold: 0.15, rootMargin: '0px 0px -40px 0px' })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}

function useScrollY() {
  const [y, setY] = useState(0)
  useEffect(() => {
    let raf = 0
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setY(window.scrollY)) }
    window.addEventListener('scroll', on, { passive: true })
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf) }
  }, [])
  return y
}

let introShown = false // the opening curtain plays once per visit, not on every page change

function Site({ L, page, room }) {
  const contact = !!page // any sub-page (contact, rooms) starts at the top with no intro
  const { hash } = useLocation()
  const [intro, setIntro] = useState(!contact && !introShown)
  introShown = true
  const [drawer, setDrawer] = useState(null) // null | { roomType? }
  const [stay, setStay] = useState(() => ({ from: toInputDate(addDays(new Date(), 1)), to: toInputDate(addDays(new Date(), 3)), guests: 2 }))
  const y = useScrollY()
  useReveal(L.slug + (page || '') + (room || ''))
  useEffect(() => {
    if (contact) { window.scrollTo(0, 0); return }
    if (!hash) return
    const t = setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 400)
    return () => clearTimeout(t)
  }, [contact, hash])

  useEffect(() => {
    const rm = room && L.rooms.find(x => roomSlug(x) === room)
    document.title = page === 'contact' ? `Contact us · ${L.name}` : page === 'rooms' ? `${rm ? rm.type : 'Rooms'} · ${L.name}` : `${L.name} · ${L.kicker.split('·').pop().trim()}`
    const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex, nofollow'; document.head.appendChild(m)
    const t = setTimeout(() => setIntro(false), 2600)
    return () => { m.remove(); clearTimeout(t) }
  }, [L])

  useEffect(() => { document.body.style.overflow = drawer ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [drawer])

  const vars = useMemo(() => Object.fromEntries(Object.entries(L.palette).map(([k, v]) => [`--st-${k}`, v])), [L])
  const book = (roomType) => setDrawer({ roomType })
  const docH = typeof document !== 'undefined' ? document.documentElement.scrollHeight - window.innerHeight : 1

  return (
    <div className="stay min-h-screen" style={vars}>
      {intro && <Intro L={L} />}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-[60] bg-st-accent st-progress" style={{ transform: `scaleX(${Math.min(1, y / Math.max(1, docH))})` }} />
      <DemoRibbon L={L} />
      <Nav L={L} y={y} solidAlways={page === 'contact' || !!room} onBook={() => book()} page={page || 'home'} />
      {page === 'contact' ? <Contact L={L} onBook={() => book()} /> : page === 'rooms' ? (room ? <RoomDetail L={L} room={room} onBook={book} /> : <RoomsIndex L={L} onBook={book} />) : <>
      <Hero L={L} y={y} stay={stay} setStay={setStay} onBook={() => book()} />
      <Marquee items={L.amenities} />
      <Story L={L} y={y} />
      {L.wake && <Wake L={L} onBook={() => book()} />}
      <Rooms L={L} onBook={book} />
      <Direct L={L} />
      <Experiences L={L} y={y} onBook={() => book()} />
      <Gallery L={L} />
      {L.quotes?.length > 0 && <Quotes L={L} />}
      <Location L={L} />
      <Faq L={L} />
      <FinalCta L={L} onBook={() => book()} />
      </>}
      <Footer L={L} />

      <a href={`https://wa.me/${L.whatsapp}?text=${encodeURIComponent(`Hello ${L.name}, I would like to ask about a room.`)}`} target="_blank" rel="noreferrer"
        className={`st-pulse fixed z-40 right-5 bottom-24 md:bottom-6 w-14 h-14 transition-all duration-500 ${y > 500 ? '' : 'max-md:opacity-0 max-md:pointer-events-none max-md:translate-y-4'} rounded-full bg-[#25d366] text-white grid place-items-center shadow-xl`} aria-label="Chat on WhatsApp">
        <WhatsIcon className="w-7 h-7" />
      </a>
      <div className={`md:hidden fixed bottom-0 inset-x-0 z-40 p-3 bg-st-paper/90 backdrop-blur border-t border-st-ink/10 transition-transform duration-500 ${y > 500 ? '' : 'translate-y-full'}`}>
        <button onClick={() => book()} className="st-btn w-full py-3.5 rounded-full bg-st-accent text-white font-semibold flex items-center justify-center gap-2">Check availability <ArrowRight className="w-4 h-4" /></button>
      </div>

      <BookingDrawer L={L} open={!!drawer} preset={drawer} stay={stay} setStay={setStay} onClose={() => setDrawer(null)} />
    </div>
  )
}

function Intro({ L }) {
  const words = L.name.split(' ')
  return (
    <div className="st-intro">
      <div className="text-center px-6">
        <p className="serif text-st-paper text-5xl md:text-7xl">
          {words.map((w, i) => <span key={i} className="word mr-3"><span style={{ animationDelay: `${150 + i * 120}ms` }}>{w}</span></span>)}
        </p>
        <div className="bar mt-6 mx-auto w-40" />
        <p className="mt-4 text-st-glow/80 text-xs tracking-[.35em] uppercase st-fade-up" style={{ animationDelay: '.6s' }}>{L.kicker}</p>
      </div>
    </div>
  )
}

function DemoRibbon({ L }) {
  return (
    <div className="relative z-50 bg-st-ink text-st-paper/80 text-[12px] md:text-[13px]">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between gap-3">
        <p className="truncate"><span className="text-st-glow font-semibold">Sample website</span> by Lodgely · {CONNECTED ? 'bookings go into a live Lodgely demo property' : 'demo payments only'}{L.placeholderPhotos ? ' · placeholder photos and prices' : ''}</p>
        {!CONNECTED && <Link to={`/dashboard?lodge=${L.slug}`} className="shrink-0 inline-flex items-center gap-1.5 text-st-paper hover:text-st-glow font-semibold"><LayoutDashboard className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Open the</span> booking system <ArrowUpRight className="w-3.5 h-3.5" /></Link>}
      </div>
    </div>
  )
}

function Nav({ L, y, onBook, page = 'home', solidAlways = false }) {
  const home = page === 'home'
  const scrolled = y > 60
  const solid = scrolled || solidAlways
  const [open, setOpen] = useState(false)
  const base = `/stay/${L.slug}`
  const links = [['Home', base, 'home'], ['Rooms', base + '/rooms', 'rooms'], ['Experiences', home ? '#experiences' : base + '#experiences'], ['Gallery', home ? '#gallery' : base + '#gallery'], ['Contact', base + '/contact', 'contact']]
  return (
    <header className={`fixed left-0 right-0 z-40 transition-all duration-500 ${scrolled ? 'top-0' : 'top-[34px] md:top-[37px]'} ${solid ? 'bg-st-paper/85 backdrop-blur-md shadow-[0_1px_0_rgb(0_0_0/.06)]' : ''}`}>
      <div className={`max-w-7xl mx-auto px-5 flex items-center justify-between transition-all duration-500 ${solid ? 'h-16' : 'h-20'}`}>
        <a href={home ? '#top' : base} className={`flex items-center gap-3 ${solid ? 'text-st-ink' : 'text-white'}`}>
          <span className={`w-10 h-10 rounded-full grid place-items-center serif text-xl border ${solid ? 'border-st-ink/20' : 'border-white/40'}`}>{L.monogram}</span>
          <span className="serif text-xl md:text-2xl leading-none">{L.name}</span>
        </a>
        <nav className={`hidden md:flex items-center gap-8 text-sm font-medium ${solid ? 'text-st-ink/80' : 'text-white/90'}`}>
          {links.map(([t, h, id]) => h.startsWith('/') ? <Link key={t} to={h} onClick={() => id === 'home' && home && window.scrollTo({ top: 0, behavior: 'smooth' })} className={`st-link ${id === page ? 'font-bold' : ''}`} aria-current={id === page ? 'page' : undefined}>{t}</Link> : <a key={t} href={h} className="st-link">{t}</a>)}
          <button onClick={onBook} className="st-btn st-btn-light px-6 py-2.5 rounded-full bg-st-accent text-white font-semibold">Book direct</button>
        </nav>
        <button onClick={() => setOpen(!open)} className={`md:hidden w-11 h-11 rounded-full grid place-items-center ${solid ? 'text-st-ink' : 'text-white'}`} aria-label="Menu">
          <span className="relative w-6 h-3"><i className={`absolute left-0 right-0 h-0.5 bg-current transition ${open ? 'top-1.5 rotate-45' : 'top-0'}`} /><i className={`absolute left-0 right-0 h-0.5 bg-current transition ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} /></span>
        </button>
      </div>
      <div className={`md:hidden overflow-hidden transition-all duration-500 bg-st-ink ${open ? 'max-h-[34rem]' : 'max-h-0'}`}>
        <div className="px-6 py-6 flex flex-col gap-4">
          {links.map(([t, h]) => h.startsWith('/') ? <Link key={t} to={h} onClick={() => setOpen(false)} className="serif text-3xl text-st-paper">{t}</Link> : <a key={t} href={h} onClick={() => setOpen(false)} className="serif text-3xl text-st-paper">{t}</a>)}
          <button onClick={() => { setOpen(false); onBook() }} className="mt-2 py-3 rounded-full bg-st-accent text-white font-semibold">Book direct</button>
        </div>
      </div>
    </header>
  )
}

function Hero(props) {
  return props.L.layers ? <LayeredHero {...props} /> : <SlideHero {...props} />
}

// Layered hero: lake plate, the headline, then papyrus in front. Scrolling moves each plane at its
// own rate (papyrus rises past the headline), and the pointer shifts them a little in opposite ways.
function LayeredHero({ L, y, stay, setStay, onBook }) {
  const [a, b, c] = L.headline
  const d0 = 2.1
  const [m, setM] = useState({ x: 0, y: 0 })
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    let raf = 0
    const on = (e) => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setM({ x: e.clientX / window.innerWidth - .5, y: e.clientY / window.innerHeight - .5 })) }
    window.addEventListener('pointermove', on, { passive: true })
    return () => { window.removeEventListener('pointermove', on); cancelAnimationFrame(raf) }
  }, [])
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800
  const t = Math.min(1, y / vh) // 0 at top, 1 after one screen
  const narrow = typeof window !== 'undefined' && window.innerWidth < 768 // keep the booking bar clear on phones
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden bg-st-ink">
      <picture>
        <source media="(max-width: 767px)" srcSet={L.layers.plateMobile} />
        <img src={L.layers.plate} alt="" className="st-plate absolute inset-0 w-full h-full object-cover will-change-transform"
          style={{ transform: `translate3d(${m.x * -14}px, ${y * .22 + m.y * -8}px, 0) scale(${1.06 + t * .05})` }} />
      </picture>
      <div className="absolute inset-0 bg-gradient-to-t from-st-ink/85 via-st-ink/10 to-st-ink/40" />
      <div className="absolute inset-y-0 left-0 w-full md:w-[65%] bg-gradient-to-r from-st-ink/60 to-transparent" />
      <div className="relative min-h-[100svh] max-w-7xl mx-auto px-5 flex flex-col justify-end pt-36 md:pt-40 pb-10 md:pb-14">
        <div style={{ transform: `translate3d(0, ${y * .45}px, 0)`, opacity: 1 - t * 1.1 }}>
          <p className="st-fade-up text-white/85 text-xs md:text-sm tracking-[.3em] uppercase mb-5 flex items-center gap-3" style={{ animationDelay: `${d0}s` }}><span className="w-8 h-px bg-st-glow" />{L.kicker}</p>
          <h1 className="serif text-white text-[min(12.5vw,11svh)] md:text-[min(7.2vw,13svh)] lg:text-[min(104px,13svh)] leading-[.92] font-light [text-shadow:0_2px_30px_rgb(0_0_0/.25)]">
            <span className="st-line"><span style={{ animationDelay: `${d0 + .1}s` }}>{a}</span></span>
            <span className="st-line"><span className="italic text-st-glow" style={{ animationDelay: `${d0 + .22}s` }}>{b}</span></span>
            <span className="st-line"><span style={{ animationDelay: `${d0 + .34}s` }}>{c}</span></span>
          </h1>
          <div className="mt-5 md:mt-8 grid lg:grid-cols-[1fr_auto] gap-6 items-end">
            <p className="st-fade-up hidden sm:block max-w-xl text-white/85 text-base md:text-lg leading-relaxed" style={{ animationDelay: `${d0 + .5}s` }}>{L.intro}</p>
            <div className="st-fade-up flex items-center gap-2 text-white text-sm" style={{ animationDelay: `${d0 + .6}s` }}>
              {L.rating && <span className="flex text-st-glow">{[0, 1, 2, 3, 4].map(k => <Star key={k} className="w-4 h-4 fill-current" />)}</span>}
              {L.rating ? <span><strong>{L.rating}</strong> from {L.reviews} guest reviews</span> : <span>{L.town}, Uganda</span>}
            </div>
          </div>
        </div>
        <div className="relative z-[4]"><QuickBook stay={stay} setStay={setStay} onBook={onBook} delay={d0 + .75} /></div>
      </div>
      {/* papyrus foreground: nearest plane, rises over the headline as you scroll */}
      <div aria-hidden="true" className="absolute z-[3] bottom-0 left-1/2 -translate-x-1/2 w-[160%] md:left-auto md:translate-x-0 md:-right-[6%] md:w-[60%] lg:w-[56%] pointer-events-none">
        <img src={L.layers.fore} alt="" className="st-fore block w-full max-w-none will-change-transform [filter:blur(1.2px)_drop-shadow(0_10px_30px_rgb(0_0_0/.35))]"
          style={{ transform: `translate3d(${m.x * 26}px, ${(narrow ? 40 : 14) - t * 30 + m.y * 6}%, 0) scale(${1 + t * .18})`, transformOrigin: '70% 100%' }} />
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 z-[3] bg-gradient-to-t from-st-ink/70 to-transparent pointer-events-none" />
      <SpinBadge onClick={onBook} />
    </section>
  )
}

function SlideHero({ L, y, stay, setStay, onBook }) {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI(n => (n + 1) % L.hero.length), 6500); return () => clearInterval(t) }, [L])
  const [a, b, c] = L.headline
  const d0 = 2.1 // after the intro curtain
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden bg-st-ink">
      <div className="absolute inset-0" style={{ transform: `translateY(${y * 0.35}px)` }}>
        {L.hero.map((src, k) => <div key={src} className={`st-hero-img ${k === i ? 'on' : ''}`} style={{ backgroundImage: `url(${src})` }} />)}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/15 to-black/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent" />
      <div className="relative min-h-[100svh] max-w-7xl mx-auto px-5 flex flex-col justify-end pt-36 md:pt-40 pb-10 md:pb-14">
        <p className="st-fade-up text-white/85 text-xs md:text-sm tracking-[.3em] uppercase mb-5 flex items-center gap-3" style={{ animationDelay: `${d0}s` }}><span className="w-8 h-px bg-st-glow" />{L.kicker}</p>
        <h1 className="serif text-white text-[min(12.5vw,11svh)] md:text-[min(7.2vw,13svh)] lg:text-[min(104px,13svh)] leading-[.92] font-light">
          <span className="st-line"><span style={{ animationDelay: `${d0 + .1}s` }}>{a}</span></span>
          <span className="st-line"><span className="italic text-st-glow" style={{ animationDelay: `${d0 + .22}s` }}>{b}</span></span>
          <span className="st-line"><span style={{ animationDelay: `${d0 + .34}s` }}>{c}</span></span>
        </h1>
        <div className="mt-5 md:mt-8 grid lg:grid-cols-[1fr_auto] gap-6 items-end">
          <p className="st-fade-up hidden sm:block max-w-xl text-white/85 text-base md:text-lg leading-relaxed" style={{ animationDelay: `${d0 + .5}s` }}>{L.intro}</p>
          <div className="st-fade-up flex items-center gap-2 text-white text-sm" style={{ animationDelay: `${d0 + .6}s` }}>
            {L.rating && <span className="flex text-st-glow">{[0, 1, 2, 3, 4].map(k => <Star key={k} className="w-4 h-4 fill-current" />)}</span>}
            {L.rating ? <span><strong>{L.rating}</strong> from {L.reviews} guest reviews</span> : <span>{L.town}, Uganda</span>}
          </div>
        </div>
        <QuickBook stay={stay} setStay={setStay} onBook={onBook} delay={d0 + .75} />
      </div>
      <SpinBadge onClick={onBook} />
      <div className="absolute bottom-4 right-5 hidden md:flex gap-1.5">
        {L.hero.map((_, k) => <button key={k} onClick={() => setI(k)} className={`h-1 rounded-full transition-all duration-500 ${k === i ? 'w-8 bg-white' : 'w-3 bg-white/40'}`} aria-label={`Photo ${k + 1}`} />)}
      </div>
    </section>
  )
}

function QuickBook({ stay, setStay, onBook, delay }) {
  const f = 'bg-transparent text-white outline-none w-full min-w-0 text-[13px] sm:text-[15px] [color-scheme:dark]'
  return (
    <div className="st-fade-up mt-6 md:mt-8 rounded-[28px] bg-white/10 backdrop-blur-xl border border-white/20 p-2 md:p-2.5 grid grid-cols-2 md:grid-cols-[1fr_1fr_.8fr_auto] gap-1.5 md:gap-0 md:divide-x divide-white/15" style={{ animationDelay: `${delay}s` }}>
      <label className="px-4 py-2.5"><span className="block text-[11px] uppercase tracking-widest text-white/60">Check in</span><input type="date" className={f} value={stay.from} min={toInputDate(new Date())} onChange={e => setStay(s => ({ ...s, from: e.target.value, to: e.target.value >= s.to ? toInputDate(addDays(e.target.value, 1)) : s.to }))} /></label>
      <label className="px-4 py-2.5"><span className="block text-[11px] uppercase tracking-widest text-white/60">Check out</span><input type="date" className={f} value={stay.to} min={toInputDate(addDays(stay.from, 1))} onChange={e => setStay(s => ({ ...s, to: e.target.value }))} /></label>
      <div className="px-4 py-2.5 hidden md:flex items-center justify-between">
        <div><span className="block text-[11px] uppercase tracking-widest text-white/60">Guests</span><span className="text-white text-[15px]">{stay.guests} guest{stay.guests > 1 ? 's' : ''}</span></div>
        <div className="flex gap-1.5">
          <button onClick={() => setStay(s => ({ ...s, guests: Math.max(1, s.guests - 1) }))} className="w-8 h-8 rounded-full border border-white/30 text-white grid place-items-center hover:bg-white/10" aria-label="Fewer guests"><Minus className="w-3.5 h-3.5" /></button>
          <button onClick={() => setStay(s => ({ ...s, guests: Math.min(6, s.guests + 1) }))} className="w-8 h-8 rounded-full border border-white/30 text-white grid place-items-center hover:bg-white/10" aria-label="More guests"><Plus className="w-3.5 h-3.5" /></button>
        </div>
      </div>
      <button onClick={onBook} className="st-btn st-btn-light col-span-2 md:col-span-1 md:ml-2 px-7 py-4 rounded-[22px] bg-st-accent text-white font-semibold flex items-center justify-center gap-2 !border-0">See rooms & prices <ArrowRight className="w-4 h-4" /></button>
    </div>
  )
}

function SpinBadge({ onClick }) {
  const text = 'BOOK DIRECT · BEST RATE · NO BOOKING FEES · '
  return (
    <button onClick={onClick} className="hidden lg:block absolute right-10 top-[max(26%,150px)] w-36 h-36 text-white group" aria-label="Book direct">
      <svg viewBox="0 0 100 100" className="st-spin w-full h-full">
        <defs><path id="st-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
        <text fontSize="8.6" letterSpacing="1.6" fill="currentColor" fontFamily="Manrope" fontWeight="600"><textPath href="#st-circle">{text}</textPath></text>
      </svg>
      <span className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-st-accent grid place-items-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-45"><ArrowUpRight className="w-6 h-6" /></span>
    </button>
  )
}

function Marquee({ items }) {
  const row = [...items, ...items]
  return (
    <div className="bg-st-lake text-st-paper py-5 overflow-hidden border-y border-black/10">
      <div className="st-marquee">
        {row.map((t, k) => <span key={k} className="serif italic text-2xl md:text-3xl px-7 whitespace-nowrap flex items-center gap-7">{t}<span className="text-st-glow not-italic text-base">✦</span></span>)}
      </div>
    </div>
  )
}

function Counter({ to, decimals = 0 }) {
  const ref = useRef(null)
  const [v, setV] = useState(0)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now(); const dur = 1600
      const tick = (t) => { const p = Math.min(1, (t - t0) / dur); setV(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick) }
      requestAnimationFrame(tick)
    }, { threshold: .6 })
    io.observe(el); return () => io.disconnect()
  }, [to])
  return <span ref={ref}>{v.toFixed(decimals)}</span>
}

function Story({ L, y }) {
  const ref = useRef(null)
  const off = ref.current ? (ref.current.getBoundingClientRect().top) : 0
  return (
    <section ref={ref} className="relative grain py-24 md:py-36">
      <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-[1.05fr_1fr] gap-14 lg:gap-20 items-center">
        <div>
          <p data-reveal className="text-xs tracking-[.3em] uppercase text-st-accent font-semibold mb-6">Welcome</p>
          <h2 className="serif text-5xl md:text-7xl leading-[.95] font-light">
            <span data-reveal className="block">{L.story.title[0]}</span>
            <span data-reveal className="block italic text-st-lake" style={{ '--d': '120ms' }}>{L.story.title[1]}</span>
          </h2>
          <p data-reveal className="mt-8 text-lg leading-relaxed text-st-ink/75 max-w-xl" style={{ '--d': '200ms' }}>{L.story.text}</p>
          <div className="mt-12 grid gap-4 max-w-lg" style={{ gridTemplateColumns: `repeat(${L.stats.length}, minmax(0, 1fr))` }}>
            {L.stats.map(([n, t, dec], k) => (
              <div key={t} data-reveal style={{ '--d': `${k * 120}ms` }} className="border-t border-st-ink/15 pt-4">
                <p className="serif text-4xl md:text-5xl text-st-lake"><Counter to={n} decimals={dec} /></p>
                <p className="text-xs md:text-sm text-st-ink/60 mt-1">{t}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative h-[520px] md:h-[640px]">
          <div className="st-mask st-arch absolute right-0 top-0 w-[78%] h-[88%] shadow-2xl"><img src={L.story.img} alt="" className="w-full h-full object-cover" style={{ objectPosition: `50% ${50 + off * 0.04}%` }} /></div>
          <div className="st-mask absolute left-0 bottom-0 w-[46%] h-[44%] rounded-[24px] overflow-hidden border-[6px] border-st-paper shadow-xl" style={{ '--d': '300ms', transform: `translateY(${off * -0.08}px)` }}><img src={L.story.img2} alt="" className="w-full h-full object-cover" /></div>
          <div data-reveal="zoom" style={{ '--d': '600ms' }} className="absolute left-[38%] top-[8%] bg-st-paper rounded-2xl px-5 py-4 shadow-xl">
            <p className="text-xs text-st-ink/60">Check-in from</p><p className="serif text-2xl">{L.checkIn}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

// The peak. A pinned, scroll-scrubbed walk from the bed, through the doors, onto the terrace at sunrise.
// Signature: the sunrise dial. The visitor's scroll is the hour; the clock and the light move with it,
// and the morning ends on the booking button.
// Scroll-scrubbed sunrise: an image sequence drawn on a canvas (smooth on phones, where seeking video stutters).
// Progress is eased every animation frame, and neighbouring frames are cross-faded so motion never steps.
const Wake = memo(function Wake({ L, onBook }) {
  const W = L.wake
  const outer = useRef(null)
  const cv = useRef(null)
  const [p, setP] = useState(0)
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  useEffect(() => {
    const mobile = window.innerWidth < 768
    const base = mobile ? W.framesMobile : W.framesDesktop
    const imgs = Array.from({ length: W.frames }, () => null)
    let alive = true
    const load = (i) => new Promise(res => { const im = new Image(); im.decoding = 'async'; im.onload = () => { if (alive) imgs[i] = im; res() }; im.onerror = res; im.src = `${base}${String(i + 1).padStart(3, '0')}.webp` })
    // first frame, then every 8th, then fill the gaps: the scene is usable almost at once
    const order = [0, ...Array.from({ length: W.frames }, (_, i) => i).filter(i => i && i % 8 === 0), ...Array.from({ length: W.frames }, (_, i) => i).filter(i => i % 8)]
    ;(async () => { for (let k = 0; k < order.length; k += 6) await Promise.all(order.slice(k, k + 6).map(load)) })()
    const nearest = (i, dir) => { for (let j = i; j >= 0 && j < W.frames; j += dir) if (imgs[j]) return imgs[j]; return null }
    const c = cv.current, ctx = c.getContext('2d')
    const size = () => { const d = Math.min(window.devicePixelRatio || 1, 2); c.width = Math.round(c.clientWidth * d); c.height = Math.round(c.clientHeight * d); drawn = -1 }
    const paint = (im, s, alpha) => {
      const z = 1 + s * .32, cw = c.width, ch = c.height
      const k = Math.max(cw / im.width, ch / im.height) * z
      const w = im.width * k, h = im.height * k
      ctx.globalAlpha = alpha
      ctx.drawImage(im, (cw - w) / 2, (ch - h) * .42, w, h)
    }
    let s = 0, drawn = -1, shown = -1, raf = 0
    size(); window.addEventListener('resize', size)
    const tick = () => {
      const el = outer.current
      if (el) {
        const r = el.getBoundingClientRect(), span = el.offsetHeight - window.innerHeight
        const target = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0
        const near = r.top < window.innerHeight * 1.5 && r.bottom > -window.innerHeight * .5
        s += (target - s) * (reduced ? 1 : .12)
        if (Math.abs(target - s) < .0004) s = target
        if (near && s !== drawn) {
          const f = (reduced ? 1 : s) * (W.frames - 1), i = Math.floor(f), t = f - i
          const a = nearest(i, -1) || nearest(i, 1), b = t > .001 ? nearest(i + 1, 1) : null
          if (a) {
            paint(a, s, 1); if (b && b !== a) paint(b, s, t); ctx.globalAlpha = 1
            drawn = imgs[i] && (t <= .001 || imgs[i + 1]) ? s : -1 // keep redrawing until the exact frames have loaded
          }
        }
        if (Math.abs(s - shown) > .0015 || (s === target && s !== shown)) { shown = s; setP(s) }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => { alive = false; cancelAnimationFrame(raf); window.removeEventListener('resize', size) }
  }, [W, reduced])
  const [h0, m0] = W.from.split(':').map(Number); const [h1, m1] = W.to.split(':').map(Number)
  const mins = Math.round((h0 * 60 + m0) + p * ((h1 * 60 + m1) - (h0 * 60 + m0)))
  const clock = `${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, '0')}`
  const ang = Math.PI * (1 - p) // sun travels the arc left to right
  const line = (from, to) => { const k = Math.min(1, Math.max(0, (p - from) / .06)) * Math.min(1, Math.max(0, (to - p) / .06)); return { opacity: k, transform: `translate3d(0, ${(1 - k) * 18}px, 0)` } }
  const end = Math.min(1, Math.max(0, (p - .72) / .12))
  const cheapest = Math.min(...L.rooms.map(r => r.ugx))
  return (
    <section ref={outer} id="morning" className="relative bg-st-ink" style={{ height: reduced ? 'auto' : '360svh' }}>
      <div className={`${reduced ? 'relative' : 'sticky top-0'} h-[100svh] overflow-hidden`} style={{ backgroundImage: `url(${W.poster})`, backgroundSize: 'cover', backgroundPosition: '50% 42%' }}>
        <canvas ref={cv} className="absolute inset-0 w-full h-full" aria-hidden="true" />
        {/* light: deep blue before sunrise, warm as the hour moves */}
        <div className="absolute inset-0 pointer-events-none mix-blend-multiply" style={{ background: 'rgb(20 40 70)', opacity: .55 * (1 - p) }} />
        <div className="absolute inset-0 pointer-events-none mix-blend-soft-light" style={{ background: 'rgb(255 170 90)', opacity: .5 * p }} />
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black/45 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />

        {/* sunrise dial */}
        <div className="absolute top-24 md:top-28 right-5 md:right-10 text-white text-right">
          <svg viewBox="0 0 120 66" className="w-28 md:w-36 ml-auto" aria-hidden="true">
            <path d="M6 60 A54 54 0 0 1 114 60" fill="none" stroke="currentColor" strokeOpacity=".25" strokeWidth="1" strokeDasharray="2 4" />
            <path d="M6 60 A54 54 0 0 1 114 60" fill="none" stroke="rgb(var(--st-glow))" strokeWidth="1.5" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - p} />
            <line x1="0" y1="60" x2="120" y2="60" stroke="currentColor" strokeOpacity=".35" />
            <circle cx={60 + 54 * Math.cos(ang)} cy={60 - 54 * Math.sin(ang)} r="5" fill="rgb(var(--st-glow))" />
          </svg>
          <p className="serif text-4xl md:text-5xl tabular-nums mt-1" aria-live="off">{clock}<span className="text-base md:text-lg ml-1 text-white/70">am</span></p>
          <p className="text-[11px] tracking-[.25em] uppercase text-white/60 mt-1">{L.short}, {L.town || 'Entebbe'}</p>
        </div>

        <div className="absolute left-5 md:left-[max(20px,calc((100vw-80rem)/2+20px))] bottom-44 md:bottom-20 max-w-[78vw] md:max-w-2xl text-white">
          <h2 className="sr-only">A morning at {L.name}</h2>
          {W.lines.map(([from, to, text], k) => (
            <p key={k} className={`serif font-light leading-[1.02] ${k === 0 ? '' : 'absolute bottom-0 left-0'} text-[min(11vw,9svh)] md:text-7xl`} style={reduced ? { opacity: 0 } : line(from, to)}>{text}</p>
          ))}
        </div>

        <div className="absolute inset-x-0 bottom-0 px-5 pb-40 md:pb-12 flex justify-center pointer-events-none" style={reduced ? {} : { opacity: end, transform: `translate3d(0, ${(1 - end) * 30}px, 0)` }}>
          <div className="pointer-events-auto max-w-3xl w-full rounded-[28px] bg-st-paper text-st-ink p-6 md:p-8 shadow-2xl grid md:grid-cols-[1fr_auto] gap-5 items-center">
            <div>
              <p className="serif text-3xl md:text-5xl font-light leading-tight">This could be <span className="italic text-st-lake">your morning.</span></p>
              <p className="text-st-ink/65 mt-2 text-[15px]">Rooms from <strong className="text-st-ink">{ugx(cheapest)}</strong> a night, breakfast included. Hold yours with a 30% Mobile Money deposit.</p>
            </div>
            <button onClick={onBook} className="st-btn px-7 py-4 rounded-full bg-st-accent text-white font-semibold flex items-center justify-center gap-2 whitespace-nowrap">Reserve this view <ArrowRight className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
    </section>
  )
}, (a, b) => a.L === b.L)

function Rooms({ L, onBook }) {
  const from = Math.min(...L.rooms.map(r => r.ugx))
  return (
    <section id="rooms" className="bg-st-sand/60 py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p data-reveal className="text-xs tracking-[.3em] uppercase text-st-accent font-semibold mb-5">Rooms & suites</p>
            <h2 data-reveal className="serif text-5xl md:text-7xl font-light leading-[.95]">Choose your <span className="italic text-st-lake">room</span></h2>
          </div>
          <p data-reveal className="text-st-ink/70 max-w-sm">From <strong className="text-st-ink">{ugx(from)}</strong> a night, {L.amenities.some(a => /breakfast/i.test(a)) ? 'breakfast and taxes included' : 'taxes included'}. Book here and pay a deposit by Mobile Money.</p>
        </div>
        <div className="space-y-8">
          {L.rooms.map((r, k) => <RoomCard key={r.type} r={r} k={k} onBook={onBook} to={`/stay/${L.slug}/rooms/${roomSlug(r)}`} />)}
        </div>
      </div>
    </section>
  )
}

function RoomCard({ r, k, onBook, to }) {
  const [p, setP] = useState(0)
  return (
    <article className="st-stack" style={{ '--i': k }}>
      <div data-reveal className="bg-st-paper rounded-[32px] overflow-hidden shadow-[0_30px_60px_-30px_rgb(0_0_0/.35)] grid md:grid-cols-[1.25fr_1fr] min-h-[440px]">
        <div className="relative overflow-hidden group h-64 md:h-auto">
          {r.photos.map((src, j) => <img key={src} src={src} alt={r.type} className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1200ms] ${j === p ? 'opacity-100 scale-100' : 'opacity-0 scale-110'} group-hover:scale-105`} />)}
          {r.photos.length > 1 && (
            <div className="absolute bottom-5 left-5 flex gap-2">
              <button onClick={() => setP((p + r.photos.length - 1) % r.photos.length)} className="w-10 h-10 rounded-full bg-white/85 grid place-items-center hover:bg-white" aria-label="Previous photo"><ChevronLeft className="w-4 h-4" /></button>
              <button onClick={() => setP((p + 1) % r.photos.length)} className="w-10 h-10 rounded-full bg-white/85 grid place-items-center hover:bg-white" aria-label="Next photo"><ChevronRight className="w-4 h-4" /></button>
            </div>
          )}
        </div>
        <div className="p-7 md:p-10 flex flex-col">
          <h3 className="serif text-4xl md:text-5xl font-light">{r.type}</h3>
          <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4 text-sm text-st-ink/65">
            <span className="flex items-center gap-1.5"><BedDouble className="w-4 h-4" />{r.beds}</span>
            {r.size && <span className="flex items-center gap-1.5"><Maximize2 className="w-4 h-4" />{r.size}</span>}
            <span className="flex items-center gap-1.5"><Users className="w-4 h-4" />Up to {r.capacity}</span>
          </div>
          <p className="mt-5 text-st-ink/75 leading-relaxed">{r.blurb}</p>
          <div className="flex flex-wrap gap-2 mt-5">{r.perks.map(x => <span key={x} className="px-3 py-1.5 rounded-full bg-st-sand text-xs font-medium">{x}</span>)}</div>
          <div className="mt-auto pt-8 flex items-end justify-between gap-4">
            <div><p className="text-xs text-st-ink/55">per night from</p><p className="serif text-3xl text-st-lake">{ugx(r.ugx)}</p></div>
            <div className="flex gap-2"><Link to={to} className="px-5 py-3.5 rounded-full border border-st-ink/20 font-semibold hover:bg-st-ink hover:text-st-paper transition">Details</Link><button onClick={() => onBook(r.type)} className="st-btn px-6 py-3.5 rounded-full bg-st-accent text-white font-semibold flex items-center gap-2">Reserve <ArrowRight className="w-4 h-4" /></button></div>
          </div>
        </div>
      </div>
    </article>
  )
}

function Direct({ L }) {
  const items = [
    [BadgePercent, 'Best price, always', 'No booking-site commission, so the price here is the lowest you will find.'],
    [Smartphone, 'Pay with Mobile Money', 'A 30% deposit by MTN MoMo or Airtel Money holds your room. Pay the rest on arrival.'],
    [ShieldCheck, 'Instant confirmation', 'Your room is reserved the moment you pay, with a booking reference on screen.'],
    [Plane, `We know ${L.town || 'Entebbe'}`, 'Airport pick-ups, early breakfasts and late arrivals are part of the job.'],
  ]
  return (
    <section className="bg-st-lake text-st-paper py-24 md:py-32 relative overflow-hidden">
      <div className="absolute -right-40 -top-40 w-[520px] h-[520px] rounded-full bg-st-accent/20 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-5">
        <h2 data-reveal className="serif text-5xl md:text-7xl font-light max-w-3xl leading-[.95]">Why book <span className="italic text-st-glow">direct</span> with {L.short}?</h2>
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-[28px] overflow-hidden">
          {items.map(([Icon, t, d], k) => (
            <div key={t} data-reveal style={{ '--d': `${k * 110}ms` }} className="bg-st-lake p-8 group hover:bg-st-ink transition-colors duration-500">
              <Icon className="w-8 h-8 text-st-glow transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-6" />
              <h3 className="serif text-2xl mt-8">{t}</h3>
              <p className="text-st-paper/65 mt-3 leading-relaxed text-[15px]">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Pinned section: scrolling down moves the day-trip cards sideways, with a giant word drifting behind.
function Experiences({ L, y, onBook }) {
  const outer = useRef(null)
  const track = useRef(null)
  const [dims, setDims] = useState({ dist: 0, vh: 800 })
  useEffect(() => {
    const measure = () => {
      const last = track.current?.lastElementChild
      const end = last ? last.offsetLeft + last.offsetWidth : 0
      setDims({ dist: Math.max(0, end - window.innerWidth), vh: window.innerHeight })
    }
    measure()
    const ro = new ResizeObserver(measure); if (track.current) ro.observe(track.current)
    window.addEventListener('resize', measure)
    return () => { ro.disconnect(); window.removeEventListener('resize', measure) }
  }, [L])
  const top = outer.current ? outer.current.getBoundingClientRect().top : 0
  const p = dims.dist ? Math.min(1, Math.max(0, -top / dims.dist)) : 0
  void y // re-render on scroll
  return (
    <section id="experiences" ref={outer} className="relative bg-st-ink text-st-paper" style={{ height: dims.dist + dims.vh }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden flex flex-col justify-center">
        <p aria-hidden="true" className="serif italic font-light whitespace-nowrap absolute top-1/2 -translate-y-1/2 left-0 text-[38vh] leading-none text-st-paper/[.05] pointer-events-none select-none"
          style={{ transform: `translate(${-p * 45}%, -50%)` }}>{L.town || 'Entebbe'} · {L.marquee || 'Lake Victoria'} · {L.town || 'Entebbe'}</p>
        <div ref={track} className="relative flex items-center gap-5 md:gap-8 pl-5 md:pl-[max(20px,calc((100vw-80rem)/2+20px))] will-change-transform" style={{ transform: `translate3d(${-p * dims.dist}px,0,0)` }}>
          <div className="shrink-0 w-[78vw] sm:w-[400px] md:w-[440px] pr-4">
            <p className="text-xs tracking-[.3em] uppercase text-st-glow font-semibold mb-5">Around {L.town || 'Entebbe'}</p>
            <h2 className="serif text-5xl md:text-7xl font-light leading-[.95]">Days worth <span className="italic text-st-glow">remembering</span></h2>
            <p className="text-st-paper/65 mt-6 leading-relaxed max-w-sm">Ask at the front desk and we will plan any of these with you. Ask us to arrange transport.</p>
          </div>
          {L.experiences.map((e, k) => {
            const n = L.experiences.length
            const local = p * (n + 1) - k // rough position of this card in the sweep
            return (
              <article key={e.title} className={`shrink-0 group w-[78vw] sm:w-[380px] md:w-[460px] ${k % 2 ? 'md:mt-24' : 'md:-mt-24'}`}>
                <div className="relative h-[56svh] md:h-[62vh] max-h-[560px] rounded-[28px] overflow-hidden">
                  <img src={e.img} alt={e.title} className="absolute inset-0 w-[120%] max-w-none h-full object-cover will-change-transform" style={{ transform: `translateX(${Math.max(-1, Math.min(1, local - 1)) * -8}%)` }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                  <span className="absolute top-5 left-5 px-3 py-1.5 rounded-full bg-white/90 text-st-ink text-xs font-semibold flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{e.time}</span>
                  <div className="absolute bottom-0 p-6 md:p-7 text-white">
                    <h3 className="serif text-3xl leading-tight">{e.title}</h3>
                    <p className="text-white/80 mt-3 text-[15px] leading-relaxed">{e.text}</p>
                  </div>
                </div>
              </article>
            )
          })}
          <div className="shrink-0 w-[78vw] sm:w-[380px] md:w-[420px] text-center">
            <p className="serif text-4xl md:text-5xl font-light leading-tight">Stay with us, <span className="italic text-st-glow">see it all.</span></p>
            <button onClick={onBook} className="st-btn st-btn-light mt-8 px-8 py-4 rounded-full bg-st-accent text-white font-semibold inline-flex items-center gap-2">Check availability <ArrowRight className="w-4 h-4" /></button>
          </div>
          <div aria-hidden="true" className="shrink-0 w-[6vw]" />
        </div>
        <div className="absolute bottom-8 left-5 right-5 md:left-[max(20px,calc((100vw-80rem)/2+20px))] md:right-[max(20px,calc((100vw-80rem)/2+20px))] flex items-center gap-4 text-xs text-st-paper/60">
          <span className="flex-1 h-px bg-st-paper/15 relative"><span className="absolute inset-y-0 left-0 bg-st-glow" style={{ width: `${p * 100}%` }} /></span>
        </div>
      </div>
    </section>
  )
}

function Gallery({ L }) {
  const [open, setOpen] = useState(-1)
  const n = L.gallery.length
  useEffect(() => {
    if (open < 0) return
    const k = (e) => { if (e.key === 'Escape') setOpen(-1); if (e.key === 'ArrowRight') setOpen(i => (i + 1) % n); if (e.key === 'ArrowLeft') setOpen(i => (i + n - 1) % n) }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [open, n])
  return (
    <section id="gallery" className="bg-st-sand/60 py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center mb-14">
          <p data-reveal className="text-xs tracking-[.3em] uppercase text-st-accent font-semibold mb-5">Gallery</p>
          <h2 data-reveal className="serif text-5xl md:text-7xl font-light leading-[.95]">A look <span className="italic text-st-lake">inside</span></h2>
          {L.placeholderPhotos && <p data-reveal className="text-xs text-st-ink/50 mt-4">Placeholder photos for this sample. Your own photos go here.</p>}
        </div>
        <div className="columns-2 md:columns-3 gap-4 [&>*]:mb-4">
          {L.gallery.map(([src, alt], k) => (
            <button key={src + k} onClick={() => setOpen(k)} className="st-mask block w-full rounded-[20px] overflow-hidden relative group" style={{ '--d': `${(k % 3) * 120}ms` }}>
              <img src={src} alt={alt} className={`w-full object-cover ${k % 3 === 1 ? 'aspect-[3/4]' : 'aspect-[4/3]'}`} />
              <span className="absolute inset-0 bg-st-ink/0 group-hover:bg-st-ink/35 transition-colors duration-500" />
              <span className="absolute left-4 bottom-4 text-white text-sm font-medium translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">{alt}</span>
            </button>
          ))}
        </div>
      </div>
      {open >= 0 && (
        <div className="fixed inset-0 z-[70] bg-black/90 grid place-items-center p-4" onClick={() => setOpen(-1)}>
          <img src={L.gallery[open][0]} alt={L.gallery[open][1]} className="max-h-[82vh] max-w-full rounded-2xl st-step" key={open} onClick={e => e.stopPropagation()} />
          <p className="absolute bottom-6 text-white/80 text-sm">{L.gallery[open][1]} · {open + 1}/{n}</p>
          <button className="absolute top-5 right-5 w-12 h-12 rounded-full bg-white/10 text-white grid place-items-center" aria-label="Close"><X /></button>
          <button onClick={e => { e.stopPropagation(); setOpen((open + n - 1) % n) }} className="absolute left-4 w-12 h-12 rounded-full bg-white/10 text-white grid place-items-center" aria-label="Previous"><ChevronLeft /></button>
          <button onClick={e => { e.stopPropagation(); setOpen((open + 1) % n) }} className="absolute right-4 w-12 h-12 rounded-full bg-white/10 text-white grid place-items-center" aria-label="Next"><ChevronRight /></button>
        </div>
      )}
    </section>
  )
}

function Quotes({ L }) {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI(n => (n + 1) % L.quotes.length), 6000); return () => clearInterval(t) }, [L])
  const [q, who, what] = L.quotes[i]
  return (
    <section className="py-24 md:py-36 relative grain">
      <div className="max-w-5xl mx-auto px-5 text-center">
        <div data-reveal className="flex justify-center gap-1 text-st-accent mb-8">{[0, 1, 2, 3, 4].map(k => <Star key={k} className="w-5 h-5 fill-current" />)}</div>
        <blockquote key={i} className="st-step serif text-3xl md:text-5xl font-light leading-tight min-h-[9em] md:min-h-[5em]">“{q}”</blockquote>
        <p key={'w' + i} className="st-step mt-8 font-semibold">{who} <span className="text-st-ink/50 font-normal">· {what}</span></p>
        <div className="flex justify-center gap-2 mt-8">
          {L.quotes.map((_, k) => <button key={k} onClick={() => setI(k)} className={`h-1.5 rounded-full transition-all duration-500 ${k === i ? 'w-10 bg-st-accent' : 'w-3 bg-st-ink/20'}`} aria-label={`Review ${k + 1}`} />)}
        </div>
        {L.placeholderPhotos && <p className="text-xs text-st-ink/45 mt-6">{L.quotesReal ? 'From Google reviews' : 'Sample reviews'}</p>}
      </div>
    </section>
  )
}

function Location({ L }) {
  return (
    <section id="location" className="bg-st-lake text-st-paper py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p data-reveal className="text-xs tracking-[.3em] uppercase text-st-glow font-semibold mb-5">Location</p>
          <h2 data-reveal className="serif text-5xl md:text-6xl font-light leading-[.95]">{(L.locHead || ['Minutes from the ', 'airport', ', steps from the lake'])[0]}<span className="italic text-st-glow">{(L.locHead || ['', 'airport'])[1]}</span>{(L.locHead || ['', '', ', steps from the lake'])[2]}</h2>
          <ul className="mt-10 divide-y divide-white/15 border-y border-white/15">
            {L.nearby.map(([p, t], k) => (
              <li key={p} data-reveal style={{ '--d': `${k * 70}ms` }} className="py-4 flex justify-between gap-4 group">
                <span className="flex items-center gap-3"><MapPin className="w-4 h-4 text-st-glow transition-transform group-hover:-translate-y-0.5" />{p}</span><span className="text-st-paper/70 text-sm whitespace-nowrap">{t}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 grid sm:grid-cols-2 gap-4 text-[15px]">
            <a href={`tel:${L.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 hover:text-st-glow"><Phone className="w-4 h-4" />{L.phone}</a>
            {L.email && <a href={`mailto:${L.email}`} className="flex items-center gap-3 hover:text-st-glow"><Mail className="w-4 h-4" />{L.email}</a>}
            <p className="flex items-center gap-3 sm:col-span-2 text-st-paper/80"><MapPin className="w-4 h-4" />{L.place}</p>
          </div>
        </div>
        <div data-reveal="zoom" className="st-arch h-[460px] md:h-[600px] overflow-hidden shadow-2xl bg-st-ink/20">
          <iframe title="Map" className="w-full h-full grayscale-[.3] contrast-[1.05]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${encodeURIComponent(L.mapQuery)}&z=15&output=embed`} />
        </div>
      </div>
    </section>
  )
}

function Faq({ L }) {
  const [o, setO] = useState(0)
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-5">
        <h2 data-reveal className="serif text-5xl md:text-6xl font-light text-center mb-12">Good to <span className="italic text-st-lake">know</span></h2>
        <div className="divide-y divide-st-ink/10 border-y border-st-ink/10">
          {L.faqs.map(([q, a], k) => (
            <div key={q} data-reveal style={{ '--d': `${k * 80}ms` }}>
              <button onClick={() => setO(o === k ? -1 : k)} className="w-full py-6 flex items-center justify-between gap-6 text-left">
                <span className="serif text-xl md:text-2xl">{q}</span>
                <span className={`w-10 h-10 shrink-0 rounded-full border border-st-ink/20 grid place-items-center transition-transform duration-500 ${o === k ? 'rotate-45 bg-st-accent text-white border-st-accent' : ''}`}><Plus className="w-4 h-4" /></span>
              </button>
              <div className="grid transition-all duration-500" style={{ gridTemplateRows: o === k ? '1fr' : '0fr' }}>
                <p className="overflow-hidden text-st-ink/70 leading-relaxed pr-14">{a}<span className="block h-6" /></p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalCta({ L, onBook }) {
  return (
    <section className="px-3 md:px-5 pb-5">
      <div className="relative rounded-[36px] overflow-hidden min-h-[520px] grid place-items-center text-center">
        <img src={L.hero[0]} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-st-ink/60" />
        <div className="relative px-5 py-20">
          <h2 data-reveal className="serif text-white text-5xl md:text-8xl font-light leading-[.92]">Your room is<br /><span className="italic text-st-glow">waiting.</span></h2>
          <p data-reveal style={{ '--d': '150ms' }} className="text-white/80 mt-6 max-w-md mx-auto">See live availability, pay a deposit by Mobile Money and get your confirmation in under two minutes.</p>
          <div data-reveal style={{ '--d': '250ms' }} className="mt-10 flex flex-wrap justify-center gap-3">
            <button onClick={onBook} className="st-btn st-btn-light px-8 py-4 rounded-full bg-st-accent text-white font-semibold flex items-center gap-2">Book your stay <ArrowRight className="w-4 h-4" /></button>
            <a href={`https://wa.me/${L.whatsapp}`} target="_blank" rel="noreferrer" className="px-8 py-4 rounded-full border border-white/40 text-white font-semibold flex items-center gap-2 hover:bg-white/10 transition"><WhatsIcon className="w-5 h-5" />WhatsApp us</a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer({ L }) {
  return (
    <footer className="pt-16 pb-28 md:pb-10">
      <div className="max-w-7xl mx-auto px-5">
        <p className="serif text-[18vw] md:text-[11vw] leading-none font-light text-st-ink/90 tracking-tight">{L.short}<span className="text-st-accent">.</span></p>
        <div className="mt-10 grid md:grid-cols-3 gap-8 text-sm text-st-ink/70">
          <div><p className="font-semibold text-st-ink mb-2">{L.name}</p><p>{L.place}</p><Link to={`/stay/${L.slug}/contact`} className="st-link w-fit mt-2 inline-flex items-center gap-1.5 text-st-ink font-semibold">Contact us <ArrowUpRight className="w-3.5 h-3.5" /></Link></div>
          <div className="flex flex-col gap-1.5"><a className="st-link w-fit" href={`tel:${L.phone.replace(/\s/g, '')}`}>{L.phone}</a>{L.email && <a className="st-link w-fit" href={`mailto:${L.email}`}>{L.email}</a>}<span className="flex items-center gap-4 mt-2"><Wifi className="w-4 h-4" /><Coffee className="w-4 h-4" /><Plane className="w-4 h-4" /></span></div>
          <div><p>Check-in from {L.checkIn} · Check-out by {L.checkOut}</p>{!CONNECTED && <Link to={`/dashboard?lodge=${L.slug}`} className="st-link w-fit mt-2 inline-flex items-center gap-1.5 text-st-ink font-semibold">Staff: open the booking system <ArrowUpRight className="w-3.5 h-3.5" /></Link>}</div>
        </div>
        <p className="mt-12 pt-6 border-t border-st-ink/10 text-xs text-st-ink/50 leading-relaxed">
          This is a sample website prepared by Lodgely to show what a direct-booking site could look like. It is not an official website of {L.name}. Payments are simulated and no money is charged.{L.placeholderPhotos ? ' Photos are placeholders.' : ''}
        </p>
      </div>
    </footer>
  )
}

export function WhatsIcon({ className }) {
  return <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4c-1-1.6-1.5-3.4-1.5-5.2C2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9 1.8 1.8 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8zm8.4-18.2C18.2 1.3 15.2 0 12 0 5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.6-8.4z" /></svg>
}
