import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import SectionShell from '../components/SectionShell'
import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
import GlassCard from '../components/GlassCard'
import { EMPRESA } from '../data'

// Cores de brilho para cada card de estatística (2x2).
const STAT_GLOWS = ['#4F9CF9', '#22D3EE', '#34D399', '#A78BFA']

// Cores de brilho / dot para cada nó da timeline.
const NODE_COLORS = ['#4F9CF9', '#22D3EE', '#34D399', '#FB923C', '#A78BFA']

// Pequeno ícone de foguete que viaja pela trajetória.
function RocketGlyph({ color = '#EDF1FB' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="26"
      height="26"
      fill="none"
      style={{ display: 'block', filter: `drop-shadow(0 0 8px ${color})` }}
      aria-hidden="true"
    >
      <path
        d="M12 2c2.8 2 4.4 4.9 4.4 8.6 0 1.9-.4 3.6-1.2 5.2l-3.2 3.2-3.2-3.2c-.8-1.6-1.2-3.3-1.2-5.2C7.6 6.9 9.2 4 12 2Z"
        fill={color}
        opacity="0.95"
      />
      <circle cx="12" cy="9.5" r="2" fill="#05070F" />
      <path d="M7.6 15.5 5 18l3.4-.6 M16.4 15.5 19 18l-3.4-.6" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 19.2c.5 1.2.5 2.4 0 3.6-.5-1.2-.5-2.4 0-3.6Z" fill="#FB923C" />
    </svg>
  )
}

