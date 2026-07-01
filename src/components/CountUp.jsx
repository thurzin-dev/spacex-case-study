import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'

// Número que anima de 0 até `value` quando entra na viewport (ease-out),
// com formatação pt-BR e um pulso de brilho único ao terminar.
export default function CountUp({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1.8,
  className = '',
  glow = true,
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-12% 0px' })
  const [display, setDisplay] = useState(0)
  const [popped, setPopped] = useState(false)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v),
      onComplete: () => setPopped(true),
    })
    return () => controls.stop()
  }, [inView, value, duration])

  const formatted = new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(display)

  return (
    <span ref={ref} className={`${className} ${glow && popped ? 'glow-pop' : ''}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}
