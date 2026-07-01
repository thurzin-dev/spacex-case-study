import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionShell from '../components/SectionShell'
import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
import GlassCard from '../components/GlassCard'
import CountUp from '../components/CountUp'
import { MODELO } from '../data'

/* ---------- Ícones animados por motor de receita ---------- */

// Antena parabólica emitindo 2-3 anéis de sinal pulsantes.
function DishIcon({ color, active }) {
  const rings = [0, 0.9, 1.8]
  return (
    <svg viewBox="0 0 64 64" width="52" height="52" role="img" aria-hidden="true">
      {active &&
        rings.map((delay, i) => (
          <motion.circle
            key={i}
            cx="44"
            cy="20"
            r="6"
            fill="none"
            stroke={color}
            strokeWidth="2"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: [0.4, 2.4], opacity: [0.9, 0] }}
            transition={{ duration: 2.6, delay, repeat: Infinity, ease: 'easeOut' }}
            style={{ transformOrigin: '44px 20px' }}
          />
        ))}
      {/* Prato da antena */}
      <path
        d="M14 46 A24 24 0 0 1 44 16"
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <line x1="14" y1="46" x2="30" y2="34" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      {/* Receptor */}
      <circle cx="30" cy="34" r="3" fill={color} />
      {/* Mastro */}
      <line x1="18" y1="46" x2="24" y2="56" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <line x1="16" y1="56" x2="30" y2="56" stroke={color} strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

// Foguete com chama idle tremeluzente (escala variando).
function RocketIcon({ color, active }) {
  return (
    <svg viewBox="0 0 64 64" width="52" height="52" role="img" aria-hidden="true">
      {/* Corpo do foguete */}
      <path
        d="M32 6 C40 14 42 26 42 34 L22 34 C22 26 24 14 32 6 Z"
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Janela */}
      <circle cx="32" cy="22" r="4" fill="none" stroke={color} strokeWidth="2.5" />
      {/* Aletas */}
      <path d="M22 34 L14 44 L22 42 Z" fill={color} opacity="0.85" />
      <path d="M42 34 L50 44 L42 42 Z" fill={color} opacity="0.85" />
      <line x1="22" y1="34" x2="42" y2="34" stroke={color} strokeWidth="2.5" />
      {/* Chama idle */}
      <motion.path
        d="M27 40 C27 50 32 58 32 58 C32 58 37 50 37 40 Z"
        fill={color}
        style={{ transformOrigin: '32px 40px' }}
        initial={{ scaleY: 1, opacity: 0.8 }}
        animate={
          active
            ? { scaleY: [0.7, 1.15, 0.85, 1], opacity: [0.55, 1, 0.7, 0.95] }
            : { scaleY: 1, opacity: 0.8 }
        }
        transition={{ duration: 0.6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path
        d="M29 40 C29 47 32 52 32 52 C32 52 35 47 35 40 Z"
        fill="#FFE3B3"
        style={{ transformOrigin: '32px 40px' }}
        animate={active ? { scaleY: [0.8, 1.2, 0.9, 1] } : { scaleY: 1 }}
        transition={{ duration: 0.45, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  )
}

// Cérebro com nós (círculos) pulsando e linhas conectando.
function BrainIcon({ color, active }) {
  const nodes = [
    { cx: 22, cy: 20 },
    { cx: 42, cy: 18 },
    { cx: 16, cy: 36 },
    { cx: 34, cy: 32 },
    { cx: 48, cy: 38 },
    { cx: 28, cy: 48 },
  ]
  const links = [
    [0, 1],
    [0, 3],
    [1, 4],
    [2, 3],
    [3, 4],
    [3, 5],
    [2, 5],
  ]
  return (
    <svg viewBox="0 0 64 64" width="52" height="52" role="img" aria-hidden="true">
      {/* Contorno do cérebro */}
      <path
        d="M20 14 C10 16 8 28 14 34 C8 40 12 52 24 52 C28 56 40 56 44 50 C56 50 58 36 50 32 C56 24 50 12 38 14 C34 8 24 8 20 14 Z"
        fill="none"
        stroke={color}
        strokeWidth="2"
        opacity="0.35"
        strokeLinejoin="round"
      />
      {/* Linhas entre nós */}
      {links.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a].cx}
          y1={nodes[a].cy}
          x2={nodes[b].cx}
          y2={nodes[b].cy}
          stroke={color}
          strokeWidth="1.5"
          opacity="0.55"
        />
      ))}
      {/* Nós pulsando */}
      {nodes.map((n, i) => (
        <motion.circle
          key={i}
          cx={n.cx}
          cy={n.cy}
          r="3.4"
          fill={color}
          style={{ transformOrigin: `${n.cx}px ${n.cy}px` }}
          initial={{ scale: 1, opacity: 0.85 }}
          animate={active ? { scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] } : { scale: 1, opacity: 0.85 }}
          transition={{
            duration: 1.8,
            delay: (i % 3) * 0.35,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </svg>
  )
}

function EngineIcon({ name, color, active }) {
  if (name === 'dish') return <DishIcon color={color} active={active} />
  if (name === 'rocket') return <RocketIcon color={color} active={active} />
  return <BrainIcon color={color} active={active} />
}

/* ---------- Card de motor ---------- */

function EngineCard({ engine, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const { name, icon, color, percent, valueLabel, desc } = engine

  return (
    <Reveal delay={0.12 * index} y={30} className="h-full">
      <GlassCard glowColor={color} tilt className="h-full p-6 sm:p-7 flex flex-col">
        <div ref={ref} className="flex items-center gap-4">
          <div
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl"
            style={{
              backgroundColor: `${color}1A`,
              boxShadow: `0 0 22px -4px ${color}80, inset 0 0 0 1px ${color}44`,
            }}
          >
            <EngineIcon name={icon} color={color} active={inView} />
          </div>
          <h3
            className="font-display text-lg sm:text-xl font-bold leading-tight"
            style={{ color: '#EDF1FB' }}
          >
            {name}
          </h3>
        </div>

        {/* Valor destacado */}
        <div className="mt-6 flex items-baseline gap-3">
          <span
            className="font-display text-4xl sm:text-5xl font-bold text-glow"
            style={{ color }}
          >
            <CountUp value={percent} suffix="%" />
          </span>
          <span className="text-sm sm:text-base text-muted">{valueLabel}</span>
        </div>

        {/* Barra de progresso */}
        <div className="mt-4">
          <div
            className="h-2.5 w-full overflow-hidden rounded-full"
            style={{ backgroundColor: '#ffffff12' }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, ${color}99, ${color})`,
                boxShadow: `0 0 14px 0 ${color}cc`,
              }}
              initial={{ width: '0%' }}
              animate={inView ? { width: `${percent}%` } : { width: '0%' }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            />
          </div>
        </div>

        {/* Descrição */}
        <p className="mt-5 text-sm sm:text-[0.95rem] leading-relaxed text-muted">{desc}</p>
      </GlassCard>
    </Reveal>
  )
}

/* ---------- Seção ---------- */

export default function ModeloNegocio() {
  return (
    <SectionShell id="modelo" full={true} maxWidth="max-w-7xl">
      <SectionTitle align="center">{MODELO.title}</SectionTitle>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-7">
        {MODELO.engines.map((engine, i) => (
          <EngineCard key={engine.key} engine={engine} index={i} />
        ))}
      </div>

      <Reveal delay={0.3} y={18}>
        <p className="mt-10 text-center text-sm sm:text-base text-muted">{MODELO.caption}</p>
      </Reveal>
    </SectionShell>
  )
}
