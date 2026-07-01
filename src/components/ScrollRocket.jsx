import { useEffect, useState } from 'react'
import { SECTION_ORDER } from '../data'

// Trajetória pontilhada na borda direita: um foguetinho desce conforme o scroll,
// com chama tremeluzente + rastro; um waypoint pulsante marca cada seção.
export default function ScrollRocket({ progress }) {
  const [waypoints, setWaypoints] = useState([])

  useEffect(() => {
    const compute = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      if (total <= 0) return
      const pts = SECTION_ORDER.map((id) => {
        const el = document.getElementById(id)
        if (!el) return null
        return Math.min(1, Math.max(0, el.offsetTop / total))
      }).filter((v) => v !== null)
      setWaypoints(pts)
    }
    compute()
    window.addEventListener('resize', compute)
    const t = setTimeout(compute, 800)
    return () => {
      window.removeEventListener('resize', compute)
      clearTimeout(t)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed right-3 top-24 bottom-10 z-40 hidden w-8 sm:block">
      {/* Trajetória pontilhada */}
      <div
        className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2"
        style={{
          width: 0,
          borderLeft: '2px dotted rgba(157,169,198,0.35)',
        }}
      />
      {/* Waypoints */}
      {waypoints.map((p, i) => {
        const reached = progress >= p - 0.002
        return (
          <span
            key={i}
            className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full"
            style={{
              top: `${p * 100}%`,
              background: reached ? '#22D3EE' : 'rgba(157,169,198,0.4)',
              boxShadow: reached ? '0 0 10px #22D3EE' : 'none',
              animation: reached ? 'pulse-glow 2s ease-in-out infinite' : 'none',
            }}
          />
        )
      })}
      {/* Foguete */}
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{ top: `${progress * 100}%`, transform: 'translate(-50%, -50%)' }}
      >
        {/* Rastro de exaustão */}
        <div
          className="absolute left-1/2 bottom-full h-10 w-[3px] -translate-x-1/2"
          style={{
            background: 'linear-gradient(to top, rgba(79,156,249,0.85), transparent)',
            filter: 'blur(1px)',
          }}
        />
        <svg width="18" height="26" viewBox="0 0 18 26" style={{ transform: 'rotate(180deg)' }}>
          {/* corpo */}
          <path d="M9 0 C12 3 13 8 13 13 L13 18 L5 18 L5 13 C5 8 6 3 9 0 Z" fill="#EDF1FB" />
          {/* janela */}
          <circle cx="9" cy="9" r="1.8" fill="#4F9CF9" />
          {/* aletas */}
          <path d="M5 15 L2 20 L5 18 Z" fill="#4F9CF9" />
          <path d="M13 15 L16 20 L13 18 Z" fill="#4F9CF9" />
          {/* chama */}
          <path className="rocket-flame" d="M6.5 18 L9 26 L11.5 18 Z" fill="#FB923C" />
        </svg>
      </div>
      <style>{`
        .rocket-flame { transform-origin: 50% 0%; animation: flick 0.16s steps(2) infinite; }
        @keyframes flick { 0%{ transform: scaleY(0.7); opacity:.8 } 50%{ transform: scaleY(1.15); opacity:1 } 100%{ transform: scaleY(0.85); opacity:.9 } }
      `}</style>
    </div>
  )
}
