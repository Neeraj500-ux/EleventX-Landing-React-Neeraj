// Optional first-party collectors. Only send event names and section IDs.
export const collectors = Object.entries({
  Analytics: import.meta.env.VITE_ANALYTICS_PATH,
  Advertising: import.meta.env.VITE_ADS_PATH,
}).filter(([, path]) => path?.startsWith('/') && new URL(path, location.origin).origin === location.origin)

const key = 'eleventx.preferences.v1'
export function preferences() {
  try { return JSON.parse(localStorage.getItem(key)) || {} }
  catch { return {} }
}

export function track(event, section, choices = preferences()) {
  for (const [purpose, path] of collectors) {
    if (choices[purpose] !== true || (purpose === 'Advertising' && event !== 'join_click')) continue
    fetch(path, {
      method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event, section }),
    }).catch(() => {})
  }
}

export function savePreferences(next) {
  const previous = preferences()
  try { localStorage.setItem(key, JSON.stringify(next)) }
  catch { return false }
  if (!previous.Analytics && next.Analytics) track('page_view', 'landing', next)
  return true
}

track('page_view', 'landing')
