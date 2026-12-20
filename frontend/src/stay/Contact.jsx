import { CONNECTED } from './lodgely'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Phone, Mail, MapPin, Clock, Navigation, Check, Loader2, LayoutDashboard } from 'lucide-react'
import api from '../lib/api'
import { WhatsIcon } from './StayApp'

// Contact page for a pitch site (/stay/<slug>/contact). Enquiries go to the same in-browser
// lodge system as bookings, so they appear on the dashboard as "Website enquiry".
const TOPICS = ['Room booking', 'Airport pick-up', 'Event or group stay', 'Restaurant or meals', 'Something else']

export default function Contact({ L, onBook }) {
  const tel = L.phone.replace(/\s/g, '')
  const wa = (text) => `https://wa.me/${L.whatsapp}?text=${encodeURIComponent(text)}`
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(L.mapQuery)}`
  const cards = [
    { icon: <Phone className="w-5 h-5" />, label: 'Call us', value: L.phone, href: `tel:${tel}` },
    { icon: <WhatsIcon className="w-5 h-5" />, label: 'WhatsApp', value: 'Chat with the front desk', href: wa(`Hello ${L.name}, I have a question.`), ext: true },
    L.email && { icon: <Mail className="w-5 h-5" />, label: 'Email', value: L.email, href: `mailto:${L.email}` },
    { icon: <Navigation className="w-5 h-5" />, label: 'Directions', value: 'Open in Google Maps', href: directions, ext: true },
  ].filter(Boolean)

  return (
    <main className="pt-36 md:pt-44">
      <section className="max-w-7xl mx-auto px-5">
        <p data-reveal className="text-xs tracking-[.3em] uppercase text-st-accent font-semibold mb-5">Contact us</p>
        <h1 data-reveal className="serif text-5xl md:text-8xl font-light leading-[.92] max-w-5xl">We would love to <span className="italic text-st-lake">hear from you.</span></h1>
        <p data-reveal style={{ '--d': '120ms' }} className="mt-6 text-lg text-st-ink/70 max-w-2xl">Ask about rooms, airport pick-up, meals or a group stay. Call, send a WhatsApp, or leave a message below and the front desk will get back to you.</p>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((c, k) => (
            <a key={c.label} href={c.href} {...(c.ext ? { target: '_blank', rel: 'noreferrer' } : {})} data-reveal style={{ '--d': `${k * 80}ms` }}
              className="group rounded-[24px] bg-st-sand/70 hover:bg-st-sand p-6 flex flex-col gap-6 transition">
              <span className="w-12 h-12 rounded-full bg-st-lake text-st-paper grid place-items-center">{c.icon}</span>
              <span>
                <span className="block text-xs tracking-[.2em] uppercase text-st-ink/55 font-semibold">{c.label}</span>
                <span className="mt-1 flex items-center gap-2 font-semibold break-all">{c.value}<ArrowUpRight className="w-4 h-4 shrink-0 opacity-50 transition group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 py-20 md:py-28 grid lg:grid-cols-[1.1fr_.9fr] gap-10 lg:gap-14 items-start">
        <EnquiryForm L={L} wa={wa} />
        <div className="flex flex-col gap-6">
          <div data-reveal="zoom" className="st-arch h-[380px] md:h-[460px] overflow-hidden shadow-2xl bg-st-ink/10">
            <iframe title="Map" className="w-full h-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${encodeURIComponent(L.mapQuery)}&z=15&output=embed`} />
          </div>
          <div data-reveal className="rounded-[24px] border border-st-ink/10 p-6 space-y-4 text-[15px]">
            <p className="flex gap-3"><MapPin className="w-5 h-5 text-st-accent shrink-0" /><span><span className="font-semibold block">{L.name}</span>{L.place}</span></p>
            <p className="flex gap-3"><Clock className="w-5 h-5 text-st-accent shrink-0" /><span>Check-in from {L.checkIn} · Check-out by {L.checkOut}</span></p>
            <a href={directions} target="_blank" rel="noreferrer" className="st-btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-st-ink text-st-paper font-semibold">Get directions <Navigation className="w-4 h-4" /></a>
          </div>
          <ul data-reveal className="divide-y divide-st-ink/10 border-y border-st-ink/10 text-[15px]">
            {L.nearby.slice(0, 4).map(([p, t]) => <li key={p} className="py-3 flex justify-between gap-4"><span>{p}</span><span className="text-st-ink/55 text-sm whitespace-nowrap">{t}</span></li>)}
          </ul>
        </div>
      </section>

      <section className="px-3 md:px-5 pb-5">
        <div className="rounded-[36px] bg-st-lake text-st-paper px-6 py-16 md:py-20 text-center">
          <h2 data-reveal className="serif text-4xl md:text-6xl font-light">Ready to <span className="italic text-st-glow">book?</span></h2>
          <p data-reveal className="mt-4 text-st-paper/75 max-w-md mx-auto">See live availability and pay a 30% deposit by Mobile Money or card.</p>
          <div data-reveal className="mt-8 flex flex-wrap justify-center gap-3">
            <button onClick={onBook} className="st-btn st-btn-light px-8 py-4 rounded-full bg-st-accent text-white font-semibold flex items-center gap-2">Check availability <ArrowRight className="w-4 h-4" /></button>
            <Link to={`/stay/${L.slug}#rooms`} className="px-8 py-4 rounded-full border border-white/40 font-semibold hover:bg-white/10 transition">See the rooms</Link>
          </div>
        </div>
      </section>
    </main>
  )
}

