// Which pitch-site lodge is active in this browser tab.
// A lodge is chosen by the path /stay/<slug>, or by ?lodge=<slug> (used on the dashboard link),
// and remembered for the tab so the management system shows the same lodge's data.
import { LODGES, ONLY_SLUG } from './lodges'

function detect() {
  if (ONLY_SLUG) return ONLY_SLUG
  try {
    const m = window.location.pathname.match(/^\/stay\/([a-z0-9-]+)/)
    const q = new URLSearchParams(window.location.search).get('lodge')
    const slug = (m && m[1]) || q
    if (slug && LODGES[slug]) { sessionStorage.setItem('stay-brand', slug); return slug }
    if (slug) { sessionStorage.removeItem('stay-brand'); return null }
    const saved = sessionStorage.getItem('stay-brand')
    return saved && LODGES[saved] ? saved : null
  } catch { return null }
}

export const STAY_SLUG = detect()
export const STAY = STAY_SLUG ? LODGES[STAY_SLUG] : null
