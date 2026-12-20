// Optional live connection to a real Lodgely property (the website connector). When VITE_LODGELY_KEY is set at build time,
// the booking drawer reads availability from that property and sends reservations into it as pending bookings.
// The key only lets a website read the rooms marked "show on website" and make a reservation request.
const BASE = import.meta.env.VITE_LODGELY_URL || 'https://mialzxivhazfqzfdvokl.supabase.co/functions/v1'
const KEY = import.meta.env.VITE_LODGELY_KEY
export const CONNECTED = !!KEY
export const slugify = (t) => String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

// { 'one-bedroom-apartment': 5, ... } rooms free for the dates
export async function lodgelyAvailability(from, to) {
  const r = await fetch(`${BASE}/website-availability?key=${KEY}&in=${from}&out=${to}`)
  const j = await r.json()
  if (!j.ok) throw new Error('availability')
  const out = {}
  ;(j.rooms || []).forEach((x) => { out[x.slug] = Number(x.available) || 0 })
  return out
}

export async function lodgelyBook({ slug, from, to, guests, name, phone, email, requests }) {
  const r = await fetch(`${BASE}/website-booking`, {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ key: KEY, slug, check_in: from, check_out: to, guests, name, phone, email, requests, company: '' }),
  })
  const j = await r.json().catch(() => ({}))
  if (r.ok && j.ok) return j
  const e = new Error(j.error || 'failed'); e.status = r.status; throw e
}
