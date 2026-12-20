import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { X, ArrowRight, ArrowLeft, Check, Lock, Smartphone, CreditCard, ShieldCheck, Minus, Plus, BedDouble, Users, LayoutDashboard, CalendarDays, Loader2 } from 'lucide-react'
import api from '../lib/api'
import { ugx, toInputDate, addDays, nightsBetween, fmtDate, stamp, UGX_RATE } from './util'
import { CONNECTED, slugify, lodgelyAvailability, lodgelyBook } from './lodgely'

const METHODS = [
  { id: 'MTN Mobile Money', label: 'MTN MoMo', icon: Smartphone, bg: '#ffcb05', ink: '#111', mobile: true, ussd: 'MTN MoMo' },
  { id: 'Airtel Money', label: 'Airtel Money', icon: Smartphone, bg: '#e4002b', ink: '#fff', mobile: true, ussd: 'Airtel Money' },
  { id: 'Visa Card', label: 'Visa / Mastercard', icon: CreditCard, bg: '#1a1f71', ink: '#fff', mobile: false },
]
const STEPS = ['Stay', 'Details', CONNECTED ? 'Confirm' : 'Payment']
const inp = 'w-full px-4 py-3.5 rounded-2xl border border-st-ink/15 bg-white outline-none focus:border-st-lake focus:ring-4 focus:ring-st-lake/10 transition text-[15px]'
const lab = 'block text-[11px] font-semibold uppercase tracking-widest text-st-ink/55 mb-1.5'

