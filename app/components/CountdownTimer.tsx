'use client'

import { useState, useEffect } from 'react'

const TARGET = new Date('2026-03-24T11:00:00-04:00').getTime()

function calcTimeLeft() {
  const diff = TARGET - Date.now()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function Digit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="glass px-4 py-3 md:px-6 md:py-4 min-w-[70px] md:min-w-[90px] text-center">
        <span className="text-3xl md:text-5xl font-heading font-extrabold text-gradient">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="text-xs md:text-sm text-brand-muted mt-2 uppercase tracking-widest font-semibold">
        {label}
      </span>
    </div>
  )
}

export default function CountdownTimer() {
  const [time, setTime] = useState(calcTimeLeft)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const id = setInterval(() => setTime(calcTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  if (!mounted) {
    return (
      <div className="flex gap-3 md:gap-4 justify-center">
        {['Days', 'Hours', 'Min', 'Sec'].map((l) => (
          <Digit key={l} value={0} label={l} />
        ))}
      </div>
    )
  }

  return (
    <div className="flex gap-3 md:gap-4 justify-center">
      <Digit value={time.days} label="Days" />
      <Digit value={time.hours} label="Hours" />
      <Digit value={time.minutes} label="Min" />
      <Digit value={time.seconds} label="Sec" />
    </div>
  )
}
