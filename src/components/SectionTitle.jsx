import { motion } from 'framer-motion'

// Título de seção em Orbitron com brilho + kicker opcional em ciano.
export default function SectionTitle({ children, kicker, className = '', align = 'center' }) {
  const alignCls = align === 'center' ? 'text-center items-center' : 'text-left items-start'
  return (
    <div className={`flex flex-col ${alignCls} ${className}`}>
      {kicker && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-3 text-xs sm:text-sm font-semibold tracking-[0.3em] text-cyan uppercase"
          style={{ color: '#22D3EE' }}
        >
          {kicker}
        </motion.p>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 22, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-glow"
        style={{ color: '#EDF1FB' }}
      >
        {children}
      </motion.h2>
    </div>
  )
}