// Slide-in booking flow: choose dates and room, enter details, pay a deposit or in full (simulated),
// then a confirmation. The booking is written to the lodge system, where it appears on the dashboard.
export default function BookingDrawer({ L, open, preset, stay, setStay, onClose }) {
  const [step, setStep] = useState(0) // 0 stay, 1 details, 2 pay, 3 paying, 4 done
  const [avail, setAvail] = useState(null)
  const [type, setType] = useState('')
  const [d, setD] = useState({ name: '', email: '', phone: '', requests: '' })
  const [pct, setPct] = useState(30)
  const [method, setMethod] = useState(METHODS[0])
  const [payPhone, setPayPhone] = useState('')
  const [card, setCard] = useState({ number: '', exp: '', cvc: '' })
  const [err, setErr] = useState('')
  const [phase, setPhase] = useState(0)
  const [pin, setPin] = useState(0)
  const [result, setResult] = useState(null)

  useEffect(() => {
    if (!open) return
    setStep(0); setErr(''); setResult(null)
    if (preset?.roomType) setType(preset.roomType)
  }, [open, preset])

  const nights = nightsBetween(stay.from, stay.to)
  useEffect(() => {
    if (!open || nights < 1) return
    setAvail(null)
    if (CONNECTED) {
      lodgelyAvailability(stay.from, stay.to)
        .then(c => { const m = {}; L.rooms.forEach(r => { m[r.type] = c[slugify(r.type)] || 0 }); setAvail(m) })
        .catch(() => setAvail({}))
      return
    }
    api.get('/rooms/available', { params: { from: stamp(stay.from, 14), to: stamp(stay.to, 10) } })
      .then(r => { const c = {}; r.data.forEach(x => { c[x.type] = (c[x.type] || 0) + 1 }); setAvail(c) })
      .catch(() => setAvail({}))
  }, [open, stay.from, stay.to, nights])

  const room = L.rooms.find(r => r.type === type)
  const total = room ? room.ugx * nights : 0
  const due = Math.round(total * pct / 100)
  const fits = (r) => r.capacity >= stay.guests
  const left = (r) => (avail ? avail[r.type] || 0 : null)

  function next() {
    setErr('')
    if (step === 0) {
      if (nights < 1) return setErr('Choose a check-out date after your check-in date.')
      if (!room) return setErr('Choose a room to continue.')
      if (!fits(room)) return setErr(`The ${room.type} sleeps up to ${room.capacity}. Choose a larger room or fewer guests.`)
      if (avail && !left(room)) return setErr(`The ${room.type} is fully booked for those dates.`)
    }
    if (step === 1) {
      if (!d.name.trim() || !d.email.trim() || !d.phone.trim()) return setErr('Please add your name, email and phone number.')
      if (!payPhone) setPayPhone(d.phone)
    }
    setStep(step + 1)
  }

  function sample() {
    setD({ name: 'Grace Namukasa', email: 'grace.namukasa@example.com', phone: '0772 123 456', requests: 'Airport pick-up, landing 9:40 pm' })
    setPayPhone('0772 123 456'); setCard({ number: '4242 4242 4242 4242', exp: '12/28', cvc: '123' })
  }

  // Connected to a real Lodgely property: the request becomes a pending booking there, paid at the property.
  async function reserve() {
    setErr(''); setStep(3); setPhase(0)
    try {
      const j = await lodgelyBook({ slug: slugify(type), from: stay.from, to: stay.to, guests: stay.guests, name: d.name.trim(), phone: d.phone.trim(), email: d.email.trim(), requests: d.requests })
      setResult({ reference: j.booking_ref, room: { type: room.type, number: '' }, paid: 0, lodgely: true }); setStep(4)
    } catch (e) {
      setStep(2)
      setErr(e.status === 409 ? 'Sorry, that room was just taken for those dates. Please choose other dates or a different room.' : e.status === 429 ? 'Too many requests. Please try again in a little while.' : 'We could not send your request. Please check your details and try again.')
    }
  }

  async function pay() {
    setErr('')
    if (method.mobile && !payPhone.trim()) return setErr(`Enter the ${method.label} number to charge.`)
    if (!method.mobile && (card.number.replace(/\s/g, '').length < 12 || !card.exp || !card.cvc)) return setErr('Enter your card details.')
    setStep(3); setPhase(0); setPin(0)
    const wait = (ms) => new Promise(r => setTimeout(r, ms))
    try {
      await wait(1300); setPhase(1)
      if (method.mobile) for (let k = 1; k <= 4; k++) { await wait(380); setPin(k) }
      else await wait(1400)
      await wait(700); setPhase(2)
      const res = await api.post('/public/bookings', {
        guestName: d.name.trim(), guestEmail: d.email.trim(), guestPhone: d.phone.trim(), guests: stay.guests,
        checkinDate: stamp(stay.from, 14), checkoutDate: stamp(stay.to, 10), roomType: type,
        paymentMethod: method.id, depositPct: pct, requests: d.requests,
      })
      await wait(900)
      setResult(res.data); setStep(4)
    } catch (e) {
      setStep(2); setErr(e.response?.data?.error || 'Payment could not be completed. Please try again.')
    }
  }

  return (
    <>
      <div className={`st-scrim fixed inset-0 z-[80] bg-st-ink/60 backdrop-blur-sm ${open ? 'open' : ''}`} onClick={step === 3 ? undefined : onClose} />
      <aside className={`st-drawer fixed right-0 top-0 bottom-0 z-[90] w-full sm:w-[520px] bg-st-paper shadow-2xl flex flex-col ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="px-6 pt-6 pb-4 flex items-center justify-between border-b border-st-ink/10">
          <div>
            <p className="text-[11px] uppercase tracking-[.25em] text-st-accent font-semibold">{L.name}</p>
            <p className="serif text-2xl mt-0.5">{step === 4 ? (CONNECTED ? 'Request received' : 'You’re booked') : step === 3 ? (CONNECTED ? 'Sending request' : 'Processing payment') : 'Book your stay'}</p>
          </div>
          {step !== 3 && <button onClick={onClose} className="w-11 h-11 rounded-full border border-st-ink/15 grid place-items-center hover:bg-st-ink hover:text-st-paper transition" aria-label="Close"><X className="w-5 h-5" /></button>}
        </div>

        {step < 3 && (
          <div className="px-6 pt-4 flex gap-2">
            {STEPS.map((s, k) => (
              <div key={s} className="flex-1">
                <div className="h-1 rounded-full bg-st-ink/10 overflow-hidden"><div className="h-full bg-st-accent transition-all duration-700" style={{ width: k <= step ? '100%' : '0%' }} /></div>
                <p className={`text-[11px] mt-1.5 font-semibold uppercase tracking-wider ${k <= step ? 'text-st-ink' : 'text-st-ink/35'}`}>{k + 1}. {s}</p>
              </div>
            ))}
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 0 && (
            <div key="s0" className="st-step space-y-6">
              <div className="grid grid-cols-2 gap-3">
                <label><span className={lab}>Check in</span><input type="date" className={inp} value={stay.from} min={toInputDate(new Date())} onChange={e => setStay(s => ({ ...s, from: e.target.value, to: e.target.value >= s.to ? toInputDate(addDays(e.target.value, 1)) : s.to }))} /></label>
                <label><span className={lab}>Check out</span><input type="date" className={inp} value={stay.to} min={toInputDate(addDays(stay.from, 1))} onChange={e => setStay(s => ({ ...s, to: e.target.value }))} /></label>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-st-ink/15 bg-white px-4 py-3">
                <span className="flex items-center gap-2 text-[15px]"><Users className="w-4 h-4 text-st-lake" />{stay.guests} guest{stay.guests > 1 ? 's' : ''} · {nights} night{nights !== 1 ? 's' : ''}</span>
                <span className="flex gap-2">
                  <button onClick={() => setStay(s => ({ ...s, guests: Math.max(1, s.guests - 1) }))} className="w-9 h-9 rounded-full border border-st-ink/15 grid place-items-center" aria-label="Fewer guests"><Minus className="w-4 h-4" /></button>
                  <button onClick={() => setStay(s => ({ ...s, guests: Math.min(6, s.guests + 1) }))} className="w-9 h-9 rounded-full border border-st-ink/15 grid place-items-center" aria-label="More guests"><Plus className="w-4 h-4" /></button>
                </span>
              </div>
              <div>
                <p className={lab}>Choose a room</p>
                <div className="space-y-3">
                  {L.rooms.map((r, k) => {
                    const n = left(r); const ok = fits(r) && n !== 0
                    return (
                      <button key={r.type} disabled={!ok} onClick={() => setType(r.type)} style={{ animationDelay: `${k * 70}ms` }}
                        className={`st-step w-full flex gap-4 p-3 rounded-2xl border-2 text-left transition ${type === r.type ? 'border-st-accent bg-white shadow-lg' : 'border-transparent bg-white/70 hover:bg-white'} ${ok ? '' : 'opacity-45 cursor-not-allowed'}`}>
                        <img src={r.photos[0]} alt="" className="w-24 h-24 rounded-xl object-cover shrink-0" />
                        <span className="flex-1 min-w-0">
                          <span className="flex items-start justify-between gap-2"><span className="serif text-xl leading-tight">{r.type}</span>{type === r.type && <span className="w-6 h-6 rounded-full bg-st-accent text-white grid place-items-center shrink-0"><Check className="w-4 h-4" /></span>}</span>
                          <span className="block text-xs text-st-ink/60 mt-1 flex items-center gap-1"><BedDouble className="w-3.5 h-3.5" />{r.beds} · up to {r.capacity}</span>
                          <span className="block mt-2 text-sm"><strong className="text-st-lake">{ugx(r.ugx)}</strong> <span className="text-st-ink/55">/ night</span></span>
                          <span className={`block text-xs mt-1 font-semibold ${n === null ? 'text-st-ink/40' : n === 0 ? 'text-red-700' : n <= 2 ? 'text-st-accent' : 'text-emerald-700'}`}>
                            {n === null ? 'Checking…' : !fits(r) ? `Sleeps up to ${r.capacity}` : n === 0 ? 'Fully booked for these dates' : n <= 2 ? `Only ${n} left for these dates` : `${n} available`}
                          </span>
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div key="s1" className="st-step space-y-4">
              <div className="flex justify-end"><button onClick={sample} className="text-xs font-semibold text-st-lake underline underline-offset-4">Fill with sample details</button></div>
              <label className="block"><span className={lab}>Full name</span><input className={inp} value={d.name} onChange={e => setD({ ...d, name: e.target.value })} placeholder="e.g. Grace Namukasa" /></label>
              <label className="block"><span className={lab}>Email</span><input type="email" className={inp} value={d.email} onChange={e => setD({ ...d, email: e.target.value })} placeholder="you@example.com" /></label>
              <label className="block"><span className={lab}>Phone / WhatsApp</span><input className={inp} value={d.phone} onChange={e => setD({ ...d, phone: e.target.value })} placeholder="07xx xxx xxx" /></label>
              <label className="block"><span className={lab}>Special requests (optional)</span><textarea rows={3} className={inp} value={d.requests} onChange={e => setD({ ...d, requests: e.target.value })} placeholder="Airport pick-up, late arrival, an extra bed…" /></label>
            </div>
          )}

          {step === 2 && CONNECTED && (
            <div key="s2c" className="st-step space-y-5">
              <div className="rounded-3xl bg-white border border-st-ink/10 p-5 space-y-2 text-sm">
                <p className="serif text-xl">{room?.type}</p>
                <p className="flex justify-between"><span className="text-st-ink/60">{fmtDate(stay.from)} to {fmtDate(stay.to)}</span><span>{nights} night{nights !== 1 ? 's' : ''}</span></p>
                <p className="flex justify-between"><span className="text-st-ink/60">{stay.guests} guest{stay.guests > 1 ? 's' : ''}</span><span>{d.name}</span></p>
                <p className="flex justify-between font-semibold pt-2 border-t border-st-ink/10"><span>Total (taxes included)</span><span>{ugx(total)}</span></p>
              </div>
              <p className="text-sm text-st-ink/70 leading-relaxed">Send your request and the apartment is held for you. You pay at the property when you arrive, so nothing is charged online. The team confirms by phone or email.</p>
            </div>
          )}

          {step === 2 && !CONNECTED && (
            <div key="s2" className="st-step space-y-6">
              <div className="grid grid-cols-2 gap-3">
                {[[30, '30% deposit', 'Rest on arrival'], [100, 'Pay in full', 'Nothing to pay later']].map(([v, a, b]) => (
                  <button key={v} onClick={() => setPct(v)} className={`p-4 rounded-2xl border-2 text-left transition ${pct === v ? 'border-st-accent bg-white shadow-lg' : 'border-st-ink/10 bg-white/60'}`}>
                    <span className="block text-sm font-semibold">{a}</span>
                    <span className="block serif text-2xl text-st-lake mt-1">{ugx(total * v / 100)}</span>
                    <span className="block text-xs text-st-ink/55 mt-1">{b}</span>
                  </button>
                ))}
              </div>
              <div>
                <p className={lab}>Pay with</p>
                <div className="grid grid-cols-3 gap-2.5">
                  {METHODS.map(m => (
                    <button key={m.id} onClick={() => setMethod(m)} className={`p-3 rounded-2xl border-2 text-left transition ${method.id === m.id ? 'border-st-accent bg-white shadow-lg' : 'border-st-ink/10 bg-white/60'}`}>
                      <span className="w-9 h-9 rounded-xl grid place-items-center" style={{ background: m.bg, color: m.ink }}><m.icon className="w-5 h-5" /></span>
                      <span className="block text-[13px] font-semibold mt-2 leading-tight">{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              {method.mobile ? (
                <label className="block st-step" key="mm"><span className={lab}>{method.label} number</span><input className={inp} value={payPhone} onChange={e => setPayPhone(e.target.value)} placeholder="07xx xxx xxx" /><span className="block text-xs text-st-ink/55 mt-2">You will get a prompt on this phone to approve {ugx(due)}.</span></label>
              ) : (
                <div className="grid grid-cols-2 gap-3 st-step" key="cd">
                  <label className="col-span-2"><span className={lab}>Card number</span><input className={inp} value={card.number} onChange={e => setCard({ ...card, number: e.target.value })} placeholder="1234 5678 9012 3456" /></label>
                  <label><span className={lab}>Expiry</span><input className={inp} value={card.exp} onChange={e => setCard({ ...card, exp: e.target.value })} placeholder="MM/YY" /></label>
                  <label><span className={lab}>CVC</span><input className={inp} value={card.cvc} onChange={e => setCard({ ...card, cvc: e.target.value })} placeholder="123" /></label>
                </div>
              )}
            </div>
          )}

          {step === 3 && CONNECTED && <div className="st-step flex flex-col items-center text-center pt-16"><Loader2 className="w-10 h-10 text-st-accent animate-spin" /><p className="serif text-2xl mt-5">Sending your request</p><p className="text-sm text-st-ink/55 mt-1">Holding your apartment…</p></div>}
          {step === 3 && !CONNECTED && <Paying L={L} method={method} phone={payPhone} due={due} phase={phase} pin={pin} />}
          {step === 4 && result && <Done L={L} result={result} d={d} stay={stay} nights={nights} total={total} pct={pct} method={method} onClose={onClose} />}

          {err && <p className="mt-5 text-sm text-red-800 bg-red-50 border border-red-100 rounded-xl px-4 py-3 st-step">{err}</p>}
        </div>

        {step < 3 && (
          <div className="border-t border-st-ink/10 px-6 py-4 bg-white/60">
            {room && nights > 0 && (
              <div className="flex items-center justify-between text-sm mb-3">
                <span className="text-st-ink/65 flex items-center gap-1.5"><CalendarDays className="w-4 h-4" />{fmtDate(stay.from)} to {fmtDate(stay.to)} · {room.type}</span>
                <span className="font-semibold">{ugx(total)}</span>
              </div>
            )}
            <div className="flex gap-3">
              {step > 0 && <button onClick={() => { setErr(''); setStep(step - 1) }} className="w-14 h-14 shrink-0 rounded-full border border-st-ink/15 grid place-items-center" aria-label="Back"><ArrowLeft className="w-5 h-5" /></button>}
              {step < 2
                ? <button onClick={next} className="st-btn flex-1 h-14 rounded-full bg-st-accent text-white font-semibold flex items-center justify-center gap-2">Continue <ArrowRight className="w-4 h-4" /></button>
                : CONNECTED
                  ? <button onClick={reserve} className="st-btn flex-1 h-14 rounded-full bg-st-accent text-white font-semibold flex items-center justify-center gap-2"><Check className="w-4 h-4" />Send booking request</button>
                  : <button onClick={pay} className="st-btn flex-1 h-14 rounded-full bg-st-accent text-white font-semibold flex items-center justify-center gap-2"><Lock className="w-4 h-4" />Pay {ugx(due)}</button>}
            </div>
            <p className="text-[11px] text-st-ink/45 mt-3 flex items-center justify-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5" />{CONNECTED ? 'Prices include taxes · Pay at the property, nothing is charged online' : 'Prices include taxes · Demo checkout, no money is charged'}</p>
          </div>
        )}
      </aside>
    </>
  )
}

function Paying({ L, method, phone, due, phase, pin }) {
  const steps = method.mobile
    ? [`Sending a payment request to ${phone}`, 'Waiting for you to approve with your PIN', 'Payment received, reserving your room']
    : ['Contacting your bank', 'Authorising the card', 'Payment received, reserving your room']
  return (
    <div className="st-step flex flex-col items-center text-center pt-2">
      {method.mobile ? (
        <div className="st-phone w-[230px] rounded-[38px] bg-st-ink p-3 shadow-2xl">
          <div className="rounded-[28px] bg-[#f4f4f4] h-[300px] p-4 flex flex-col">
            <div className="w-16 h-1.5 rounded-full bg-black/15 mx-auto" />
            <div className="mt-auto rounded-2xl bg-white shadow p-4 text-left text-[13px] text-black">
              <p className="font-bold" style={{ color: method.id.startsWith('MTN') ? '#b58900' : '#e4002b' }}>{method.ussd}</p>
              <p className="mt-1.5 leading-snug">Pay <strong>{ugx(due)}</strong> to <strong>{L.name.toUpperCase()}</strong>. Enter PIN to confirm.</p>
              <div className="flex gap-2.5 mt-3 text-black">{[1, 2, 3, 4].map(k => <span key={k} className={`st-dot ${pin >= k ? 'on' : ''}`} />)}</div>
              <div className="flex justify-end gap-4 mt-3 text-xs font-semibold"><span className="opacity-40">Cancel</span><span className={pin >= 4 ? '' : 'opacity-40'}>Send</span></div>
            </div>
          </div>
        </div>
      ) : (
        <div className="st-phone w-[280px] h-[170px] rounded-2xl p-5 text-white text-left shadow-2xl flex flex-col justify-between" style={{ background: 'linear-gradient(135deg,#1a1f71,#3b4bd8)' }}>
          <div className="w-10 h-7 rounded bg-yellow-300/80" />
          <p className="tracking-[.2em] text-lg">•••• •••• •••• 4242</p>
          <p className="text-xs opacity-80">Charging {ugx(due)}</p>
        </div>
      )}
      <ul className="mt-8 w-full space-y-3 text-left">
        {steps.map((s, k) => (
          <li key={s} className={`flex items-center gap-3 text-[15px] transition-opacity duration-500 ${k > phase ? 'opacity-30' : ''}`}>
            {k < phase ? <span className="w-6 h-6 rounded-full bg-emerald-600 text-white grid place-items-center"><Check className="w-4 h-4" /></span> : k === phase ? <Loader2 className="w-6 h-6 text-st-accent animate-spin" /> : <span className="w-6 h-6 rounded-full border border-st-ink/20" />}
            {s}
          </li>
        ))}
      </ul>
      <p className="text-xs text-st-ink/45 mt-6">Demo payment: no money is charged.</p>
    </div>
  )
}

function Done({ L, result, d, stay, nights, total, pct, method, onClose }) {
  const paid = Math.round(total * pct / 100)
  const colors = useMemo(() => Array.from({ length: 36 }, (_, k) => ({ left: Math.random() * 100, delay: Math.random() * 0.6, c: ['rgb(var(--st-accent))', 'rgb(var(--st-glow))', 'rgb(var(--st-lake))'][k % 3] })), [])
  const wa = `https://wa.me/${L.whatsapp}?text=${encodeURIComponent(`Hello ${L.name}, I just booked online. Reference ${result.reference}, ${result.room.type}, ${fmtDate(stay.from)} to ${fmtDate(stay.to)}.`)}`
  return (
    <div className="relative">
      <div className="st-confetti pointer-events-none absolute inset-x-0 -top-6 h-0 overflow-visible">{colors.map((x, k) => <i key={k} style={{ left: `${x.left}%`, background: x.c, animationDelay: `${x.delay}s` }} />)}</div>
      <div className="st-step text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-emerald-600 text-white grid place-items-center shadow-lg"><Check className="w-8 h-8" /></div>
        <p className="serif text-3xl mt-4">Thank you, {d.name.split(' ')[0]}!</p>
        <p className="text-st-ink/65 mt-1 text-sm">{result.lodgely ? 'Your request is with the team and your apartment is held. They will confirm by phone or email.' : `Your room is reserved. A confirmation is on its way to ${d.email}.`}</p>
      </div>
      <div className="st-step st-ticket mt-6 bg-white rounded-3xl shadow-xl overflow-hidden" style={{ animationDelay: '.15s' }}>
        <div className="px-6 pt-5 pb-4 bg-st-ink text-st-paper flex items-center justify-between">
          <div><p className="text-[11px] uppercase tracking-widest text-st-paper/60">Booking reference</p><p className="serif text-2xl tracking-wider">{result.reference}</p></div>
          <p className="serif text-3xl text-st-glow">{L.monogram}</p>
        </div>
        <div className="px-6 py-4 grid grid-cols-2 gap-y-3 text-sm">
          <div><p className="text-st-ink/50 text-xs">Room</p><p className="font-semibold">{result.room.type}{result.room.number ? ` · ${result.room.number}` : ''}</p></div>
          <div><p className="text-st-ink/50 text-xs">Guests</p><p className="font-semibold">{stay.guests} · {nights} night{nights > 1 ? 's' : ''}</p></div>
          <div><p className="text-st-ink/50 text-xs">Check in</p><p className="font-semibold">{fmtDate(stay.from)}, {L.checkIn}</p></div>
          <div><p className="text-st-ink/50 text-xs">Check out</p><p className="font-semibold">{fmtDate(stay.to)}, {L.checkOut}</p></div>
        </div>
        <div className="mx-6 border-t-2 border-dashed border-st-ink/15" />
        <div className="px-6 py-4 space-y-1.5 text-sm">
          <p className="flex justify-between"><span className="text-st-ink/60">Total (taxes included)</span><span>{ugx(total)}</span></p>
          {result.lodgely
            ? <p className="flex justify-between font-semibold"><span>To pay at the property</span><span>{ugx(total)}</span></p>
            : <><p className="flex justify-between font-semibold text-emerald-700"><span>Paid now · {method.label}</span><span>{ugx(paid)}</span></p>
          {pct < 100 && <p className="flex justify-between"><span className="text-st-ink/60">Balance on arrival</span><span>{ugx(total - paid)}</span></p>}</>}
        </div>
      </div>
      <div className="st-step mt-6 space-y-3" style={{ animationDelay: '.3s' }}>
        {!result.lodgely && <Link to={`/dashboard?lodge=${L.slug}`} className="st-btn w-full h-14 rounded-full bg-st-ink text-st-paper font-semibold flex items-center justify-center gap-2"><LayoutDashboard className="w-4 h-4" />See this booking in the lodge system</Link>}
        <div className="grid grid-cols-2 gap-3">
          <a href={wa} target="_blank" rel="noreferrer" className="h-12 rounded-full bg-[#25d366] text-white font-semibold text-sm grid place-items-center">Send to WhatsApp</a>
          <button onClick={onClose} className="h-12 rounded-full border border-st-ink/15 font-semibold text-sm">Done</button>
        </div>
        <p className="text-[11px] text-st-ink/45 text-center">{result.lodgely ? 'Sample website: this request now sits in the demo property’s Lodgely system. Nothing was charged.' : `Demo payment of ${ugx(result.paid * UGX_RATE)} recorded. No money was charged.`}</p>
      </div>
    </div>
  )
}
