import { useState } from 'react'
import { motion } from 'framer-motion'
import { Lock, LockOpen, Delete, Heart, Sparkles } from 'lucide-react'
import KenBurnsSlideshow from '../KenBurnsSlideshow'
import { passwordImages } from '../../assets/images'

const PASSWORD = '130607'

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del']

export default function Page0PasswordLock({ onNext }) {
  const [input, setInput] = useState('')
  const [error, setError] = useState(false)
  const [unlocked, setUnlocked] = useState(false)
  const [pressedKey, setPressedKey] = useState(null)

  const handleKey = (key) => {
    if (unlocked) return

    setPressedKey(key)
    setTimeout(() => setPressedKey(null), 150)

    if (key === 'del') {
      setInput((prev) => prev.slice(0, -1))
      setError(false)
      return
    }

    if (!key || input.length >= PASSWORD.length) return

    const next = input + key
    setInput(next)
    setError(false)

    if (next.length === PASSWORD.length) {
      if (next === PASSWORD) {
        setUnlocked(true)
        setTimeout(() => onNext?.(), 900)
      } else {
        setError(true)
        setTimeout(() => setInput(''), 600)
      }
    }
  }

  return (
    <div className="mx-auto grid w-full max-w-5xl gap-6 px-1 sm:gap-8 sm:px-4 lg:grid-cols-2 lg:items-center">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden rounded-2xl border-2 border-rose-deep/40 shadow-2xl shadow-black/40"
      >
        <KenBurnsSlideshow
          images={passwordImages}
          className="h-[clamp(18rem,55vh,28rem)] w-full"
        />
        <div className="absolute bottom-4 left-0 w-full text-center font-script text-2xl text-cream drop-shadow-lg">
          Only For My Love - PAPA ♥
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="relative flex flex-col items-center overflow-hidden rounded-2xl border-2 border-rose-deep/30 bg-gradient-to-br from-cream-light via-cream to-blush-50/30 p-5 shadow-xl shadow-black/30 sm:p-8"
        style={{ animation: 'heart-glow 3s ease-in-out infinite' }}
      >
        {/* Decorative corner hearts */}
        <Heart className="absolute top-3 left-3 h-4 w-4 fill-blush-300/50 text-blush-300/50" />
        <Heart className="absolute top-3 right-3 h-4 w-4 fill-blush-300/50 text-blush-300/50" />
        <Heart className="absolute bottom-3 left-3 h-3 w-3 fill-rose-soft/40 text-rose-soft/40" />
        <Heart className="absolute right-3 bottom-3 h-3 w-3 fill-rose-soft/40 text-rose-soft/40" />

        <motion.div
          animate={unlocked ? { scale: [1, 1.15, 1], rotate: [0, -8, 8, 0] } : { scale: [1, 1.05, 1] }}
          transition={unlocked ? { duration: 0.5 } : { repeat: Infinity, duration: 2 }}
          className={`relative mb-5 flex h-20 w-20 items-center justify-center rounded-full ${
            unlocked
              ? 'bg-gradient-to-br from-emerald-600 to-emerald-800 shadow-lg shadow-emerald-900/40'
              : 'bg-gradient-to-br from-rose-deep to-wine-900 shadow-lg shadow-rose-deep/40'
          }`}
        >
          {unlocked ? (
            <LockOpen className="h-9 w-9 text-cream-light" />
          ) : (
            <Lock className="h-9 w-9 text-cream-light" />
          )}
          <Heart className="absolute -top-1 -right-1 h-5 w-5 fill-blush-400 text-blush-400" />
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-2 text-center">
          <Sparkles className="h-4 w-4 text-gold" />
          <h1 className="font-display text-2xl font-semibold text-wine-900 sm:text-3xl">
            {unlocked ? 'Welcome, my love' : 'Enter the secret code'}
          </h1>
          <Sparkles className="h-4 w-4 text-gold" />
        </div>
        <p className="mt-2 text-center font-script text-xl text-wine-600">
          {unlocked ? 'Opening your surprise...' : 'Only you know this number'}
        </p>

        {/* Heart pin slots */}
        <motion.div
          animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="mt-7 flex w-full max-w-sm justify-center gap-2 sm:gap-3"
        >
          {Array.from({ length: PASSWORD.length }).map((_, i) => (
            <div
              key={i}
              className={`relative flex h-12 w-10 items-center justify-center rounded-2xl border-2 transition-all sm:h-14 sm:w-12 ${
                error
                  ? 'border-red-400 bg-red-50'
                  : input[i]
                    ? 'border-rose-deep bg-gradient-to-b from-blush-100 to-white shadow-md shadow-rose-deep/20'
                    : 'border-rose-deep/25 bg-wine-800/5'
              }`}
            >
              {input[i] ? (
                <Heart className="h-6 w-6 fill-rose-deep text-rose-deep" />
              ) : (
                <Heart className="h-5 w-5 text-rose-deep/20" />
              )}
            </div>
          ))}
        </motion.div>

        {error && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 font-script text-base text-red-500"
          >
            Wrong code. Try again, sweetheart ♥
          </motion.p>
        )}

        {/* Love-themed keypad */}
        <div className="relative mt-8 w-full max-w-[280px] rounded-3xl border border-rose-deep/20 bg-gradient-to-b from-white/80 to-blush-50/50 p-5 shadow-inner">
          <p className="mb-4 text-center font-script text-lg text-rose-deep">♥ Love Keypad ♥</p>

          <div className="grid grid-cols-3 gap-3">
            {KEYS.map((key, i) => {
              if (key === '') {
                return <div key={i} />
              }

              const isDel = key === 'del'
              const isPressed = pressedKey === key

              return (
                <motion.button
                  key={key}
                  type="button"
                  disabled={unlocked}
                  onClick={() => handleKey(key)}
                  whileHover={{ scale: 1.08, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  animate={isPressed ? { scale: 0.88 } : { scale: 1 }}
                  className={`relative flex h-[3.25rem] items-center justify-center rounded-2xl text-lg font-semibold shadow-md transition-all disabled:opacity-50 ${
                    isDel
                      ? 'bg-gradient-to-br from-wine-700 to-wine-900 text-cream-light'
                      : 'bg-gradient-to-br from-blush-200 via-blush-100 to-white text-wine-900 hover:from-blush-300 hover:to-blush-100'
                  }`}
                >
                  {!isDel && (
                    <Heart className="absolute top-1 right-1 h-2 w-2 fill-rose-deep/30 text-rose-deep/30" />
                  )}
                  {isDel ? <Delete className="h-5 w-5" /> : key}
                </motion.button>
              )
            })}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
