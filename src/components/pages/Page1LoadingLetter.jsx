import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cake, Heart, Sparkles } from 'lucide-react'

export default function Page1LoadingLetter({ onNext }) {
  const [progress, setProgress] = useState(0)
  const [complete, setComplete] = useState(false)

  useEffect(() => {
    const duration = 3500
    const start = Date.now()

    const tick = () => {
      const elapsed = Date.now() - start
      const next = Math.min(100, Math.round((elapsed / duration) * 100))
      setProgress(next)

      if (next < 100) {
        requestAnimationFrame(tick)
      } else {
        setTimeout(() => setComplete(true), 400)
      }
    }

    requestAnimationFrame(tick)
  }, [])

  return (
    <div className="flex w-full max-w-lg flex-col items-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-10"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          className="relative inline-block"
        >
          <Cake className="h-20 w-20 text-gold-light drop-shadow-lg" />
          <Heart className="absolute -top-1 -right-2 h-6 w-6 fill-blush-400 text-blush-400" />
        </motion.div>
        <p className="mt-4 font-script text-3xl text-cream">Preparing something special for you PAPA...</p>
        <p className="mt-1 font-display text-sm tracking-widest text-rose-soft uppercase">
          Pure Love
        </p>
      </motion.div>

      <div className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-rose-deep/30 bg-gradient-to-br from-cream-light via-cream to-blush-50/40 p-6 shadow-xl shadow-black/40">
        <Heart className="absolute top-3 right-3 h-4 w-4 fill-blush-300/40 text-blush-300/40" />
        <Heart className="absolute bottom-3 left-3 h-3 w-3 fill-rose-soft/30 text-rose-soft/30" />

        <div className="mb-3 flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-display text-sm text-wine-800">
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            Loading your surprise
          </span>
          <span className="font-display text-sm font-semibold text-rose-deep">{progress}%</span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-wine-900/10 shadow-inner">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-wine-800 via-rose-deep to-blush-400"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>

        <div className="mt-2 flex justify-between">
          {[0, 25, 50, 75, 100].map((mark) => (
            <span
              key={mark}
              className={`text-xs transition-colors ${
                progress >= mark ? 'text-rose-deep' : 'text-wine-600/40'
              }`}
            >
              {mark}%
            </span>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {complete && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="mt-14 flex flex-col items-center"
          >
            <motion.button
              type="button"
              onClick={onNext}
              className="group relative cursor-pointer outline-none"
              whileHover={{ scale: 1.06, y: -4 }}
              whileTap={{ scale: 0.97 }}
            >
              <div
                className="relative rounded-sm transition-transform"
                style={{ animation: 'letter-glow 2.5s ease-in-out infinite' }}
              >
                {/* Envelope body */}
                <div className="relative h-52 w-72 overflow-hidden rounded-sm border border-rose-deep/25 bg-gradient-to-br from-cream-light via-blush-50 to-cream shadow-inner sm:h-56 sm:w-80">
                  {/* Envelope flap */}
                  <div
                    className="absolute top-0 left-0 h-[52%] w-full bg-gradient-to-b from-blush-200/70 to-blush-100/40"
                    style={{ clipPath: 'polygon(0 0, 50% 100%, 100% 0)' }}
                  />

                  {/* Inner letter peek */}
                  <div className="absolute top-14 right-5 left-5 h-32 rounded-sm border border-rose-deep/15 bg-white/95 shadow-md sm:top-16">
                    <div className="flex h-full flex-col items-center justify-center gap-2 px-4">
                      <span className="font-script text-2xl text-rose-deep sm:text-3xl">Pure Love</span>
                      <div className="flex gap-1">
                        <Heart className="h-3 w-3 fill-blush-400 text-blush-400" />
                        <Heart className="h-4 w-4 fill-rose-deep text-rose-deep" />
                        <Heart className="h-3 w-3 fill-blush-400 text-blush-400" />
                      </div>
                      <div className="mt-1 h-px w-3/4 bg-gradient-to-r from-transparent via-rose-deep/30 to-transparent" />
                      <p className="font-display text-[10px] tracking-widest text-wine-600 uppercase sm:text-xs">
                        A letter for you PAPA
                      </p>
                    </div>
                  </div>

                  {/* Bottom fold lines */}
                  <div className="absolute right-0 bottom-0 left-0 h-px bg-rose-deep/15" />
                </div>

                {/* Wax seal */}
                <motion.div
                  className="absolute -bottom-5 left-1/2 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full border-4 border-rose-deep/30 bg-gradient-to-br from-rose-deep to-wine-900 shadow-lg"
                  style={{ animation: 'seal-pulse 2s ease-in-out infinite' }}
                >
                  <Heart className="h-7 w-7 fill-cream-light text-cream-light" />
                </motion.div>

                {/* Corner sparkles */}
                <Sparkles className="absolute -top-2 -left-2 h-5 w-5 text-gold-light opacity-80" />
                <Sparkles className="absolute -right-2 -bottom-8 h-4 w-4 text-blush-400 opacity-70" />
              </div>
            </motion.button>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-12 max-w-sm font-script text-2xl leading-relaxed text-cream sm:text-3xl"
            >
              There is a surprise for you in this letter...
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="mt-4 flex items-center gap-2"
            >
              <Heart className="h-4 w-4 fill-blush-400 text-blush-400" />
              <p className="font-display text-sm text-rose-soft">
                Tap the letter to open it
              </p>
              <Heart className="h-4 w-4 fill-blush-400 text-blush-400" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}