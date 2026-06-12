import { motion } from 'framer-motion'
import { Heart, ChevronRight } from 'lucide-react'

export default function NextButton({ onClick, label = 'Next' }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className="animate-heartbeat group relative mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-deep to-wine-800 px-8 py-3.5 text-lg font-medium text-cream-light shadow-lg shadow-black/40 transition-shadow hover:shadow-xl hover:shadow-black/50"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
    >
      <Heart className="h-5 w-5 fill-cream-light" />
      <span className="font-script text-xl">{label}</span>
      <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
    </motion.button>
  )
}