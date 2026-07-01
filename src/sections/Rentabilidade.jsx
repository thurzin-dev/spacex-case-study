import { useReducedMotion } from 'framer-motion'
import SectionShell from '../components/SectionShell'
import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
import GlassCard from '../components/GlassCard'
import CountUp from '../components/CountUp'
import { RENTABILIDADE } from '../data'

export default function Rentabilidade() {
  const reduce = useReducedMotion()

  return (
    <SectionShell id="rentabilidade" full={true} maxWidth="max-w-7xl" className="">
      <SectionTitle kicker="RENTABILIDADE" align="center">
        {RENTABILIDADE.title}
      </SectionTitle>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* ----- Coluna dos dois painéis contrastantes ----- */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
          {/* Painel VERDE — pulso suave */}
          <Reveal delay={0.05} y={28} as="div">
            <GlassCard
              glowColor="#34D399"
              tilt
              className={`relative flex h-full flex-col justify-between overflow-hidden p-7 ${
                reduce ? '' : 'animate-pulse-glow'
              }`}
            >
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl"
                style={{ background: 'radial-gradient(circle, rgba(52,211,153,0.28), transparent 70%)' }}
                aria-hidden="true"
              />
              <div className="relative flex items-center gap-2">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ background: '#34D399', boxShadow: '0 0 12px #34D399' }}
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#34D399]">
                  Caixa positivo
                </span>
              </div>

              <div className="relative mt-6">
                <div className="font-display text-4xl font-extrabold leading-none text-[#34D399] text-glow sm:text-5xl">
                  <CountUp value={6.58} decimals={2} prefix="+ US$ " suffix=" bi" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {RENTABILIDADE.positive.label}
                </p>
              </div>
            </GlassCard>
          </Reveal>

          {/* Painel VERMELHO */}
          <Reveal delay={0.15} y={28} as="div">
            <GlassCard
              glowColor="#F87171"
              tilt
              className="relative flex h-full flex-col justify-between overflow-hidden p-7"
            >
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl"
                style={{ background: 'radial-gradient(circle, rgba(248,113,113,0.24), transparent 70%)' }}
                aria-hidden="true"
              />
              <div className="relative flex items-center gap-2">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ background: '#F87171', boxShadow: '0 0 12px #F87171' }}
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F87171]">
                  Contábil (GAAP)
                </span>
              </div>

              <div className="relative mt-6">
                <div className="font-display text-4xl font-extrabold leading-none text-[#F87171] sm:text-5xl">
                  <CountUp value={4.94} decimals={2} prefix="– US$ " suffix=" bi" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {RENTABILIDADE.negative.label}
                </p>
              </div>
            </GlassCard>
          </Reveal>
        </div>

        {/* ----- Card de razões com bullets em sequência ----- */}
        <Reveal delay={0.25} y={28} as="div" className="lg:col-span-5">
          <GlassCard glowColor="#4F9CF9" tilt className="h-full p-7">
            <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
              {RENTABILIDADE.reasonsTitle}
            </h3>

            <ul className="mt-6 space-y-4">
              {RENTABILIDADE.reasons.map((reason, i) => (
                <Reveal
                  key={reason}
                  as="li"
                  delay={0.35 + i * 0.14}
                  y={16}
                  className="flex items-start gap-3"
                >
                  <span
                    className="mt-1.5 inline-block h-2 w-2 shrink-0 rounded-full"
                    style={{ background: '#4F9CF9', boxShadow: '0 0 10px #4F9CF9' }}
                    aria-hidden="true"
                  />
                  <span className="text-sm leading-relaxed text-ink/90">{reason}</span>
                </Reveal>
              ))}
            </ul>
          </GlassCard>
        </Reveal>
      </div>

      {/* ----- Rodapé em itálico ----- */}
      <Reveal delay={0.5} y={20} as="div" className="mt-10 text-center">
        <p className="text-sm italic text-muted sm:text-base">
          {RENTABILIDADE.footnote}
        </p>
      </Reveal>
    </SectionShell>
  )
}
