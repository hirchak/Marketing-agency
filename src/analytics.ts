import posthog from 'posthog-js'

const TOKEN = 'phc_uwumy4pcjzZSHKh7NGFbosxa5uRzyKRn7wXdojYS3FdG'

const PH_SECRET = /(token|code|secret|key|password|otp|hash)/i

export function phClean(u: string): string  {
  try {
    const x = new URL(u, window.location.origin)
    Array.from(x.searchParams.keys()).forEach((k) => { if (PH_SECRET.test(k)) x.searchParams.set(k, 'redacted') })
    if (x.hash.indexOf('=') !== -1) {
      const h = x.hash.slice(1)
      const i = h.indexOf('?')
      const pre = i >= 0 ? h.slice(0, i + 1) : ''
      const qs = i >= 0 ? h.slice(i + 1) : h
      const p = new URLSearchParams(qs)
      Array.from(p.keys()).forEach((k) => { if (PH_SECRET.test(k)) p.set(k, 'redacted') })
      x.hash = pre + p.toString()
    }
    x.pathname = x.pathname.replace(/\/(dashboard|published|invite|share|s|t|r)\/[^/]+/g, '/$1/:id')
    return x.toString()
  } catch {
    return u
  }
}

export function initAnalytics() {
  if (typeof window === 'undefined') return
  const host = window.location.hostname
  if (host === 'localhost' || host === '127.0.0.1' || host.endsWith('.local')) return
  posthog.init(TOKEN, {
    api_host: 'https://eu.i.posthog.com',
    ui_host: 'https://eu.posthog.com',
    persistence: 'memory',
    person_profiles: 'identified_only',
    capture_pageview: 'history_change',
    capture_exceptions: true,
    session_recording: { maskAllInputs: true, maskTextSelector: '[data-ph-mask]' },
    disable_session_recording: phClean(window.location.href) !== window.location.href,
    before_send: (ev: any) => {
      if (!ev || !ev.properties) return ev
      for (const k of ['$current_url', '$referrer', '$initial_referrer', '$prev_pageview_pathname']) {
        if (typeof ev.properties[k] === 'string' && ev.properties[k].indexOf('http') === 0) ev.properties[k] = phClean(ev.properties[k])
      }
      if (typeof ev.properties.$pathname === 'string') ev.properties.$pathname = new URL(phClean(window.location.origin + ev.properties.$pathname)).pathname
      return ev
    },
    loaded: (ph) => ph.register({ project: 'faura-digital' }),
  })
}
