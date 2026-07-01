import { useEffect, useRef } from 'react'
import { useHasFinePointer } from '../hooks/useIsMobile'

// Cursor custom: ponto brilhante com rastro de poeira estelar (throttled via rAF).
// Só ativa em dispositivos com ponteiro fino; esconde o cursor nativo.
export default function CustomCursor() {
  const fine = useHasFinePointer()
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const trailRefs = useRef([])
  const pos = useRef({ x: -100, y: -100 })
  const ring = useRef({ x: -100, y: -100 })
  const trail = useRef([])
  const hovering = useRef(false)
  const N = 6

  useEffect(() => {
    if (!fine) return
    document.documentElement.classList.add('cursor-hidden')

    const move = (e) => {
      pos.current.x = e.clientX
      pos.current.y = e.clientY
      const el = e.target
      hovering.current = !!(el && el.closest && el.closest('a,button,[role="button"],input,[data-cursor]'))
    }
    window.addEventListener('mousemove', move, { passive: true })

    trail.current = Array.from({ length: N }, () => ({ x: -100, y: -100 }))

    let raf
    const loop = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.18
      ring.current.y += (pos.current.y - ring.current.y) * 0.18

      let prev = pos.current
      for (let i = 0; i < trail.current.length; i++) {
        const p = trail.current[i]
        p.x += (prev.x - p.x) * 0.35
        p.y += (prev.y - p.y) * 0.35
        prev = p
        const node = trailRefs.current[i]
        if (node) {
          node.style.transform = `translate(${p.x}px, ${p.y}px)`
          node.style.opacity = String((1 - i / N) * 0.45)
        }
      }
      if (dotRef.current)
        dotRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px)`
      if (ringRef.current) {
        const scale = hovering.current ? 1.9 : 1
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px) scale(${scale})`
        ringRef.current.style.borderColor = hovering.current ? '#22D3EE' : 'rgba(79,156,249,0.75)'
      }
      raf = requestAnimationFrame(loop)
    }
    loop()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', move)
      document.documentElement.classList.remove('cursor-hidden')
    }
  }, [fine])

  if (!fine) return null
  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      {Array.from({ length: N }).map((_, i) => (
        <span
          key={i}
          ref={(el) => (trailRefs.current[i] = el)}
          className="absolute -ml-[3px] -mt-[3px] h-[6px] w-[6px] rounded-full"
          style={{ left: 0, top: 0, background: 'radial-gradient(circle, #a9d0ff, transparent 70%)' }}
        />
      ))}
      <div
        ref={ringRef}
        className="absolute -ml-[14px] -mt-[14px] h-7 w-7 rounded-full border transition-colors"
        style={{ left: 0, top: 0, borderColor: 'rgba(79,156,249,0.75)', boxShadow: '0 0 12px rgba(79,156,249,0.5)' }}
      />
      <div
        ref={dotRef}
        className="absolute -ml-[3px] -mt-[3px] h-[6px] w-[6px] rounded-full"
        style={{ left: 0, top: 0, background: '#EDF1FB', boxShadow: '0 0 10px 2px rgba(79,156,249,0.9)' }}
      />
    </div>
  )
}
