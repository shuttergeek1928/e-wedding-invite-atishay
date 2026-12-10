import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import Admin from './pages/Admin'
import AdminRsvp from './pages/AdminRsvp'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Rsvp from './pages/Rsvp'
import { features } from './config/features'
import './index.css'

const normalizePath = (value: string) =>
  value
    .toLowerCase()
    .replace(/\/index\.html$/, '')
    .replace(/\.html$/, '')
    .replace(/\/+$/, '') || '/'

const path = normalizePath(window.location.pathname)
const hashPath = window.location.hash
  ? normalizePath(window.location.hash.replace(/^#\/?/, '/'))
  : ''

const isPrivacyRoute = (p: string) =>
  p === '/privacy-policy' || p === '/privacy' || p === '/privacypolicy'

function Root() {
  if (path === '/admin/rsvp' || hashPath === '/admin/rsvp') return <AdminRsvp />
  if (path === '/admin' || hashPath === '/admin') return <Admin />
  if (path === '/rsvp' || hashPath === '/rsvp') return <Rsvp />
  if (isPrivacyRoute(path) || isPrivacyRoute(hashPath)) return <PrivacyPolicy />
  return <App />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>
)

// Soft console hint in local RSVP mode only
if (features.rsvp && import.meta.env.DEV) {
  console.info('[rsvp] enabled → /rsvp and /admin/rsvp')
}
