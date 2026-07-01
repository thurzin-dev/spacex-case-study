import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FOOTER } from '../data'

// ---------- SEÇÃO 11 — FOOTER / FONTES ----------
// Rodapé discreto: nota metodológica, lista de fontes e linha acadêmica.
// Fundo transparente (starfield é global). Texto pequeno em text-muted.
export default function Footer() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })

  // Divide a string de fontes (separada por " · ") em chips individuais.
  const fontes = FOOTER.fontes.split(' · ').map((f) => f.trim())

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.03, delayChildren: 0.15 },
    },
  }
  const chip = {
    hidden: { opacity: 0, y: 8 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <footer
      id="fontes"
      ref={ref}
      className="snap-section relative w-full px-5 sm:px-8 lg:px-16 py-16"
    >
      <div className="relative z-10 mx-auto w-full max-w-5xl">
        {/* Linha luminosa de topo */}
        <motion.div
          aria-hidden
          initial={{ scaleX: 0, opacity: 0 }}
          animate={inView ? { scaleX: 1, opacity: 1 } : {}}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto h-px w-full origin-center"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(79,156,249,0.55) 35%, rgba(34,211,238,0.65) 50%, rgba(79,156,249,0.55) 65%, transparent 100%)',
          }}
        />

        {/* Wordmark */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex items-center justify-center gap-3"
        >
          <span
            className="font-display text-2xl tracking-[0.18em] text-ink sm:text-3xl"
            style={{ letterSpacing: '0.16em' }}
          >
            Space<span className="text-[#4F9CF9] text-glow">X</span>
          </span>
        </motion.div>

        {/* Nota metodológica */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-muted sm:text-sm"
        >
          {FOOTER.nota}
        </motion.p>

        {/* Rótulo Fontes */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-10 flex items-center justify-center gap-3"
        >
          <span className="h-px w-8 bg-white/10" aria-hidden />
          <span className="font-display text-[0.65rem] uppercase tracking-[0.32em] text-muted">
            Fontes
          </span>
          <span className="h-px w-8 bg-white/10" aria-hidden />
        </motion.div>

        {/* Chips de fontes */}
        <motion.ul
          variants={container}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="mx-auto mt-5 flex max-w-4xl flex-wrap items-center justify-center gap-2"
        >
          {fontes.map((fonte) => (
            <motion.li
              key={fonte}
              variants={chip}
              className="glass rounded-full border border-white/5 px-3 py-1.5 text-[0.7rem] leading-none text-muted transition-colors duration-300 hover:border-[#4F9CF9]/40 hover:text-ink sm:text-xs"
            >
              {fonte}
            </motion.li>
          ))}
        </motion.ul>

        {/* Linha acadêmica */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 text-center text-[0.7rem] tracking-wide text-muted/80 sm:text-xs"
        >
          {FOOTER.academic}
        </motion.p>
      </div>
    </footer>
  )
}
