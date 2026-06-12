import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const BALLOONS = [
  { id: 1, color: '#ff6b9d', left: '5%', top: '6%', size: 72, delay: 0, message: 'Your Eyes 👀' },
  { id: 2, color: '#ffd700', left: '22%', top: '10%', size: 58, delay: 0.3, message: 'Your Smile ☺️' },
  { id: 3, color: '#a78bfa', left: '42%', top: '3%', size: 80, delay: 0.6, message: 'Your Laugh 😂' },
  { id: 4, color: '#60a5fa', left: '62%', top: '8%', size: 65, delay: 0.2, message: 'Your Hair' },
  { id: 5, color: '#f472b6', left: '82%', top: '5%', size: 70, delay: 0.5, message: 'Your Sweetest Moments and Paragraphs' },
  { id: 6, color: '#fb923c', left: '8%', top: '32%', size: 68, delay: 0.4, message: 'Your Voice' },
  { id: 7, color: '#34d399', left: '28%', top: '36%', size: 62, delay: 0.7, message: 'Your Love 💕' },
  { id: 8, color: '#e879f9', left: '52%', top: '32%', size: 90, delay: 0.1, message: 'Your Fragrance' },
  { id: 9, color: '#f87171', left: '76%', top: '34%', size: 60, delay: 0.9, message: 'Nick Names You Given To Me' },
  { id: 10, color: '#fbbf24', left: '90%', top: '28%', size: 66, delay: 0.35, message: 'Your Hugs 🫂' },
  { id: 11, color: '#818cf8', left: '12%', top: '58%', size: 74, delay: 0.55, message: 'Your Touch' },
  { id: 12, color: '#ff8fab', left: '44%', top: '55%', size: 58, delay: 0.25, message: 'Way Of Flirting With Me' },
  { id: 13, color: '#c084fc', left: '72%', top: '60%', size: 76, delay: 0.65, message: 'Makes Me Feel Comfortable' },
  { id: 14, color: '#c084fc', left: '69%', top: '40%', size: 56, delay: 0.45, message: 'Your Cuteness' },
  { id: 15, color: '#c084fc', left: '65%', top: '50%', size: 65, delay: 0.75, message: 'Your KISSES' },
  { id: 16, color: '#60a5fa', left: '52%', top: '18%', size: 55, delay: 0.12, message: 'Your Innocence' },
  { id: 17, color: '#f472b6', left: '92%', top: '15%', size: 75, delay: 0.15, message: 'Your Jokes' },
  { id: 18, color: '#ff6b9d', left: '15%', top: '16%', size: 62, delay: 0.55, message: 'Your Presence 👀' },
  { id: 19, color: '#ffd700', left: '24%', top: '19%', size: 78, delay: 0.23, message: 'Your Affection ☺️' },
]

function Balloon({ balloon, onPop }) {
  const { id, color, left, top, size, delay } = balloon

  const handlePop = (e) => {
    e.stopPropagation()
    const rect = e.currentTarget.getBoundingClientRect()
    onPop(id, rect.left + rect.width / 2, rect.top + rect.height / 3, balloon.message)
  }

  return (
    <motion.button
      type="button"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 2, opacity: 0, transition: { duration: 0.3 } }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, delay: delay * 0.1 }}
      onPointerDown={handlePop}
      onClick={handlePop}
      className="pointer-events-auto absolute z-50 cursor-pointer border-none bg-transparent p-0 outline-none"
      style={{ left, top, width: size, height: size * 1.4, touchAction: 'manipulation' }}
      aria-label="Pop balloon"
    >
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ repeat: Infinity, duration: 2.5 + delay, ease: 'easeInOut' }}
        className="relative h-full w-full"
      >
        <div
          className="relative mx-auto rounded-[50%] shadow-lg"
          style={{
            width: size,
            height: size * 1.15,
            background: `radial-gradient(circle at 35% 30%, rgba(255,255,255,0.6), ${color} 55%, ${color}cc)`,
          }}
        >
          <div
            className="absolute rounded-full bg-white/60"
            style={{ width: size * 0.2, height: size * 0.15, top: '16%', left: '20%' }}
          />
        </div>
        <div
          className="mx-auto w-0.5 bg-gray-400/70"
          style={{ height: size * 0.5, marginTop: -2 }}
        />
      </motion.div>
    </motion.button>
  )
}

function FallingMessage({ item, onDone }) {
  return (
    <motion.div
      initial={{ x: item.x, y: item.y, opacity: 0, scale: 0.6 }}
      animate={{
        x: item.x + item.drift,
        y: item.y + 220,
        opacity: [0, 1, 1, 0],
        scale: 1,
      }}
      transition={{ duration: 2.5, ease: 'easeIn', times: [0, 0.15, 0.7, 1] }}
      onAnimationComplete={onDone}
      className="pointer-events-none fixed z-[100] max-w-[220px] rounded-full border border-blush-300/50 bg-gradient-to-r from-cream-light/95 to-blush-50/95 px-4 py-2 shadow-lg shadow-black/30 backdrop-blur-sm"
      style={{ left: 0, top: 0, transform: 'translateX(-50%)' }}
    >
      <p className="text-center font-script text-base leading-snug text-rose-deep sm:text-lg">
        {item.message}
      </p>
    </motion.div>
  )
}

export default function BirthdayBalloonOverlay({ children }) {
  const [popped, setPopped] = useState(new Set())
  const [messages, setMessages] = useState([])
  const [revealed, setRevealed] = useState(false)

  const handlePop = useCallback((id, x, y, message) => {
    setPopped((prev) => {
      if (prev.has(id)) return prev
      const next = new Set(prev)
      next.add(id)
      if (next.size === BALLOONS.length) {
        setTimeout(() => setRevealed(true), 500)
      }
      return next
    })

    setMessages((prev) => [
      ...prev,
      {
        id: `msg-${id}-${Date.now()}`,
        x,
        y,
        drift: (Math.random() - 0.5) * 80,
        message,
      },
    ])
  }, [])

  const removeMessage = useCallback((id) => {
    setMessages((prev) => prev.filter((m) => m.id !== id))
  }, [])

  const remaining = BALLOONS.length - popped.size
  const showOverlay = !revealed

  return (
    <div className="relative w-full">
      <div
        className={`relative transition-all duration-700 ${
          showOverlay ? 'pointer-events-none select-none blur-xl brightness-75' : ''
        }`}
      >
        {children}
      </div>

      <AnimatePresence>
        {showOverlay && (
          <motion.div
            key="blur-mask"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 z-40"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-wine-900/95 via-wine-800/90 to-wine-900/95 backdrop-blur-3xl" />

            {remaining > 0 && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-4 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-wine-600/40 bg-cream-light/95 px-6 py-2.5 font-script text-lg text-wine-900 shadow-lg sm:text-xl"
              >
                Pop all the balloons to reveal your surprise! ({remaining} left)
              </motion.p>
            )}

            <div className="absolute inset-0 z-50">
              <AnimatePresence>
                {BALLOONS.filter((b) => !popped.has(b.id)).map((balloon) => (
                  <Balloon key={balloon.id} balloon={balloon} onPop={handlePop} />
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {messages.map((item) => (
          <FallingMessage key={item.id} item={item} onDone={() => removeMessage(item.id)} />
        ))}
      </AnimatePresence>
    </div>
  )
}