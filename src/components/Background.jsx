import { useEffect, useRef, useState } from 'react'
import { useIsMobile } from '../hooks/useIsMobile'

// Fundo fixo da página inteira (atrás de todo o conteúdo):
// 3 camadas de estrelas com parallax por scroll + mouse, nebulosa em deriva
// e estrelas cadentes diagonais a cada 8–15s.
export default function Background() {
  const canvasRef = useRef(null)
  const isMobile = useIsMobile()
  const [shooters, setShooters] = useState([])

  // --- Starfield em canvas (parallax + twinkle) ---
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)

    let W = 0
    let H = 0
    const LAYERS = [
      { count: isMobile ? 40 : 110, speed: 0.02, size: [0.4, 0.9], alpha: 0.5 },
      { count: isMobile ? 26 : 70, speed: 0.06, size: [0.7, 1.4], alpha: 0.7 },
      { count: isMobile ? 16 : 42, speed: 0.12, size: [1.0, 2.1], alpha: 0.95 },
    ]
    let stars = []

    function seed() {
      stars = []
      LAYERS.forEach((layer, li) => {
        for (let i = 0; i < layer.count; i++) {
          stars.push({
            layer: li,
            x: Math.random(),
            y: Math.random(),
            r: layer.size[0] + Math.random() * (layer.size[1] - layer.size[0]),
            phase: Math.random() * Math.PI * 2,
            tw: 0.4 + Math.random() * 1.6,
            hue: Math.random() < 0.15 ? '#a78bfa' : Math.random() < 0.3 ? '#22d3ee' : '#ffffff',
          })
        }
      })
    }

    function resize() {
      W = window.innerWidth
      H = window.innerHeight
      canvas.width = W * dpr
      canvas.height = H * dpr
      canvas.style.width = W + 'px'
      canvas.style.height = H + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    let mouseX = 0
    let mouseY = 0
    const onMouse = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouse, { passive: true })
    window.addEventListener('resize', resize)
    resize()
    seed()

    let raf
    let t = 0
    const draw = () => {
      t += 0.016
      ctx.clearRect(0, 0, W, H)
      const scrollY = window.scrollY || 0
      for (const s of stars) {
        const layer = LAYERS[s.layer]
        const px = mouseX * (6 + s.layer * 10)
        const py = mouseY * (6 + s.layer * 10)
        let y = (s.y * H - scrollY * layer.speed + py) % H
        if (y < 0) y += H
        const x = (s.x * W + px + W) % W
        const twinkle = layer.alpha * (0.55 + 0.45 * Math.sin(t * s.tw + s.phase))
        ctx.globalAlpha = Math.max(0, twinkle)
        ctx.fillStyle = s.hue
        ctx.beginPath()
        ctx.arc(x, y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('resize', resize)
    }
  }, [isMobile])

  // --- Estrelas cadentes ---
  useEffect(() => {
    let timer
    let id = 0
    const spawn = () => {
      const top = Math.random() * 45
      const left = 30 + Math.random() * 60
      const key = id++
      setShooters((prev) => [...prev, { key, top, left }])
      setTimeout(() => {
        setShooters((prev) => prev.filter((s) => s.key !== key))
      }, 1600)
      timer = setTimeout(spawn, 8000 + Math.random() * 7000)
    }
    timer = setTimeout(spawn, 4000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Nebulosa em deriva */}
      <div
        className="absolute -left-40 -top-40 h-[70vh] w-[70vh] rounded-full opacity-60 blur-[90px] animate-float"
        style={{ background: 'radial-gradient(circle, rgba(79,156,249,0.25), transparent 65%)' }}
      />
      <div
        className="absolute -right-40 top-1/3 h-[65vh] w-[65vh] rounded-full opacity-50 blur-[90px] animate-float"
        style={{
          background: 'radial-gradient(circle, rgba(167,139,250,0.22), transparent 65%)',
          animationDelay: '2s',
        }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[55vh] w-[55vh] rounded-full opacity-40 blur-[100px] animate-float"
        style={{
          background: 'radial-gradient(circle, rgba(34,211,238,0.16), transparent 65%)',
          animationDelay: '4s',
        }}
      />

      {/* Camada de estrelas (canvas) */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* Estrelas cadentes */}
      {shooters.map((s) => (
        <span
          key={s.key}
          className="absolute h-[2px] w-[120px]"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            background: 'linear-gradient(90deg, rgba(255,255,255,0.9), transparent)',
            filter: 'drop-shadow(0 0 6px rgba(120,180,255,0.9))',
            animation: 'shoot 1.5s ease-in forwards',
            transform: 'rotate(18deg)',
          }}
        />
      ))}
    </div>
  )
}
