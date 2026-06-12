import { useState, useEffect } from 'react'
import { Heart } from 'lucide-react'

const MET_DATE = new Date(2022, 12, 22, 0, 0, 0)

function calcElapsed(from, to) {
  let years = to.getFullYear() - from.getFullYear()
  let months = to.getMonth() - from.getMonth()
  let days = to.getDate() - from.getDate()
  let hours = to.getHours() - from.getHours()
  let minutes = to.getMinutes() - from.getMinutes()
  let seconds = to.getSeconds() - from.getSeconds()

  if (seconds < 0) {
    seconds += 60
    minutes -= 1
  }
  if (minutes < 0) {
    minutes += 60
    hours -= 1
  }
  if (hours < 0) {
    hours += 24
    days -= 1
  }
  if (days < 0) {
    const prevMonth = new Date(to.getFullYear(), to.getMonth(), 0)
    days += prevMonth.getDate()
    months -= 1
  }
  if (months < 0) {
    months += 12
    years -= 1
  }

  return { years, months, days, hours, minutes, seconds }
}

const UNITS = [
  { key: 'years', label: 'Years' },
  { key: 'months', label: 'Months' },
  { key: 'days', label: 'Days' },
  { key: 'hours', label: 'Hours' },
  { key: 'minutes', label: 'Minutes' },
  { key: 'seconds', label: 'Seconds' },
]

export default function TimeSinceMet() {
  const [elapsed, setElapsed] = useState(() => calcElapsed(MET_DATE, new Date()))

  useEffect(() => {
    const tick = setInterval(() => {
      setElapsed(calcElapsed(MET_DATE, new Date()))
    }, 1000)
    return () => clearInterval(tick)
  }, [])

  return (
    <div className="flex h-full w-full flex-col rounded-2xl border border-wine-600/40 bg-cream-light px-5 py-6 shadow-xl shadow-black/30">
      <div className="mb-4 flex items-center justify-center gap-2">
        <Heart className="h-5 w-5 fill-rose-deep text-rose-deep" />
        <h3 className="font-display text-lg font-semibold text-wine-800">Time We Met</h3>
        <Heart className="h-5 w-5 fill-rose-deep text-rose-deep" />
      </div>
      <p className="mb-5 text-center font-script text-lg text-wine-600">Since December 22, 2022</p>

      <div className="grid flex-1 grid-cols-2 content-center gap-3 sm:grid-cols-3">
        {UNITS.map(({ key, label }) => (
          <div
            key={key}
            className="flex flex-col items-center rounded-xl border border-wine-600/10 bg-white px-2 py-3 shadow-sm"
          >
            <span className="font-display text-xl font-bold tabular-nums text-wine-900 sm:text-2xl">
              {elapsed[key]}
            </span>
            <span className="mt-1 text-[10px] font-medium tracking-wide text-wine-600 uppercase">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}