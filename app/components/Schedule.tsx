'use client'

import { useState } from 'react'
import { schedule } from '../data/schedule'
import ScrollReveal from './ScrollReveal'

export default function Schedule() {
  const [activeDay, setActiveDay] = useState(0)

  return (
    <section id="schedule" className="section-pad relative bg-brand-darker">
      <div className="max-w-4xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="font-heading font-extrabold text-4xl md:text-5xl mb-4">
              The <span className="text-gradient">Agenda</span>
            </h2>
            <p className="text-white/50 text-lg">3 days. 3 themes. All signal, no noise.</p>
          </div>
        </ScrollReveal>

        {/* Day tabs */}
        <ScrollReveal>
          <div className="flex justify-center gap-4 mb-12">
            {schedule.map((day, i) => (
              <button
                key={day.day}
                onClick={() => setActiveDay(i)}
                className={`px-6 py-3 rounded-xl font-heading font-bold text-sm transition-all duration-300 ${
                  activeDay === i
                    ? 'bg-gradient-to-r from-brand-pink to-brand-purple text-white shadow-lg shadow-brand-purple/20'
                    : 'glass text-white/60 hover:text-white'
                }`}
              >
                <span className="block text-xs opacity-60">Day {day.day}</span>
                {day.theme}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Active day content */}
        <div className="glass p-8 md:p-12">
          <div className="text-center mb-8">
            <h3 className="font-heading font-extrabold text-2xl text-white mb-1">
              {schedule[activeDay].theme}
            </h3>
            <p className="text-brand-purple text-sm font-semibold">{schedule[activeDay].date}</p>
            <p className="text-white/40 italic mt-2">{schedule[activeDay].tagline}</p>
          </div>

          <div className="space-y-4">
            {schedule[activeDay].sessions.map((session, i) => (
              <div
                key={i}
                className="flex gap-4 md:gap-6 items-start p-4 rounded-xl hover:bg-white/5 transition-colors"
              >
                <span className="text-sm font-mono text-brand-cyan whitespace-nowrap min-w-[80px]">
                  {session.time}
                </span>
                <div>
                  <p className="font-semibold text-white">{session.title}</p>
                  {session.speaker && (
                    <p className="text-sm text-brand-purple mt-1">{session.speaker}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
