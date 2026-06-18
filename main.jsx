import React, { useState, useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Bouton FR/EN global — positionné fixe, visible sur TOUTES les vues de l'application
function GlobalLangButton() {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('gsmi_lang') || 'fr' } catch { return 'fr' }
  })
  function toggle(l) { setLang(l); try { localStorage.setItem('gsmi_lang', l) } catch {} }
  return (
    <div style={{ position:'fixed', top:12, right:14, zIndex:10000 }}>
      <div style={{ display:'flex', background:'rgba(13,27,42,.9)', border:'1px solid rgba(255,255,255,.18)', borderRadius:8, overflow:'hidden' }}>
        {['fr','en'].map(l => (
          <button key={l} onClick={() => toggle(l)}
            style={{ padding:'5px 11px', border:'none', cursor:'pointer', fontSize:11, fontWeight:700, fontFamily:'inherit',
                     background: lang===l ? '#1A56DB' : 'transparent',
                     color: lang===l ? '#fff' : 'rgba(255,255,255,.55)' }}>
            {l==='fr' ? '🇫🇷 FR' : '🇬🇧 EN'}
          </button>
        ))}
      </div>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GlobalLangButton />
    <App />
  </React.StrictMode>
)
