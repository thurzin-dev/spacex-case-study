import { AnimatePresence, motion } from 'framer-motion'

// Dica discreta no canto inferior esquerdo, some após a primeira navegação.
export default function PresentationHint({ hidden }) {
  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="glass fixed bottom-5 left-5 z-40 hidden items-center gap-2 rounded-full px-4 py-2 text-sm sm:flex"
          style={{ color: '#9DA9C6' }}
        >
          <span className="font-display" style={{ color: '#22D3EE' }}>◀ ▶</span>
          para navegar
        </motion.div>
      )}
    </AnimatePresence>
  )
}