function EnquiryForm({ L, wa }) {
  const empty = { name: '', phone: '', email: '', topic: TOPICS[0], date: '', guests: 2, message: '' }
  const [d, setD] = useState(empty)
  const [state, setState] = useState('idle') // idle | sending | sent
  const [err, setErr] = useState('')
  const set = (k) => (e) => setD({ ...d, [k]: e.target.value })
  const summary = () => [`${d.topic}`, d.date && `Arriving ${d.date}`, d.guests && `${d.guests} guest${d.guests > 1 ? 's' : ''}`].filter(Boolean).join(' · ')

  const submit = async (e) => {
    e.preventDefault()
    if (!d.name.trim() || !(d.phone.trim() || d.email.trim()) || !d.message.trim()) return setErr('Please add your name, a phone number or email, and a message.')
    setErr(''); setState('sending')
    try {
      await api.post('/public/enquiries', { name: d.name.trim(), phone: d.phone.trim(), email: d.email.trim(), message: `${summary()}. ${d.message.trim()}` })
      setState('sent')
    } catch (x) { setState('idle'); setErr(x?.response?.data?.error || 'Something went wrong. Please try WhatsApp instead.') }
  }

  const lab = 'block text-xs tracking-[.15em] uppercase text-st-ink/55 font-semibold mb-2'
  const inp = 'w-full rounded-2xl border border-st-ink/15 bg-white/70 px-4 py-3.5 outline-none focus:border-st-accent focus:ring-2 focus:ring-st-accent/20 transition'

  if (state === 'sent') return (
    <div data-reveal className="is-in rounded-[32px] bg-st-sand/70 p-8 md:p-12">
      <span className="w-14 h-14 rounded-full bg-st-lake text-st-paper grid place-items-center"><Check className="w-7 h-7" /></span>
      <h2 className="serif text-4xl md:text-5xl font-light mt-6">Thank you, {d.name.split(' ')[0]}.</h2>
      <p className="mt-4 text-st-ink/70 leading-relaxed">Your message is with the front desk at {L.name}. We usually reply within a few hours. For something urgent, send it on WhatsApp too.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={wa(`Hello ${L.name}, this is ${d.name}. ${summary()}. ${d.message}`)} target="_blank" rel="noreferrer" className="px-6 py-3 rounded-full bg-[#25d366] text-white font-semibold flex items-center gap-2"><WhatsIcon className="w-5 h-5" />Also send on WhatsApp</a>
        <button onClick={() => { setD(empty); setState('idle') }} className="px-6 py-3 rounded-full border border-st-ink/20 font-semibold">Send another</button>
      </div>
      {!CONNECTED && <Link to={`/dashboard?lodge=${L.slug}`} className="mt-8 inline-flex items-center gap-1.5 text-sm text-st-ink/60 hover:text-st-ink"><LayoutDashboard className="w-4 h-4" />Demo: see this enquiry in the booking system</Link>}
    </div>
  )

  return (
    <form onSubmit={submit} data-reveal className="rounded-[32px] bg-st-sand/70 p-6 md:p-10 grid sm:grid-cols-2 gap-5">
      <div className="sm:col-span-2">
        <h2 className="serif text-4xl md:text-5xl font-light">Send us a <span className="italic text-st-lake">message</span></h2>
        <p className="mt-2 text-st-ink/60 text-sm">We reply by phone, WhatsApp or email, whichever you prefer.</p>
      </div>
      <label className="sm:col-span-2"><span className={lab}>Your name</span><input className={inp} value={d.name} onChange={set('name')} placeholder="Full name" autoComplete="name" /></label>
      <label><span className={lab}>Phone / WhatsApp</span><input className={inp} value={d.phone} onChange={set('phone')} placeholder="07xx xxx xxx" inputMode="tel" autoComplete="tel" /></label>
      <label><span className={lab}>Email</span><input type="email" className={inp} value={d.email} onChange={set('email')} placeholder="you@example.com" autoComplete="email" /></label>
      <label className="sm:col-span-2"><span className={lab}>What is it about?</span>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map(t => <button type="button" key={t} onClick={() => setD({ ...d, topic: t })} className={`px-4 py-2 rounded-full text-sm font-medium border transition ${d.topic === t ? 'bg-st-ink text-st-paper border-st-ink' : 'border-st-ink/15 hover:border-st-ink/40'}`}>{t}</button>)}
        </div>
      </label>
      <label><span className={lab}>Arrival date (optional)</span><input type="date" className={inp} value={d.date} onChange={set('date')} /></label>
      <label><span className={lab}>Guests</span><input type="number" min="1" max="30" className={inp} value={d.guests} onChange={set('guests')} /></label>
      <label className="sm:col-span-2"><span className={lab}>Message</span><textarea rows="5" className={inp} value={d.message} onChange={set('message')} placeholder="Tell us what you need: dates, flight time, special requests…" /></label>
      {err && <p className="sm:col-span-2 text-sm text-red-700">{err}</p>}
      <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
        <button disabled={state === 'sending'} className="st-btn px-8 py-4 rounded-full bg-st-accent text-white font-semibold flex items-center gap-2 disabled:opacity-70">
          {state === 'sending' ? <Loader2 className="w-4 h-4 animate-spin" /> : null}Send message <ArrowRight className="w-4 h-4" />
        </button>
        <span className="text-xs text-st-ink/50">Demo form: messages go to the sample booking system only.</span>
      </div>
    </form>
  )
}
