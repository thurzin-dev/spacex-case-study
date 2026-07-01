import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HERO } from '../data'

// ============================================================
// SEÇÃO 1 — HERO
// Sequência coreografada: idle -> ignite -> liftoff -> reveal.
// Foguete Falcon 9 estilizado decola, treme a tela e sobe deixando
// um rastro azul; ao sair do quadro revela título/subtítulo/CTA.
// Fundo local: arco da Terra espiando na borda inferior (rim glow).
// prefers-reduced-motion: pula direto para o conteúdo revelado.
// ============================================================

// Fases da animação
const PHASE = {
  IDLE: 'idle',
  IGNITE: 'ignite',
  LIFTOFF: 'liftoff',
  REVEAL: 'reveal',
}

// Puffs de fumaça de exaustão (posições relativas fixas p/ determinismo)
const SMOKE_PUFFS = [
  { id: 0, x: -30, size: 34, delay: 0.0, drift: -46 },
  { id: 1, x: 24, size: 30, delay: 0.08, drift: 40 },
  { id: 2, x: -8, size: 40, delay: 0.16, drift: -14 },
  { id: 3, x: 14, size: 28, delay: 0.24, drift: 30 },
  { id: 4, x: -22, size: 26, delay: 0.32, drift: -34 },
  { id: 5, x: 6, size: 36, delay: 0.4, drift: 10 },
]

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const handler = (e) => setReduced(e.matches)
    mq.addEventListener?.('change', handler)
    return () => mq.removeEventListener?.('change', handler)
  }, [])
  return reduced
}

// -------- Foguete Falcon 9 estilizado (SVG) --------
function Falcon9({ igniting }) {
  return (
    <svg
      viewBox="0 0 80 260"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hero-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C9D4E8" />
          <stop offset="42%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#9AA7C2" />
        </linearGradient>
        <linearGradient id="hero-nose" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#D5DEEF" />
          <stop offset="50%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#A7B3CE" />
        </linearGradient>
        <radialGradient id="hero-window" cx="0.5" cy="0.4" r="0.7">
          <stop offset="0%" stopColor="#8FE3FF" />
          <stop offset="100%" stopColor="#22D3EE" />
        </radialGradient>
      </defs>

      {/* Nariz / coifa */}
      <path d="M40 6 C 52 26 56 46 56 60 L 24 60 C 24 46 28 26 40 6 Z" fill="url(#hero-nose)" />
      {/* Janela ciano */}
      <ellipse cx="40" cy="44" rx="6" ry="8" fill="url(#hero-window)" opacity="0.9" />

      {/* Corpo branco (1º estágio) */}
      <rect x="24" y="60" width="32" height="118" rx="4" fill="url(#hero-body)" />
      {/* Marca vertical sutil */}
      <rect x="38.4" y="66" width="1.6" height="106" fill="#C3CEE4" opacity="0.5" />

      {/* Interstage preto */}
      <rect x="24" y="178" width="32" height="16" fill="#0B0E16" />
      <rect x="24" y="178" width="32" height="16" fill="#161B29" opacity="0.6" />

      {/* Seção do motor (2º trecho branco curto) */}
      <rect x="26" y="194" width="28" height="30" rx="3" fill="url(#hero-body)" />

      {/* Aletas / grid fins */}
      <path d="M24 196 L 12 214 L 24 214 Z" fill="#D6DEEF" />
      <path d="M56 196 L 68 214 L 56 214 Z" fill="#A9B5D0" />

      {/* Saias dos motores (base) */}
      <rect x="28" y="224" width="24" height="10" rx="2" fill="#8A97B4" />
      <rect x="30" y="234" width="6" height="8" rx="1.5" fill="#4A536B" />
      <rect x="37" y="234" width="6" height="8" rx="1.5" fill="#4A536B" />
      <rect x="44" y="234" width="6" height="8" rx="1.5" fill="#4A536B" />

      {/* Faísca de ignição sob os bocais */}
      {igniting && (
        <motion.circle
          cx="40"
          cy="246"
          r="6"
          fill="#FFF3C4"
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: [0, 1, 0.6], scale: [0.4, 1.4, 1] }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        />
      )}
    </svg>
  )
}