// Nó individual da timeline: revela (pop-in) quando o foguete o ultrapassa.
function TimelineNode({ item, index, total, progress, color }) {
  const frac = total > 1 ? index / (total - 1) : 0
  // Janela em torno da fração do nó — controla o "pop in".
  const start = Math.max(0, frac - 0.06)
  const active = frac + 0.02

  const opacity = useTransform(progress, [start, active], [0.25, 1])
  const y = useTransform(progress, [start, active], [26, 0])
  const scale = useTransform(progress, [start, active], [0.9, 1])
  const dotScale = useTransform(progress, [start, active], [0.7, 1])
  const dotGlow = useTransform(
    progress,
    [start, active],
    [`0 0 0px ${color}00`, `0 0 18px ${color}, 0 0 34px ${color}88`]
  )

  return (
    <div className="relative flex flex-col items-center flex-1 min-w-[140px]">
      {/* Dot pulsante sobre a linha */}
      <motion.span
        className="relative z-20 block h-4 w-4 rounded-full animate-pulse-glow"
        style={{
          backgroundColor: color,
          scale: dotScale,
          boxShadow: dotGlow,
          border: '2px solid rgba(5,7,15,0.85)',
        }}
      />
      {/* Card do nó */}
      <motion.div style={{ opacity, y, scale }} className="mt-5 w-full px-1">
        <div
          className="glass rounded-xl px-3 py-3 text-center"
          style={{ boxShadow: `inset 0 0 0 1px ${color}22` }}
        >
          <div
            className="font-display text-lg sm:text-xl font-bold leading-none"
            style={{ color, textShadow: `0 0 16px ${color}66` }}
          >
            {item.year}
          </div>
          <div className="mt-1.5 text-[11px] sm:text-xs leading-snug text-muted">
            {item.label}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function Empresa() {
  const trackRef = useRef(null)
  const reduce = useReducedMotion()

  // Progresso da rolagem sobre o container da timeline.
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start end', 'end start'],
  })

  // Concentra o "trecho útil" da animação no miolo da rolagem.
  const progress = useTransform(scrollYProgress, [0.1, 0.85], [0, 1], { clamp: true })

  // Posição horizontal do foguete (0% -> 100%).
  const rocketX = useTransform(progress, [0, 1], ['0%', '100%'])
  // Preenchimento da linha percorrida.
  const trailWidth = useTransform(progress, [0, 1], ['0%', '100%'])

  return (
    <SectionShell id="empresa" full={true} maxWidth="max-w-7xl">
      <SectionTitle kicker="QUEM É A SPACEX" align="center">
        {EMPRESA.title}
      </SectionTitle>

      {/* GRID PRINCIPAL: parágrafo à esquerda, 4 stats à direita */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        {/* Esquerda — parágrafo */}
        <Reveal y={30} className="max-w-xl">
          <div className="relative">
            <span
              className="hidden sm:block absolute -left-4 top-1 bottom-1 w-[3px] rounded-full"
              style={{
                background:
                  'linear-gradient(180deg, #4F9CF9, #22D3EE 55%, #A78BFA)',
                boxShadow: '0 0 18px #4F9CF988',
              }}
              aria-hidden="true"
            />
            <p className="text-base sm:text-lg leading-relaxed text-ink/90">
              {EMPRESA.paragraph}
            </p>
            <p className="mt-6 font-display text-sm tracking-[0.25em] uppercase text-muted">
              <span className="text-glow-cyan" style={{ color: '#22D3EE' }}>
                Terra
              </span>{' '}
              →{' '}
              <span style={{ color: '#FB923C' }}>Marte</span>
            </p>
          </div>
        </Reveal>

        {/* Direita — 4 GlassCards em grid 2x2 */}
        <div className="grid grid-cols-2 gap-4 sm:gap-5">
          {EMPRESA.stats.map((stat, i) => {
            const glow = STAT_GLOWS[i % STAT_GLOWS.length]
            return (
              <Reveal key={stat.label} delay={0.08 * i} y={26}>
                <GlassCard glowColor={glow} tilt className="p-5 sm:p-6 h-full">
                  <div style={{ transform: 'translateZ(30px)' }}>
                    <div
                      className="font-display text-2xl sm:text-3xl font-bold leading-none break-words"
                      style={{ color: glow, textShadow: `0 0 22px ${glow}55` }}
                    >
                      {stat.value}
                    </div>
                    <div className="mt-3 text-xs sm:text-sm text-muted leading-snug">
                      {stat.label}
                    </div>
                  </div>
                </GlassCard>
              </Reveal>
            )
          })}
        </div>
      </div>

      {/* ================= TIMELINE HORIZONTAL ANIMADA ================= */}
      <Reveal y={24} className="mt-20 sm:mt-24">
        <div className="mb-8 flex items-center gap-3">
          <span
            className="h-2 w-2 rounded-full animate-pulse-glow"
            style={{ backgroundColor: '#22D3EE' }}
          />
          <h3 className="font-display text-lg sm:text-xl font-semibold text-ink">
            Trajetória da empresa
          </h3>
          <span className="hidden sm:inline text-xs text-muted">
            role para o foguete avançar
          </span>
        </div>
      </Reveal>

      {/*
        Container alto para dar "curso de rolagem" à animação.
        useScroll observa este ref; o foguete move em X conforme o progresso.
      */}
      <div ref={trackRef} className="relative">
        {/* Trilho sticky: fica visível enquanto rolamos o container */}
        <div className="lg:sticky lg:top-1/2 lg:-translate-y-1/2">
          {/* ----- MOBILE / geral: rolagem horizontal com scroll-snap ----- */}
          <div className="relative">
            {/* Linha pontilhada de fundo + trilha percorrida + foguete */}
            <div className="relative mx-1 mb-2 h-[26px]">
              {/* Linha pontilhada base */}
              <div
                className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px]"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(90deg, #4F9CF955 0 8px, transparent 8px 16px)',
                }}
                aria-hidden="true"
              />
              {/* Trilha já percorrida (brilho) */}
              <motion.div
                className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] rounded-full"
                style={{
                  width: reduce ? '100%' : trailWidth,
                  background:
                    'linear-gradient(90deg, #4F9CF9, #22D3EE 55%, #A78BFA)',
                  boxShadow: '0 0 14px #22D3EE88',
                }}
                aria-hidden="true"
              />
              {/* Foguete que viaja */}
              <motion.div
                className="absolute top-1/2 z-30"
                style={{
                  left: reduce ? '100%' : rocketX,
                  translateY: '-50%',
                  translateX: '-50%',
                }}
              >
                <motion.div
                  animate={reduce ? undefined : { y: [0, -2, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ transform: 'rotate(90deg)' }}
                >
                  <RocketGlyph color="#EDF1FB" />
                </motion.div>
              </motion.div>
            </div>

            {/* Nós — flex no desktop, rolagem horizontal no mobile */}
            <div className="flex gap-3 overflow-x-auto pb-3 lg:overflow-visible lg:gap-4 snap-x snap-mandatory scrollbar-thin">
              {EMPRESA.timeline.map((item, i) => (
                <div
                  key={item.year}
                  className="snap-center shrink-0 basis-[46%] sm:basis-[30%] lg:basis-0 lg:shrink lg:grow"
                >
                  <TimelineNode
                    item={item}
                    index={i}
                    total={EMPRESA.timeline.length}
                    progress={progress}
                    color={NODE_COLORS[i % NODE_COLORS.length]}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Espaçador que gera o "curso" de rolagem no desktop (não afeta mobile) */}
        <div className="hidden lg:block h-[70vh]" aria-hidden="true" />
      </div>
    </SectionShell>
  )
}
