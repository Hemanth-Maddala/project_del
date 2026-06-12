import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart } from 'lucide-react'
import NextButton from '../NextButton'
import { herGalleryImages } from '../../assets/images'

export default function Page2HerGallery({ onNext }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % herGalleryImages.length)
    }, 2800)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-1 text-center sm:px-4">
      <Heart className="mb-3 h-8 w-8 fill-blush-400 text-blush-400" />
      <h1 className="font-display text-3xl font-semibold leading-tight text-cream sm:text-5xl">
        LOVE OF MY LIFE - MINE♥
      </h1>
      <p className="mt-2 font-script text-xl text-rose-soft sm:text-2xl">
        A glimpse of my favourite person - PAPA♥
      </p>

      <div className="relative mt-8 h-[clamp(22rem,68vh,32rem)] w-full max-w-md sm:mt-10">
        <AnimatePresence mode="popLayout">
          {herGalleryImages.map((src, i) => {
            if (i !== current) return null
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, rotateY: 90, scale: 0.7 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, rotateY: -90, scale: 0.7 }}
                transition={{ duration: 0.7, ease: 'easeInOut' }}
                className="absolute inset-0"
                style={{ perspective: 1000, transformStyle: 'preserve-3d' }}
              >
                <div className="h-full -rotate-1 rounded-sm border-8 border-white bg-white p-2 shadow-2xl shadow-black/50 sm:-rotate-2">
                  <div className="flex h-[calc(100%-2rem)] items-center justify-center overflow-hidden bg-wine-950/10">
                    <motion.img
                      src={src}
                      alt={`Memory ${i + 1}`}
                      className="max-h-full max-w-full object-contain"
                      initial={{ opacity: 0.9 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 2.8, ease: 'easeOut' }}
                    />
                  </div>
                  <p className="mt-2 font-script text-lg text-wine-800">♥ You, Always</p>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {herGalleryImages.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all ${
              i === current ? 'w-8 bg-blush-400' : 'w-2 bg-wine-600'
            }`}
            aria-label={`Photo ${i + 1}`}
          />
        ))}
      </div>

      <NextButton onClick={onNext} />
    </div>
  )
}
