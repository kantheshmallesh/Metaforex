import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import App from './App.jsx'

// Prerendered head tags (marked data-rh by prerender.cjs) are for crawlers
// and first paint. Remove them before rendering so react-helmet-async does
// not append a second title/canonical/robots/OG/schema set on top.
document.querySelectorAll('head [data-rh="true"]').forEach((el) => el.remove());

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>,
)
