import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView, animate } from 'framer-motion'
import SectionShell from '../components/SectionShell'
import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
import GlassCard from '../components/GlassCard'
import CountUp from '../components/CountUp'
import { LANCAMENTOS } from '../data'

// Ordem temporizada das fases da timeline do simulador.
const PHASE_ORDER = [
  'idle',
  'ignite',
  'ascent',
  'separation',
  'orbit',
  'boostback',
  'landing',
  'landed',
]

// Durações (ms) de cada transição encadeada a partir de "LANÇAR".
const PHASE_TIMINGS = [
  { phase: 'ignite', at: 0 },
  { phase: 'ascent', at: 900 },
  { phase: 'separation', at: 2600 },
  { phase: 'orbit', at: 3400 },
  { phase: 'boostback', at: 4300 },
  { phase: 'landing', at: 5600 },
  { phase: 'landed', at: 7200 },
]

function formatBRL(v) {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(v))
}

// ---------------------------------------------------------------
// Barra de comparação (cresce ao entrar na viewport).
// ---------------------------------------------------------------
function ComparisonBar({ item, max, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const pct = Math.max(6, (item.value / max) * 100)

  return (
    <div ref={ref} className="flex items-center gap-3">
      <div className="w-28 shrink-0 text-right text-xs sm:text-sm text-muted">
        {item.name}
      </div>
      <div className="relative h-8 flex-1 overflow-hidden rounded-lg bg-white/[0.04]">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${pct}%` } : { width: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay }}
          className="h-full rounded-lg"
          style={{
            background: item.highlight
              ? 'linear-gradient(90deg, #4F9CF9 0%, #22D3EE 100%)'
              : 'rgba(157,169,198,0.28)',
            boxShadow: item.highlight
              ? '0 0 22px -2px rgba(79,156,249,0.75)'
              : 'none',
          }}
        />
        {item.highlight && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: delay + 0.5 }}
            className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-[11px] font-semibold uppercase tracking-wider text-white/90"
          >
            SpaceX
          </motion.div>
        )}
      </div>
      <div
        className={`w-12 shrink-0 font-display text-base sm:text-lg ${
          item.highlight ? 'text-[#4F9CF9] text-glow' : 'text-ink'
        }`}
      >
        <CountUp value={item.value} />
      </div>
    </div>
  )
}

// ---------------------------------------------------------------
// SVG do palco: plataforma, droneship, Falcon 9 (booster + estágio
// superior separáveis), chama e pernas de pouso.
// ---------------------------------------------------------------
function LaunchStage({ phase }) {
  const isFlying =
    phase === 'ascent' || phase === 'separation' || phase === 'orbit'
  const boosterDescending =
    phase === 'boostback' || phase === 'landing' || phase === 'landed'

  // Posições verticais (viewBox 0..260 no eixo Y) do booster ao longo do voo.
  const boosterY = {
    idle: 0,
    ignite: 2,
    ascent: -70,
    separation: -110,
    orbit: -108,
    boostback: -60,
    landing: -6,
    landed: 0,
  }[phase]

  const boosterX = {
    boostback: 70,
    landing: 70,
    landed: 70,
  }[phase] ?? 0

  const upperY = {
    idle: 0,
    ignite: 2,
    ascent: -70,
    separation: -150,
    orbit: -280,
    boostback: -320,
    landing: -320,
    landed: -320,
  }[phase]

  const upperOpacity =
    phase === 'orbit' || phase === 'boostback' || phase === 'landing' || phase === 'landed'
      ? 0
      : 1

  const legsOut = phase === 'landing' || phase === 'landed'
  const flameOn = phase === 'ignite' || phase === 'ascent' || phase === 'separation'
  const landingBurn = phase === 'landing'
  const shake = phase === 'ignite'

  return (
    <svg
      viewBox="0 0 260 300"
      className="h-[300px] w-full max-w-[260px]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="lx-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#C7D2E6" />
          <stop offset="0.5" stopColor="#F4F7FF" />
          <stop offset="1" stopColor="#9DA9C6" />
        </linearGradient>
        <linearGradient id="lx-flame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.35" stopColor="#FB923C" />
          <stop offset="1" stopColor="#F87171" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="lx-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#22D3EE" stopOpacity="0.5" />
          <stop offset="1" stopColor="#22D3EE" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* mar / linha do horizonte */}
      <rect x="0" y="252" width="260" height="48" fill="rgba(79,156,249,0.06)" />

      {/* Plataforma de lançamento (esquerda) */}
      <g>
        <rect x="6" y="248" width="120" height="10" rx="2" fill="#1b2438" />
        <rect x="14" y="240" width="6" height="16" fill="#28324a" />
        <rect x="112" y="240" width="6" height="16" fill="#28324a" />
        <rect x="60" y="212" width="4" height="40" fill="#28324a" />
      </g>

      {/* Droneship (direita) — destino do pouso */}
      <g>
        <rect x="150" y="250" width="104" height="12" rx="2" fill="#141c2e" />
        <rect
          x="150"
          y="250"
          width="104"
          height="12"
          rx="2"
          fill="none"
          stroke="rgba(79,156,249,0.35)"
          strokeWidth="1"
        />
        <circle cx="202" cy="256" r="7" fill="none" stroke="#4F9CF9" strokeWidth="1.4" />
        <text
          x="202"
          y="259"
          textAnchor="middle"
          fontSize="8"
          fill="#4F9CF9"
          fontFamily="Inter, sans-serif"
        >
          X
        </text>
      </g>

      {/* halo de pouso quando o booster toca */}
      <AnimatePresence>
        {phase === 'landed' && (
          <motion.ellipse
            cx="202"
            cy="252"
            rx="34"
            ry="12"
            fill="url(#lx-glow)"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
        )}
      </AnimatePresence>

      {/* ---- ESTÁGIO SUPERIOR (sobe e some rumo à órbita) ---- */}
      <motion.g
        initial={false}
        animate={{ y: upperY, opacity: upperOpacity }}
        transition={{
          y: { duration: phase === 'orbit' ? 1.1 : 1.4, ease: 'easeIn' },
          opacity: { duration: 0.6 },
        }}
      >
        <g transform="translate(46,0)">
          {/* nariz / coifa */}
          <path d="M18 150 Q26 132 34 150 Z" fill="#F4F7FF" />
          <rect x="18" y="150" width="16" height="42" rx="3" fill="url(#lx-body)" />
          <rect x="18" y="150" width="16" height="42" rx="3" fill="none" stroke="rgba(34,211,238,0.4)" strokeWidth="0.8" />
        </g>
      </motion.g>

      {/* rótulo "→ órbita" */}
      <AnimatePresence>
        {(phase === 'orbit' || phase === 'boostback' || phase === 'landing' || phase === 'landed') && (
          <motion.text
            x="78"
            y="26"
            textAnchor="middle"
            fontSize="12"
            fontFamily="Orbitron, sans-serif"
            fill="#22D3EE"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 26 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            {LANCAMENTOS.simulator.stageOrbit}
          </motion.text>
        )}
      </AnimatePresence>

      {/* ---- BOOSTER (1º estágio, reutilizável) ---- */}
      <motion.g
        initial={false}
        animate={{
          y: boosterY,
          x: boosterX,
          rotate: phase === 'boostback' ? 180 : 0,
          scale: shake ? [1, 1.01, 1] : 1,
        }}
        transition={{
          y: { duration: 1.3, ease: boosterDescending ? 'easeInOut' : 'easeOut' },
          x: { duration: 1.3, ease: 'easeInOut' },
          rotate: { duration: 0.8, ease: 'easeInOut' },
          scale: shake
            ? { duration: 0.12, repeat: Infinity, ease: 'linear' }
            : { duration: 0.3 },
        }}
        style={{ transformOrigin: '64px 226px' }}
      >
        <g transform="translate(46,0)">
          {/* corpo do booster */}
          <rect x="16" y="192" width="20" height="58" rx="3" fill="url(#lx-body)" />
          <rect x="16" y="192" width="20" height="58" rx="3" fill="none" stroke="rgba(79,156,249,0.45)" strokeWidth="0.8" />
          {/* faixa de reutilização */}
          <rect x="16" y="205" width="20" height="3" fill="#4F9CF9" opacity="0.8" />
          {/* grid fins */}
          <rect x="12" y="196" width="4" height="8" rx="1" fill="#28324a" />
          <rect x="36" y="196" width="4" height="8" rx="1" fill="#28324a" />

          {/* pernas de pouso */}
          <motion.line
            x1="18" y1="248" x2="8"
            initial={false}
            animate={{ y2: legsOut ? 262 : 250, x2: legsOut ? 6 : 16 }}
            transition={{ duration: 0.4 }}
            stroke="#9DA9C6"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <motion.line
            x1="34" y1="248" x2="44"
            initial={false}
            animate={{ y2: legsOut ? 262 : 250, x2: legsOut ? 46 : 36 }}
            transition={{ duration: 0.4 }}
            stroke="#9DA9C6"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* chama de subida */}
          <AnimatePresence>
            {flameOn && (
              <motion.path
                d="M20 250 L26 288 L32 250 Z"
                fill="url(#lx-flame)"
                initial={{ opacity: 0, scaleY: 0.4 }}
                animate={{ opacity: 1, scaleY: [1, 1.4, 1] }}
                exit={{ opacity: 0 }}
                transition={{
                  scaleY: { duration: 0.18, repeat: Infinity, ease: 'easeInOut' },
                  opacity: { duration: 0.2 },
                }}
                style={{ transformOrigin: '26px 250px' }}
              />
            )}
          </AnimatePresence>

          {/* queima de desaceleração no pouso */}
          <AnimatePresence>
            {landingBurn && (
              <motion.path
                d="M21 250 L26 274 L31 250 Z"
                fill="url(#lx-flame)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, scaleY: [1, 1.3, 1] }}
                exit={{ opacity: 0 }}
                transition={{
                  scaleY: { duration: 0.16, repeat: Infinity, ease: 'easeInOut' },
                }}
                style={{ transformOrigin: '26px 250px' }}
              />
            )}
          </AnimatePresence>
        </g>
      </motion.g>

      {/* "puff" de toque no droneship */}
      <AnimatePresence>
        {phase === 'landed' && (
          <>
            <motion.circle
              cx="190" cy="250" r="6" fill="#EDF1FB"
              initial={{ opacity: 0.7, scale: 0 }}
              animate={{ opacity: 0, scale: 3 }}
              transition={{ duration: 0.8 }}
            />
            <motion.circle
              cx="214" cy="250" r="6" fill="#EDF1FB"
              initial={{ opacity: 0.7, scale: 0 }}
              animate={{ opacity: 0, scale: 3 }}
              transition={{ duration: 0.9, delay: 0.05 }}
            />
          </>
        )}
      </AnimatePresence>
    </svg>
  )
}

// ---------------------------------------------------------------
// SEÇÃO
// ---------------------------------------------------------------
export default function Lancamentos() {
  const { stats, comparison, simulator } = LANCAMENTOS
  const maxComparison = Math.max(...comparison.map((c) => c.value))

  const [phase, setPhase] = useState('idle')
  const [starshipMeta, setStarshipMeta] = useState(false)
  const [cost, setCost] = useState(simulator.costReference.value)
  const timers = useRef([])
  const costAnim = useRef(null)

  const running = phase !== 'idle'
  const landed = phase === 'landed'

  function clearTimers() {
    timers.current.forEach((t) => clearTimeout(t))
    timers.current = []
    if (costAnim.current) {
      costAnim.current.stop()
      costAnim.current = null
    }
  }

  useEffect(() => () => clearTimers(), [])

  function launch() {
    clearTimers()
    setStarshipMeta(false)
    setPhase('idle')
    setCost(simulator.costReference.value)

    PHASE_TIMINGS.forEach(({ phase: p, at }) => {
      const id = setTimeout(() => {
        setPhase(p)
        // O custo despenca quando o booster pousa (fase "landing" -> "landed").
        if (p === 'landing') {
          costAnim.current = animate(simulator.costReference.value, simulator.costFalcon.value, {
            duration: 1.6,
            ease: [0.16, 1, 0.3, 1],
            onUpdate: (v) => setCost(v),
          })
        }
      }, at)
      timers.current.push(id)
    })
  }

  function reset() {
    clearTimers()
    setPhase('idle')
    setStarshipMeta(false)
    setCost(simulator.costReference.value)
  }

  function toggleStarship() {
    if (!landed) return
    const next = !starshipMeta
    setStarshipMeta(next)
    if (costAnim.current) costAnim.current.stop()
    if (next) {
      // Derruba para a meta Starship (< US$ 100/kg) — usamos 100 como alvo numérico.
      costAnim.current = animate(cost, 100, {
        duration: 1,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (v) => setCost(v),
      })
    } else {
      costAnim.current = animate(cost, simulator.costFalcon.value, {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (v) => setCost(v),
      })
    }
  }

  // Rótulo textual do contador de custo conforme o estado.
  const costState = useMemo(() => {
    if (starshipMeta && landed) {
      return {
        display: simulator.costStarship.display,
        label: simulator.costStarship.label,
        color: '#A78BFA',
        isMeta: true,
      }
    }
    if (landed) {
      return {
        display: null,
        label: simulator.costFalcon.label,
        color: '#34D399',
        isMeta: false,
      }
    }
    return {
      display: null,
      label: simulator.costReference.label,
      color: '#FB923C',
      isMeta: false,
    }
  }, [starshipMeta, landed, simulator])

  const phaseCaption = {
    idle: 'Pronto para lançar.',
    ignite: 'Ignição — Falcon 9 decola da plataforma.',
    ascent: 'Ascensão a caminho do apogeu.',
    separation: 'Separação de estágios.',
    orbit: 'Estágio superior segue para a órbita.',
    boostback: 'Boostback — o booster gira e retorna.',
    landing: 'Descida controlada e pernas de pouso abertas.',
    landed: 'Pouso no droneship. Propulsor recuperado.',
  }[phase]

  return (
    <SectionShell id="lancamentos" full={true} maxWidth="max-w-7xl">
      <SectionTitle kicker="LANÇAMENTOS · 2025" align="center">
        {LANCAMENTOS.title}
      </SectionTitle>

      {/* ---- Estatísticas de topo ---- */}
      <Reveal delay={0.05} y={26} className="mt-8">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {stats.map((s, i) => {
            const colors = ['#4F9CF9', '#22D3EE', '#A78BFA', '#34D399']
            const c = colors[i]
            return (
              <GlassCard key={s.label} glowColor={c} tilt className="p-4 sm:p-5">
                <div
                  className="font-display text-2xl sm:text-3xl"
                  style={{ color: c }}
                >
                  {i === 1 && <CountUp value={s.value} prefix="~" suffix="%" />}
                  {i === 2 && <CountUp value={s.value} suffix="%" />}
                  {i === 3 && <CountUp value={s.value} decimals={2} suffix="%" />}
                  {i === 0 && <CountUp value={s.value} />}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-muted">{s.label}</div>
              </GlassCard>
            )
          })}
        </div>
      </Reveal>

      <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:gap-8">
        {/* ---- ESQUERDA: barras de comparação ---- */}
        <Reveal delay={0.1} y={28}>
          <GlassCard glowColor="#4F9CF9" tilt={false} className="h-full p-6 sm:p-7">
            <h3 className="font-display text-lg text-ink">
              Lançamentos orbitais por operador
            </h3>
            <p className="mt-1 text-xs text-muted">
              A SpaceX sozinha supera todos os outros — folgado.
            </p>
            <div className="mt-6 space-y-4">
              {comparison.map((item, i) => (
                <ComparisonBar
                  key={item.name}
                  item={item}
                  max={maxComparison}
                  delay={0.15 + i * 0.12}
                />
              ))}
            </div>
            <div className="mt-6 rounded-lg border border-[#4F9CF9]/25 bg-[#4F9CF9]/[0.06] px-4 py-3 text-xs sm:text-sm text-muted">
              Reutilização = a vantagem de custo central da SpaceX. Mais voos, o
              mesmo propulsor, custo por lançamento cada vez menor.
            </div>
          </GlassCard>
        </Reveal>

        {/* ---- DIREITA: simulador ---- */}
        <Reveal delay={0.15} y={28}>
          <GlassCard glowColor="#22D3EE" tilt={false} className="h-full p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-lg text-ink text-glow-cyan">
                Simulador de Reutilização
              </h3>
              <span className="rounded-full border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#22D3EE]">
                {simulator.reuseBadge}
              </span>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              {/* Palco de lançamento */}
              <div className="flex flex-col items-center">
                <div className="relative flex w-full justify-center overflow-hidden rounded-xl border border-white/10 bg-[#05070F]/60">
                  <LaunchStage phase={phase} />
                </div>
                <p className="mt-3 h-8 text-center text-xs text-muted">
                  {phaseCaption}
                </p>
              </div>

              {/* Painel: contador de custo + controles */}
              <div className="flex flex-col">
                <div className="text-[11px] uppercase tracking-wider text-muted">
                  {simulator.counterLabel}
                </div>

                <div className="mt-2 min-h-[64px]">
                  {costState.isMeta ? (
                    <div
                      className="font-display text-3xl sm:text-4xl text-glow"
                      style={{ color: costState.color }}
                    >
                      {simulator.costStarship.display}
                    </div>
                  ) : (
                    <div
                      className="font-display text-3xl sm:text-4xl transition-colors"
                      style={{ color: costState.color }}
                    >
                      US$ {formatBRL(cost)}
                      <span className="text-base sm:text-lg text-muted">/kg</span>
                    </div>
                  )}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={costState.label}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.35 }}
                      className="mt-1 text-sm"
                      style={{ color: costState.color }}
                    >
                      {costState.label}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* barra visual do custo (log-ish, só ilustrativa da queda) */}
                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/[0.05]">
                  <motion.div
                    className="h-full rounded-full"
                    animate={{
                      width: `${Math.max(
                        3,
                        (Math.min(cost, simulator.costReference.value) /
                          simulator.costReference.value) *
                          100
                      )}%`,
                      backgroundColor: costState.color,
                    }}
                    transition={{ duration: 0.4 }}
                  />
                </div>

                <div className="mt-auto space-y-3 pt-5">
                  {/* Botões */}
                  <div className="flex flex-wrap gap-3">
                    <motion.button
                      type="button"
                      onClick={launch}
                      disabled={running}
                      whileTap={{ scale: 0.95 }}
                      className={`flex-1 rounded-xl px-4 py-3 font-display text-sm font-semibold tracking-wide transition ${
                        running
                          ? 'cursor-not-allowed border border-white/10 bg-white/5 text-muted'
                          : 'text-[#05070F]'
                      }`}
                      style={
                        running
                          ? undefined
                          : {
                              background:
                                'linear-gradient(90deg,#22D3EE 0%,#4F9CF9 100%)',
                              boxShadow: '0 0 24px -4px rgba(34,211,238,0.7)',
                            }
                      }
                    >
                      {simulator.launchLabel}
                    </motion.button>
                    <motion.button
                      type="button"
                      onClick={reset}
                      whileTap={{ scale: 0.95 }}
                      className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 font-display text-sm text-ink transition hover:border-white/30"
                    >
                      {simulator.repeatLabel}
                    </motion.button>
                  </div>

                  {/* Toggle meta Starship */}
                  <button
                    type="button"
                    onClick={toggleStarship}
                    disabled={!landed}
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left text-xs transition ${
                      landed
                        ? 'border-[#A78BFA]/40 bg-[#A78BFA]/[0.08] text-ink hover:border-[#A78BFA]/70'
                        : 'cursor-not-allowed border-white/10 bg-white/[0.03] text-muted'
                    }`}
                  >
                    <span>{simulator.starshipToggle}</span>
                    <span
                      className={`relative h-5 w-9 shrink-0 rounded-full transition ${
                        starshipMeta && landed ? 'bg-[#A78BFA]' : 'bg-white/15'
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${
                          starshipMeta && landed ? 'left-[18px]' : 'left-0.5'
                        }`}
                      />
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <p className="mt-5 border-t border-white/10 pt-4 text-xs text-muted">
              O propulsor pousa e voa de novo. É por isso que o custo por kg cai
              de US$ 54.500 (Ônibus Espacial) para US$ 2.720 — e a meta do
              Starship mira menos de US$ 100.
            </p>
          </GlassCard>
        </Reveal>
      </div>
    </SectionShell>
  )
}
