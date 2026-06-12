import { Heart, Sparkles } from 'lucide-react'

const ANIMS = ['float-up', 'float-drift', 'float-sway', 'float-down', 'float-across']
const COLORS = ['#ff7a9e', '#ffc9d9', '#ffa3be', '#e8c84a', '#f85a84', '#d4a0a8', '#ffffff']

const HEARTS = Array.from({ length: 40 }, (_, i) => ({
  id: `heart-${i}`,
  left: `${(i * 2.5 + 1) % 98}%`,
  size: 8 + (i % 7) * 4,
  delay: `${(i * 0.55) % 18}s`,
  duration: `${10 + (i % 9) * 2}s`,
  opacity: 0.14 + (i % 6) * 0.05,
  anim: ANIMS[i % ANIMS.length],
  color: COLORS[i % COLORS.length],
}))

const SPARKLES = Array.from({ length: 28 }, (_, i) => ({
  id: `sparkle-${i}`,
  left: `${(i * 3.6 + 2) % 96}%`,
  top: `${(i * 7.5 + 3) % 92}%`,
  size: 6 + (i % 4) * 3,
  delay: `${(i * 0.7) % 12}s`,
  duration: `${3 + (i % 5) * 1.2}s`,
  opacity: 0.12 + (i % 4) * 0.07,
}))

const SYMBOLS = ['♥', '♡', '❤', '✿', '♥', '💕', '♡', '❤', '✿', '♥', '♡', '💗'].map(
  (symbol, i) => ({
    id: `sym-${i}`,
    symbol,
    left: `${(i * 8.2 + 3) % 94}%`,
    size: 12 + (i % 5) * 5,
    delay: `${(i * 1.4) % 20}s`,
    duration: `${14 + (i % 6) * 2.5}s`,
    opacity: 0.12 + (i % 4) * 0.05,
    anim: ANIMS[i % ANIMS.length],
    color: COLORS[i % COLORS.length],
    fromTop: i % 3 === 0,
  }),
)

const RINGS = Array.from({ length: 10 }, (_, i) => ({
  id: `ring-${i}`,
  left: `${(i * 10 + 5) % 90}%`,
  size: 16 + (i % 3) * 8,
  delay: `${(i * 2) % 15}s`,
  duration: `${18 + (i % 4) * 4}s`,
  opacity: 0.06 + (i % 3) * 0.04,
}))

export default function FloatingHearts() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {HEARTS.map((item) => (
        <Heart
          key={item.id}
          className="absolute"
          style={{
            left: item.left,
            bottom: item.anim === 'float-down' ? undefined : '-8%',
            top: item.anim === 'float-down' ? '-8%' : undefined,
            width: item.size,
            height: item.size,
            opacity: item.opacity,
            color: item.color,
            fill: item.color,
            animation: `${item.anim} ${item.duration} linear ${item.delay} infinite`,
          }}
        />
      ))}

      {SPARKLES.map((item) => (
        <Sparkles
          key={item.id}
          className="absolute text-gold-light"
          style={{
            left: item.left,
            top: item.top,
            width: item.size,
            height: item.size,
            opacity: item.opacity,
            animation: `pulse-sparkle ${item.duration} ease-in-out ${item.delay} infinite`,
          }}
        />
      ))}

      {SYMBOLS.map((item) => (
        <span
          key={item.id}
          className="absolute font-script select-none"
          style={{
            left: item.left,
            bottom: item.fromTop ? undefined : '-6%',
            top: item.fromTop ? '-6%' : undefined,
            fontSize: item.size,
            opacity: item.opacity,
            color: item.color,
            animation: `${item.anim} ${item.duration} linear ${item.delay} infinite`,
          }}
        >
          {item.symbol}
        </span>
      ))}

      {RINGS.map((item) => (
        <span
          key={item.id}
          className="absolute rounded-full border border-blush-400/30"
          style={{
            left: item.left,
            bottom: '-5%',
            width: item.size,
            height: item.size,
            opacity: item.opacity,
            animation: `float-sway ${item.duration} linear ${item.delay} infinite`,
          }}
        />
      ))}
    </div>
  )
}