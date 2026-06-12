import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function KenBurnsSlideshow({ images, className = '' }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length)
    }, 3500)
    return () => clearInterval(timer)
  }, [images.length])

  return (
    <div className={`relative overflow-hidden bg-wine-950/20 ${className}`}>
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <motion.img
            src={images[current]}
            alt={`Photo ${current + 1}`}
            className="max-h-full max-w-full object-contain"
            initial={{ opacity: 0.92 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 3.5, ease: 'linear' }}
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-wine-950/50 via-transparent to-rose-deep/10" />

      <div className="absolute bottom-3 left-0 flex w-full justify-center gap-1.5">
        {images.map((_, i) => (
          <div
            key={i}
            className={`h-1 rounded-full transition-all ${
              i === current ? 'w-5 bg-blush-400' : 'w-1.5 bg-cream/40'
            }`}
          />
        ))}
      </div>
    </div>
  )
}