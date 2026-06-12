import { motion, AnimatePresence } from 'framer-motion'

const variants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
}

export default function PageTransition({ stepKey, children }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={stepKey}
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="flex w-full min-w-0 flex-col items-center"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
