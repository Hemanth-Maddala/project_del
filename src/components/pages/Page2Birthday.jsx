import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cake, ChevronLeft, ChevronRight } from 'lucide-react'
import NextButton from '../NextButton'
import TimeSinceMet from '../TimeSinceMet'
import BirthdayBalloonOverlay from '../BirthdayBalloonOverlay'

import { birthdayImages } from '../../assets/images'

const GALLERY_IMAGES = birthdayImages

export default function Page2Birthday({ onNext }) {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrent((prev) => (prev + 1) % GALLERY_IMAGES.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const goTo = (index) => {
    setDirection(index > current ? 1 : -1)
    setCurrent(index)
  }

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.85,
      rotateY: dir > 0 ? 15 : -15,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
      zIndex: 2,
    },
    exit: (dir) => ({
      x: dir > 0 ? -300 : 300,
      opacity: 0,
      scale: 0.85,
      rotateY: dir > 0 ? -15 : 15,
      zIndex: 1,
    }),
  }

  return (
    <BirthdayBalloonOverlay>
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-1 pt-4 sm:px-4 sm:pt-8">
        {/* Wishing — centered top */}
        <header className="mb-10 w-full text-center">
          <Cake className="mx-auto mb-3 h-10 w-10 text-gold-light" />
          <h1 className="animate-shimmer font-display text-3xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Happy Birthday, My Love!
          </h1>
          <p className="mt-3 font-script text-xl text-rose-soft sm:text-2xl">
            Celebrating every beautiful moment with you
          </p>
        </header>

        {/* Gallery + Timer — equal columns, centered row */}
        <div className="grid w-full grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Image slideshow */}
          <div className="flex min-w-0 flex-col">
            <div
              className="relative min-h-[20rem] w-full flex-1 sm:min-h-[24rem] lg:min-h-[30rem]"
              style={{ perspective: '1200px' }}
            >
              <AnimatePresence custom={direction} mode="popLayout">
                <motion.div
                  key={current}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.7, ease: 'easeInOut' }}
                  className="absolute inset-0"
                >
                  <div className="flex h-full items-center justify-center overflow-hidden rounded-2xl border-2 border-wine-600/50 bg-wine-950/10 shadow-2xl shadow-black/40">
                    <img
                      src={GALLERY_IMAGES[current]}
                      alt={`Memory ${current + 1}`}
                      className="max-h-full max-w-full object-contain"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-wine-950/60 via-transparent to-transparent" />
                  </div>
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={() => goTo((current - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length)}
                className="absolute top-1/2 left-2 z-10 -translate-y-1/2 rounded-full bg-wine-800/80 p-2 shadow-md backdrop-blur-sm transition hover:bg-wine-700"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-5 w-5 text-cream" />
              </button>
              <button
                type="button"
                onClick={() => goTo((current + 1) % GALLERY_IMAGES.length)}
                className="absolute top-1/2 right-2 z-10 -translate-y-1/2 rounded-full bg-wine-800/80 p-2 shadow-md backdrop-blur-sm transition hover:bg-wine-700"
                aria-label="Next photo"
              >
                <ChevronRight className="h-5 w-5 text-cream" />
              </button>
            </div>

            <div className="mt-4 flex justify-center gap-2">
              {GALLERY_IMAGES.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    i === current ? 'w-8 bg-blush-400' : 'w-2.5 bg-wine-600'
                  }`}
                  aria-label={`Go to photo ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Timer — matches gallery column height */}
          <div className="flex min-w-0 items-stretch">
            <TimeSinceMet />
          </div>
        </div>

        <NextButton onClick={onNext} />
      </div>
    </BirthdayBalloonOverlay>
  )
}
