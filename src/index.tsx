import { Hono } from 'hono'
import type { Bindings } from './types'
import api from './api'
import pub from './public-api'
import acct from './account-api'

const app = new Hono<{ Bindings: Bindings }>()

app.route('/api', pub)   // public, location-aware endpoints
app.route('/api', api)   // operator/demo endpoints
app.route('/api', acct)  // accounts, alert subscriptions, SMS/call notifications

const HEAD = (title: string, desc: string, extraCss = '', viewport = 'width=device-width, initial-scale=1, viewport-fit=cover') => `
<meta charset="utf-8" />
<meta name="viewport" content="${viewport}" />
<meta name="theme-color" content="#07090c">
<meta name="description" content="${desc}">
<meta name="google-site-verification" content="MMXC0_7ZnrWSxdUOZCs1Bf-_RsOuu5sXf7P0Hkp5uq8" />
<title>${title}</title>
<link rel="icon" type="image/svg+xml" href="/static/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" crossorigin="">
<link href="/static/style.css" rel="stylesheet">
<link href="/static/shared.css" rel="stylesheet">
${extraCss}`

const SITE_NAV_FN = (active = 'home') => `
<nav class="top"><div class="top-in">
  <a class="brand" href="/"><svg viewBox="0 0 48 48" fill="none"><circle cx="19" cy="18" r="9" fill="#f6b73c"/><path d="M14 36h20a7 7 0 0 0 .8-13.95A9 9 0 0 0 17.6 20 8 8 0 0 0 14 36z" fill="#fff" stroke="#2e8bff" stroke-width="2"/><path d="M18 40l-2 4M25 40l-2 4M32 40l-2 4" stroke="#2e8bff" stroke-width="2.4" stroke-linecap="round"/></svg>ResiliNet</a>
  <button class="burger" id="burger" aria-label="Menu">☰</button>
  <div class="menu" id="menu">
    <a href="/" class="${active === 'home' ? 'on' : ''}">Weather</a>
    <a href="/account" class="${active === 'account' ? 'on' : ''}">My Alerts</a>
    <a href="/console" class="${active === 'console' ? 'on' : ''}">Radar &amp; Map</a>
    <a href="/help" class="${active === 'help' ? 'on' : ''}">Safety</a>
    <a href="/docs" class="${active === 'docs' ? 'on' : ''}">Developers</a>
    <a class="btn" id="nav-auth" href="/login?mode=login">Login</a>
  </div>
</div></nav>
<script type="module" src="/static/nav.js"></script>`
const SITE_NAV = SITE_NAV_FN('home')

const SITE_FOOT = `<footer class="foot"><div class="wrap"><div>© ResiliNet · Weather data Open-Meteo · Radar RainViewer · Map © OpenStreetMap. Not an official warning service — always follow local authorities.</div><div><a href="/help">Help</a><a href="/console">Radar &amp; Map</a><a href="/docs">API</a></div></div></footer>`