// -------- Chama de exaustão (tremeluz) --------
function ExhaustFlame() {
  return (
    <motion.div
      className="pointer-events-none absolute left-1/2 top-full -translate-x-1/2"
      style={{ transformOrigin: 'top center', filter: 'blur(0.5px)' }}
      animate={{ scaleY: [0.85, 1.15, 0.92, 1.08, 0.9], scaleX: [1, 0.9, 1.08, 0.94, 1] }}
      transition={{ duration: 0.16, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Núcleo brilhante */}
      <div
        className="mx-auto w-3 sm:w-4"
        style={{
          height: '46px',
          background:
            'linear-gradient(to bottom, #FFFFFF 0%, #FDE68A 22%, #FB923C 55%, rgba(251,146,60,0) 100%)',
          borderRadius: '0 0 60% 60% / 0 0 100% 100%',
          boxShadow: '0 0 22px 6px rgba(251,146,60,0.75), 0 0 40px 14px rgba(79,156,249,0.35)',
        }}
      />
      {/* Halo azulado externo */}
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2"
        style={{
          width: '30px',
          height: '64px',
          background:
            'radial-gradient(ellipse at top, rgba(79,156,249,0.5) 0%, rgba(34,211,238,0.25) 40%, transparent 72%)',
          borderRadius: '0 0 50% 50%',
        }}
      />
    </motion.div>
  )
}

export default function Hero() {
  const prefersReduced = usePrefersReducedMotion()
  const [phase, setPhase] = useState(PHASE.IDLE)
  const timeouts = useRef([])

  useEffect(() => {
    // Movimento reduzido: revela imediatamente, sem foguete animado.
    if (prefersReduced) {
      setPhase(PHASE.REVEAL)
      return
    }

    const schedule = (fn, ms) => {
      const t = setTimeout(fn, ms)
      timeouts.current.push(t)
    }

    schedule(() => setPhase(PHASE.IGNITE), 800) // ignição
    schedule(() => setPhase(PHASE.LIFTOFF), 1650) // decolagem
    schedule(() => setPhase(PHASE.REVEAL), 2650) // revela conteúdo

    const list = timeouts.current
    return () => {
      list.forEach(clearTimeout)
      timeouts.current = []
    }
  }, [prefersReduced])

  const igniting = phase === PHASE.IGNITE || phase === PHASE.LIFTOFF
  const lifting = phase === PHASE.LIFTOFF
  const showContent = phase === PHASE.REVEAL
  const rocketGone = phase === PHASE.REVEAL

  // Shake sutil do container durante ignição/decolagem
  const shakeAnim =
    igniting && !prefersReduced
      ? { x: [0, -1.4, 1.6, -1.2, 1, -0.6, 0], y: [0, 1.2, -1, 0.8, -0.6, 0.4, 0] }
      : { x: 0, y: 0 }

  // Container de stagger para o reveal
  const revealContainer = {
    hidden: {},
    show: { transition: { staggerChildren: 0.14, delayChildren: 0.05 } },
  }
  const revealItem = {
    hidden: { opacity: 0, y: 26 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  }

  return (
    <section
      id="hero"
      className="snap-section relative min-h-screen w-full overflow-hidden flex items-center justify-center"
    >
      {/* ---------- FUNDO LOCAL: arco da Terra na borda inferior ---------- */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Corpo do planeta (semicírculo gigante espiando embaixo) */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            bottom: '-78vw',
            width: '150vw',
            height: '150vw',
            borderRadius: '50%',
            background:
              'radial-gradient(circle at 50% 30%, #123056 0%, #0B1B33 34%, #06101F 60%, #05070F 78%)',
            boxShadow:
              '0 -6px 90px 6px rgba(79,156,249,0.35), inset 0 40px 120px rgba(34,211,238,0.10)',
          }}
          animate={prefersReduced ? {} : { rotate: 360 }}
          transition={{ duration: 220, repeat: Infinity, ease: 'linear' }}
        />
        {/* Rim glow atmosférico (borda superior do planeta) */}
        <div
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            bottom: '-78vw',
            width: '150vw',
            height: '150vw',
            borderRadius: '50%',
            boxShadow:
              'inset 0 6px 26px rgba(143,227,255,0.55), inset 0 2px 4px rgba(255,255,255,0.35)',
            filter: 'blur(0.5px)',
          }}
        />
        {/* Brilho atmosférico difuso acima do arco */}
        <div
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            bottom: '20vh',
            width: '120vw',
            height: '46vh',
            background:
              'radial-gradient(ellipse at 50% 100%, rgba(79,156,249,0.28) 0%, rgba(34,211,238,0.10) 40%, transparent 70%)',
            filter: 'blur(28px)',
          }}
        />
      </div>

      {/* ---------- PALCO DO FOGUETE (idle/ignite/liftoff) ---------- */}
      <motion.div
        className="absolute inset-0 flex items-end justify-center pb-[16vh]"
        animate={shakeAnim}
        transition={
          igniting ? { duration: 0.16, repeat: Infinity, ease: 'linear' } : { duration: 0.2 }
        }
      >
        <AnimatePresence>
          {!rocketGone && (
            <motion.div
              key="rocket-stage"
              className="relative flex flex-col items-center"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.25 } }}
            >
              {/* Rastro azul brilhante durante a decolagem */}
              {lifting && !prefersReduced && (
                <motion.div
                  className="pointer-events-none absolute left-1/2 -translate-x-1/2 z-0"
                  style={{
                    bottom: '-4px',
                    width: '18px',
                    background:
                      'linear-gradient(to top, rgba(34,211,238,0) 0%, rgba(34,211,238,0.55) 30%, rgba(79,156,249,0.85) 100%)',
                    filter: 'blur(3px)',
                    borderRadius: '9px',
                  }}
                  initial={{ height: 0, opacity: 0.9 }}
                  animate={{ height: '78vh', opacity: [0.9, 0.9, 0] }}
                  transition={{ duration: 1.0, ease: 'easeIn' }}
                />
              )}

              {/* O foguete em si, que sobe no liftoff */}
              <motion.div
                className="relative z-10 h-[230px] w-[70px] sm:h-[300px] sm:w-[92px]"
                initial={{ y: 0 }}
                animate={lifting ? { y: '-118vh' } : { y: 0 }}
                transition={
                  lifting
                    ? { duration: 1.05, ease: [0.55, 0, 0.85, 0.35] }
                    : { duration: 0.3 }
                }
              >
                <Falcon9 igniting={igniting} />

                {/* Chama + fumaça saindo da base do foguete */}
                {igniting && !prefersReduced && (
                  <>
                    <ExhaustFlame />
                    {/* Puffs de fumaça de exaustão */}
                    {SMOKE_PUFFS.map((p) => (
                      <motion.span
                        key={p.id}
                        className="pointer-events-none absolute left-1/2 top-full rounded-full"
                        style={{
                          width: p.size,
                          height: p.size,
                          marginLeft: -p.size / 2 + p.x,
                          background:
                            'radial-gradient(circle at 40% 35%, rgba(230,238,252,0.9) 0%, rgba(157,169,198,0.55) 45%, rgba(157,169,198,0) 75%)',
                        }}
                        initial={{ opacity: 0, scale: 0.3, x: 0, y: 0 }}
                        animate={{
                          opacity: [0, 0.85, 0],
                          scale: [0.3, 1.4, 2.1],
                          x: p.drift,
                          y: [0, 26, 54],
                        }}
                        transition={{
                          duration: 1.1,
                          delay: p.delay,
                          repeat: Infinity,
                          ease: 'easeOut',
                        }}
                      />
                    ))}
                  </>
                )}
              </motion.div>

              {/* Plataforma de lançamento */}
              <div className="relative z-10 -mt-1 flex flex-col items-center">
                <div
                  className="h-2 w-24 sm:w-32 rounded-sm"
                  style={{
                    background: 'linear-gradient(to bottom, #3A4258, #1A2032)',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.5)',
                  }}
                />
                <div className="flex gap-8 sm:gap-10">
                  <div className="h-6 w-1.5 skew-x-[10deg]" style={{ background: '#232A3D' }} />
                  <div className="h-6 w-1.5 -skew-x-[10deg]" style={{ background: '#232A3D' }} />
                </div>
              </div>

              {/* Clarão da ignição no solo */}
              {igniting && !prefersReduced && (
                <motion.div
                  className="pointer-events-none absolute left-1/2 -translate-x-1/2"
                  style={{
                    bottom: '-10px',
                    width: '160px',
                    height: '60px',
                    background:
                      'radial-gradient(ellipse at center, rgba(253,230,138,0.55) 0%, rgba(251,146,60,0.30) 40%, transparent 72%)',
                    filter: 'blur(8px)',
                  }}
                  animate={{ opacity: [0.5, 0.9, 0.6], scale: [1, 1.12, 1] }}
                  transition={{ duration: 0.18, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* ---------- CONTEÚDO REVELADO ---------- */}
      <AnimatePresence>
        {showContent && (
          <motion.div
            key="hero-content"
            className="relative z-20 flex flex-col items-center px-6 text-center"
            variants={revealContainer}
            initial="hidden"
            animate="show"
          >
            {/* Kicker */}
            <motion.p
              variants={revealItem}
              className="mb-5 text-[0.7rem] sm:text-sm font-semibold uppercase tracking-[0.35em]"
              style={{ color: '#22D3EE' }}
            >
              {HERO.kicker}
            </motion.p>

            {/* Título ENORME */}
            <motion.h1
              variants={revealItem}
              className="font-display text-glow font-bold leading-none tracking-tight text-7xl sm:text-8xl lg:text-[10rem]"
              style={{ color: '#EDF1FB' }}
            >
              {HERO.title}
            </motion.h1>

            {/* Subtítulo */}
            <motion.p
              variants={revealItem}
              className="mt-5 max-w-2xl text-base sm:text-lg lg:text-xl"
              style={{ color: '#9DA9C6' }}
            >
              {HERO.subtitle}
            </motion.p>

            {/* Botão + seta de scroll */}
            <motion.div
              variants={revealItem}
              className="mt-10 flex flex-col items-center gap-8"
            >
              <motion.a
                href="#empresa"
                className="glow-pop group relative inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm sm:text-base font-semibold"
                style={{
                  color: '#EDF1FB',
                  background:
                    'linear-gradient(120deg, rgba(79,156,249,0.28), rgba(34,211,238,0.22))',
                  border: '1px solid rgba(79,156,249,0.55)',
                  boxShadow:
                    '0 0 22px rgba(79,156,249,0.45), inset 0 0 18px rgba(34,211,238,0.15)',
                }}
                whileHover={{ scale: 1.05, boxShadow: '0 0 34px rgba(79,156,249,0.7)' }}
                whileTap={{ scale: 0.97 }}
              >
                {HERO.cta}
              </motion.a>

              {/* Seta de scroll com bounce */}
              <motion.a
                href="#empresa"
                aria-label="Rolar para a próxima seção"
                className="flex h-10 w-6 items-start justify-center rounded-full border pt-2"
                style={{ borderColor: 'rgba(157,169,198,0.5)' }}
                animate={prefersReduced ? {} : { y: [0, 8, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span
                  className="block h-2 w-1 rounded-full"
                  style={{ background: '#22D3EE', boxShadow: '0 0 8px #22D3EE' }}
                />
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
