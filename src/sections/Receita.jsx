import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionShell from '../components/SectionShell'
import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
import GlassCard from '../components/GlassCard'
import CountUp from '../components/CountUp'
import { RECEITA } from '../data'

// Geometria da rosca (doughnut) — SVG com traços que se desenham na viewport.
const R = 70 // raio do arco
const CIRC = 2 * Math.PI * R // circunferência total
const STROKE = 22 // espessura da fatia

// Constrói os segmentos acumulando o percentual anterior como rotação inicial.
function buildSlices(slices) {
  let acc = 0
  return slices.map((s) => {
    const start = acc
    acc += s.percent
    return { ...s, rotation: (start / 100) * 360 }
  })
}

export default function Receita() {
  const barsRef = useRef(null)
  const barsInView = useInView(barsRef, { once: true, margin: '-15% 0px' })

  const donutRef = useRef(null)
  const donutInView = useInView(donutRef, { once: true, margin: '-15% 0px' })

  const maxValue = Math.max(...RECEITA.bars.map((b) => b.value))
  const slices = buildSlices(RECEITA.doughnut)

  const barColor = (bar) => (bar.estimate ? '#22D3EE' : '#4F9CF9')

  return (
    <SectionShell id="numeros" full={true} maxWidth="max-w-7xl" className="">
      <SectionTitle kicker="RECEITA & CRESCIMENTO" align="center">
        {RECEITA.title}
      </SectionTitle>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-2 lg:gap-8">
        {/* ============== (a) GRÁFICO DE BARRAS ============== */}
        <Reveal delay={0.05} y={30} as="div" className="h-full">
          <GlassCard glowColor="#4F9CF9" tilt={false} className="flex h-full flex-col p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-lg tracking-wide text-ink text-glow sm:text-xl">
                  Receita anual
                </h3>
                <p className="mt-1 text-sm text-muted">Receita total por ano (US$ bilhões)</p>
              </div>
              {/* Chip de destaque */}
              <span className="glass inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-[#34D399] ring-1 ring-[#34D399]/30 sm:text-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#34D399] animate-pulse-glow" />
                {RECEITA.callout}
              </span>
            </div>

            {/* Área das barras */}
            <div
              ref={barsRef}
              className="mt-8 flex flex-1 items-end justify-around gap-3 sm:gap-6"
              style={{ minHeight: 280 }}
            >
              {RECEITA.bars.map((bar, i) => {
                const heightPct = (bar.value / maxValue) * 100
                const color = barColor(bar)
                return (
                  <div
                    key={bar.label}
                    className="flex h-full min-w-0 flex-1 flex-col items-center justify-end"
                  >
                    {/* Valor animado no topo */}
                    <div className="mb-3 text-center">
                      <span
                        className="font-display block text-base font-bold leading-none sm:text-xl"
                        style={{ color, textShadow: `0 0 18px ${color}66` }}
                      >
                        <CountUp
                          value={bar.value}
                          decimals={1}
                          prefix="US$ "
                          suffix=" bi"
                        />
                      </span>
                    </div>

                    {/* Trilho + barra */}
                    <div className="relative flex w-full max-w-[90px] flex-1 items-end justify-center">
                      <motion.div
                        className="relative w-full overflow-hidden rounded-t-xl"
                        style={{
                          background: `linear-gradient(180deg, ${color} 0%, ${color}CC 45%, ${color}55 100%)`,
                          boxShadow: `0 0 30px ${color}55, inset 0 1px 0 ${color}`,
                          transformOrigin: 'bottom',
                        }}
                        initial={{ height: '0%' }}
                        animate={barsInView ? { height: `${heightPct}%` } : { height: '0%' }}
                        transition={{
                          duration: 1.3,
                          delay: 0.15 + i * 0.18,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        {/* Brilho superior */}
                        <span
                          className="absolute inset-x-0 top-0 h-8 rounded-t-xl"
                          style={{
                            background: `linear-gradient(180deg, #ffffff55 0%, transparent 100%)`,
                          }}
                        />
                        {/* Selo de estimativa (2026E) */}
                        {bar.estimate && (
                          <motion.span
                            className="font-display absolute left-1/2 top-3 -translate-x-1/2 rounded-full bg-[#05070F]/70 px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#22D3EE] ring-1 ring-[#22D3EE]/40"
                            initial={{ opacity: 0 }}
                            animate={barsInView ? { opacity: 1 } : { opacity: 0 }}
                            transition={{ delay: 0.9 + i * 0.18, duration: 0.5 }}
                          >
                            EST.
                          </motion.span>
                        )}
                      </motion.div>
                    </div>

                    {/* Rótulo do ano */}
                    <div className="mt-3 flex flex-col items-center">
                      <span
                        className="font-display text-sm font-semibold tracking-wide sm:text-base"
                        style={{ color: bar.estimate ? '#22D3EE' : '#EDF1FB' }}
                      >
                        {bar.label}
                        {bar.estimate && <sup className="ml-0.5 text-[#22D3EE]">*</sup>}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Legenda do asterisco */}
            <p className="mt-5 text-center text-xs text-muted">
              <span className="text-[#22D3EE]">*</span> 2026E = estimativa
            </p>
          </GlassCard>
        </Reveal>

        {/* ============== (b) DOUGHNUT (ROSCA) ============== */}
        <Reveal delay={0.15} y={30} as="div" className="h-full">
          <GlassCard glowColor="#FB923C" tilt={false} className="flex h-full flex-col p-6 sm:p-8">
            <div>
              <h3 className="font-display text-lg tracking-wide text-ink text-glow sm:text-xl">
                Composição da receita
              </h3>
              <p className="mt-1 text-sm text-muted">Participação por segmento em 2025</p>
            </div>

            <div className="mt-6 flex flex-1 flex-col items-center justify-center gap-8 sm:flex-row sm:gap-4">
              {/* Rosca SVG */}
              <div ref={donutRef} className="relative shrink-0">
                <svg
                  viewBox="0 0 200 200"
                  className="h-52 w-52 -rotate-90 sm:h-56 sm:w-56"
                  style={{ overflow: 'visible' }}
                >
                  {/* Trilho de fundo */}
                  <circle
                    cx="100"
                    cy="100"
                    r={R}
                    fill="none"
                    stroke="#4F9CF9"
                    strokeOpacity="0.08"
                    strokeWidth={STROKE}
                  />
                  {slices.map((s, i) => {
                    const len = (s.percent / 100) * CIRC
                    return (
                      <motion.circle
                        key={s.label}
                        cx="100"
                        cy="100"
                        r={R}
                        fill="none"
                        stroke={s.color}
                        strokeWidth={STROKE}
                        strokeLinecap="butt"
                        strokeDasharray={`${len} ${CIRC - len}`}
                        transform={`rotate(${s.rotation} 100 100)`}
                        style={{ filter: `drop-shadow(0 0 6px ${s.color}88)` }}
                        initial={{ strokeDashoffset: len }}
                        animate={donutInView ? { strokeDashoffset: 0 } : { strokeDashoffset: len }}
                        transition={{
                          duration: 1.1,
                          delay: 0.2 + i * 0.35,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      />
                    )
                  })}
                </svg>

                {/* Rótulo central */}
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={
                      donutInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }
                    }
                    transition={{ delay: 0.7, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="text-center"
                  >
                    <span className="block text-[11px] uppercase tracking-[0.2em] text-muted">
                      Receita 2025
                    </span>
                    <span className="font-display mt-1 block text-xl font-bold text-ink text-glow-cyan sm:text-2xl">
                      {RECEITA.doughnutCenter}
                    </span>
                  </motion.div>
                </div>
              </div>

              {/* Legenda das fatias */}
              <ul className="flex w-full max-w-[220px] flex-col gap-3">
                {slices.map((s, i) => (
                  <motion.li
                    key={s.label}
                    initial={{ opacity: 0, x: 16 }}
                    animate={donutInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
                    transition={{ delay: 0.5 + i * 0.35, duration: 0.5 }}
                    className="glass flex items-center justify-between rounded-xl px-3.5 py-2.5"
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{ background: s.color, boxShadow: `0 0 10px ${s.color}` }}
                      />
                      <span className="text-sm font-medium text-ink">{s.label}</span>
                    </span>
                    <span
                      className="font-display text-base font-bold"
                      style={{ color: s.color }}
                    >
                      {s.percent}%
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </GlassCard>
        </Reveal>
      </div>

      {/* ============== FAIXA DE NOTA (largura total) ============== */}
      <Reveal delay={0.2} y={24} as="div" className="mt-6 lg:mt-8">
        <div className="glass-strong flex items-center gap-4 rounded-2xl px-5 py-4 sm:px-7 sm:py-5">
          <span
            className="hidden h-10 w-1 shrink-0 rounded-full sm:block animate-pulse-glow"
            style={{ background: 'linear-gradient(180deg, #4F9CF9, #22D3EE)' }}
          />
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            <span className="font-display font-semibold text-[#4F9CF9]">Starlink é o motor:</span>{' '}
            61% da receita e{' '}
            <span className="font-semibold text-ink">US$ 4,4 bi de lucro operacional.</span>
          </p>
        </div>
      </Reveal>
    </SectionShell>
  )
}
