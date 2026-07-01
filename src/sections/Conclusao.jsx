import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import SectionShell from '../components/SectionShell'
import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
import GlassCard from '../components/GlassCard'
import { CONCLUSAO } from '../data'

// Cores por card para o brilho neon (azul, âmbar, vermelho, verde).
const CARD_GLOWS = ['#4F9CF9', '#FB923C', '#F87171', '#34D399']

export default function Conclusao() {
  const reduce = useReducedMotion()

  // Estrelinhas decorativas ao redor do foguete/estrela final (posições fixas).
  const sparkles = useMemo(
    () => [
      { x: '18%', y: '22%', s: 2, d: 0 },
      { x: '30%', y: '58%', s: 1.5, d: 0.6 },
      { x: '46%', y: '14%', s: 2.5, d: 1.1 },
      { x: '62%', y: '40%', s: 1.5, d: 0.3 },
      { x: '74%', y: '20%', s: 2, d: 0.9 },
      { x: '82%', y: '62%', s: 1.5, d: 1.4 },
      { x: '10%', y: '48%', s: 1.5, d: 1.7 },
      { x: '90%', y: '34%', s: 2, d: 0.5 },
    ],
    []
  )

  return (
    <SectionShell id="conclusao" full={true} maxWidth="max-w-7xl" className="">
      <SectionTitle kicker="CONCLUSÃO" align="center">
        {CONCLUSAO.title}
      </SectionTitle>

      {/* 4 cards que revelam em stagger */}
      <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CONCLUSAO.cards.map((card, i) => {
          const glow = CARD_GLOWS[i % CARD_GLOWS.length]
          return (
            <Reveal key={card.title} delay={0.12 + i * 0.12} y={30}>
              <GlassCard glowColor={glow} tilt className="h-full p-6">
                <div
                  className="mb-4 flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold font-display"
                  style={{
                    color: glow,
                    background: `${glow}1F`,
                    boxShadow: `0 0 22px -6px ${glow}`,
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3
                  className="font-display text-lg font-bold leading-tight"
                  style={{ color: glow }}
                >
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{card.text}</p>
                <div
                  className="mt-5 h-px w-full"
                  style={{
                    background: `linear-gradient(90deg, ${glow}00, ${glow}88, ${glow}00)`,
                  }}
                />
              </GlassCard>
            </Reveal>
          )
        })}
      </div>

      {/* Cena final: foguete sobe e vira estrela + frase de fechamento */}
      <Reveal delay={0.2} y={40} className="mt-20">
        <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center">
          {/* Palco do voo */}
          <div className="relative h-[320px] w-full overflow-hidden sm:h-[380px]">
            {/* Estrelinhas cintilando */}
            {!reduce &&
              sparkles.map((sp, i) => (
                <motion.span
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    left: sp.x,
                    top: sp.y,
                    width: sp.s,
                    height: sp.s,
                    background: '#EDF1FB',
                    boxShadow: '0 0 6px 1px rgba(237,241,251,0.8)',
                  }}
                  animate={{ opacity: [0.15, 1, 0.15], scale: [0.8, 1.3, 0.8] }}
                  transition={{
                    duration: 2.6,
                    delay: sp.d,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}

            {/* Brilho no ponto onde o foguete vira estrela */}
            <motion.div
              className="pointer-events-none absolute left-1/2 top-[8%] -translate-x-1/2"
              initial={{ opacity: 0, scale: 0.4 }}
              whileInView={{ opacity: [0, 0, 1, 0.7], scale: [0.4, 0.4, 1.6, 1] }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 3, ease: 'easeInOut', times: [0, 0.55, 0.82, 1] }}
            >
              <div
                className="h-6 w-6 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, #EDF1FB 0%, #22D3EE 40%, rgba(79,156,249,0) 72%)',
                  boxShadow: '0 0 30px 8px rgba(34,211,238,0.55)',
                }}
              />
            </motion.div>

            {/* Estrela final (pisca depois que o foguete "chega") */}
            <motion.div
              className="absolute left-1/2 top-[8%] -translate-x-1/2"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: [0, 0, 1], scale: [0, 0, 1] }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 3.4, ease: 'easeOut', times: [0, 0.8, 1] }}
            >
              <motion.svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                animate={reduce ? {} : { opacity: [0.6, 1, 0.6], scale: [0.9, 1.15, 0.9] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 3.2 }}
                style={{ filter: 'drop-shadow(0 0 8px rgba(34,211,238,0.9))' }}
              >
                <path
                  d="M12 2l1.9 6.9L21 10l-6.2 3.1L13 21l-1-6.9L5 13l6.1-2.2L12 2z"
                  fill="#EDF1FB"
                />
              </motion.svg>
            </motion.div>

            {/* Foguete que sobe, encolhe e some virando estrela */}
            <motion.div
              className="absolute left-1/2 bottom-0 -translate-x-1/2"
              style={{ transformOrigin: 'center bottom' }}
              initial={{ y: 40, scale: 1, opacity: 0 }}
              whileInView={
                reduce
                  ? { y: 0, opacity: 1, scale: 1 }
                  : {
                      y: ['0%', '-30%', '-78%', '-92%'],
                      scale: [1, 0.7, 0.16, 0.02],
                      opacity: [0, 1, 1, 0],
                    }
              }
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={
                reduce
                  ? { duration: 0.6 }
                  : { duration: 3, ease: [0.42, 0, 0.4, 1], times: [0, 0.25, 0.85, 1] }
              }
            >
              {/* Rastro de chama */}
              {!reduce && (
                <motion.div
                  className="absolute left-1/2 top-full -translate-x-1/2"
                  animate={{ opacity: [0.9, 0.5, 0.9], scaleY: [1, 1.5, 1] }}
                  transition={{ duration: 0.28, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    width: 10,
                    height: 46,
                    transformOrigin: 'top center',
                    background:
                      'linear-gradient(to bottom, #FB923C 0%, #FBBF24 30%, rgba(251,146,60,0) 100%)',
                    filter: 'blur(2px)',
                    borderRadius: '0 0 50% 50%',
                  }}
                />
              )}

              {/* Corpo do foguete (SVG) */}
              <svg
                width="34"
                height="72"
                viewBox="0 0 34 72"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ filter: 'drop-shadow(0 0 12px rgba(79,156,249,0.55))' }}
              >
                <path
                  d="M17 1C24 9 27 20 27 34v20H7V34C7 20 10 9 17 1z"
                  fill="#EDF1FB"
                />
                <path d="M17 1C13 6 10 14 9 24h16C24 14 21 6 17 1z" fill="#4F9CF9" />
                <circle cx="17" cy="30" r="5" fill="#0A0E1A" />
                <circle cx="17" cy="30" r="3.2" fill="#22D3EE" />
                <path d="M7 42L1 58v6l6-8V42z" fill="#4F9CF9" />
                <path d="M27 42l6 16v6l-6-8V42z" fill="#4F9CF9" />
                <path d="M12 54h10l-2 10h-6l-2-10z" fill="#9DA9C6" />
              </svg>
            </motion.div>
          </div>

          {/* Frase grande centralizada com brilho */}
          <motion.p
            className="font-display mt-4 max-w-3xl text-center text-2xl font-bold leading-tight text-glow-cyan sm:text-4xl lg:text-5xl"
            style={{ color: '#EDF1FB' }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.9, delay: reduce ? 0 : 1.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {CONCLUSAO.closing}
          </motion.p>
        </div>
      </Reveal>
    </SectionShell>
  )
}
