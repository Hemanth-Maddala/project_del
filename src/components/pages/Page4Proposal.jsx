import { useState, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Heart, Sparkles } from 'lucide-react'
import { proposalLeftImage, proposalRightImage } from '../../assets/images'

export default function Page4Proposal() {
  const [accepted, setAccepted] = useState(false)
  const [noPos, setNoPos] = useState(null)
  const noBtnRef = useRef(null)

  const moveNoButton = useCallback(() => {
    const padding = 60
    const btnWidth = noBtnRef.current?.offsetWidth ?? 100
    const btnHeight = noBtnRef.current?.offsetHeight ?? 44

    const maxX = window.innerWidth - btnWidth - padding
    const maxY = window.innerHeight - btnHeight - padding

    setNoPos({
      x: padding + Math.random() * Math.max(maxX - padding, 0),
      y: padding + Math.random() * Math.max(maxY - padding, 0),
    })
  }, [])

  const handleYes = () => {
    setAccepted(true)

    const duration = 3000
    const end = Date.now() + duration

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.6 },
        colors: ['#ff7a9e', '#c9a227', '#f5ebe0', '#9e4a58', '#ffffff'],
      })
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.6 },
        colors: ['#ff7a9e', '#c9a227', '#f5ebe0', '#9e4a58', '#ffffff'],
      })

      if (Date.now() < end) {
        requestAnimationFrame(frame)
      }
    }

    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#ff7a9e', '#c9a227', '#f5ebe0', '#9e4a58', '#ffffff'],
    })
    frame()
  }

  return (
    <div className="relative flex w-full max-w-6xl flex-col items-center px-1 text-center sm:px-4">
      <AnimatePresence mode="wait">
        {!accepted ? (
          <motion.div
            key="proposal"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center rounded-2xl border border-wine-600/30 bg-cream-light/95 px-5 py-10 shadow-xl shadow-black/30 sm:px-8 sm:py-12"
          >
            <Sparkles className="mb-4 h-10 w-10 text-gold" />

            <h1 className="font-script text-4xl leading-tight text-wine-900 sm:text-6xl md:text-7xl">
              Will you be with me forever?
            </h1>

            <p className="mt-4 max-w-md font-display text-base text-wine-600 sm:text-lg">
              Every heartbeat, every breath — it&apos;s all for you
            </p>

            <div className="relative mt-10 flex flex-wrap items-center justify-center gap-4 sm:mt-14 sm:gap-6">
              <motion.button
                type="button"
                onClick={handleYes}
                className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-rose-deep to-wine-800 px-8 py-3.5 text-xl font-medium text-cream-light shadow-lg shadow-black/40 sm:px-10 sm:py-4"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
              >
                <Heart className="h-6 w-6 fill-cream-light" />
                Yes
              </motion.button>

              <button
                ref={noBtnRef}
                type="button"
                onMouseEnter={moveNoButton}
                onTouchStart={moveNoButton}
                className={`z-50 rounded-full border-2 border-wine-600/30 bg-white px-8 py-3 text-lg text-wine-600 shadow-md ${
                  noPos ? 'fixed' : 'relative'
                }`}
                style={noPos ? { left: noPos.x, top: noPos.y } : undefined}
              >
                No
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="accepted"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="flex w-full flex-col items-center gap-8 lg:flex-row lg:items-stretch lg:justify-center lg:gap-6"
          >
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="hidden shrink-0 overflow-hidden rounded-2xl border-2 border-wine-600/50 bg-wine-950/10 shadow-2xl shadow-black/40 lg:block lg:w-52 xl:w-60"
            >
              <img
                src={proposalLeftImage}
                alt="Us"
                className="h-full min-h-[22rem] w-full object-contain"
              />
            </motion.div>

            <div className="flex max-w-lg flex-col items-center rounded-2xl border border-wine-600/30 bg-cream-light/95 px-6 py-10 shadow-xl shadow-black/30 sm:px-8 sm:py-12">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <Heart className="h-16 w-16 fill-rose-deep text-rose-deep sm:h-20 sm:w-20" />
              </motion.div>

              <h2 className="mt-6 font-script text-4xl text-wine-900 sm:text-5xl">
                Forever & Always
              </h2>

              <p className="mt-5 font-display text-lg leading-relaxed text-wine-700 sm:text-xl">
                You just made me the happiest person . I promise to love you, cherish you,
                and stand by your side through every sunrise and every storm. This is just
                the beginning of our forever story.
              </p>

              <p className="mt-5 font-script text-2xl text-rose-deep sm:text-3xl">
                I love you, My PAPA ♥
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="hidden shrink-0 overflow-hidden rounded-2xl border-2 border-wine-600/50 bg-wine-950/10 shadow-2xl shadow-black/40 lg:block lg:w-52 xl:w-60"
            >
              <img
                src={proposalRightImage}
                alt="Us"
                className="h-full min-h-[22rem] w-full object-contain"
              />
            </motion.div>

            {/* Mobile: show both images below card */}
            <div className="grid w-full max-w-lg grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
              <div className="flex-1 overflow-hidden rounded-2xl border-2 border-wine-600/50 shadow-xl">
                <img src={proposalLeftImage} alt="Us" className="h-[clamp(16rem,52vh,24rem)] w-full object-contain bg-wine-950/10" />
              </div>
              <div className="flex-1 overflow-hidden rounded-2xl border-2 border-wine-600/50 shadow-xl">
                <img src={proposalRightImage} alt="Us" className="h-[clamp(16rem,52vh,24rem)] w-full object-contain bg-wine-950/10" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
