import { motion } from 'motion/react'
import type { ReactNode } from 'react'

/**
 * Route-level enter transition. Combined with AnimatePresence in App,
 * gives smooth page-to-page changes (mask wipe + fade).
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
  )
}
