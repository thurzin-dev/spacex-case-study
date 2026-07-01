import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

// Cartão glassmorphism com inclinação 3D em direção ao cursor e brilho no hover.
export default function GlassCard({
  children,
  className = '',
  glowColor = '#4F9CF9',
  tilt = true,
  intensity = 7,
  onClick,
  style,
}) {
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [intensity, -intensity]), {
    stiffness: 150,
    damping: 16,
  })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-intensity, intensity]), {
    stiffness: 150,
    damping: 16,
  })

  function handleMove(e) {
    if (!tilt || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  function reset() {
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={
        tilt
          ? { rotateX, rotateY, transformStyle: 'preserve-3d', transformPerspective: 1000, ...style }
          : style
      }
      whileHover={{ boxShadow: `0 0 0 1px ${glowColor}66, 0 22px 70px -24px ${glowColor}99` }}
      className={`glass rounded-2xl transition-shadow duration-300 ${className}`}
    >
      {children}
    </motion.div>
  )
}
