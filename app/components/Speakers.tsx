'use client'

import { useState } from 'react'
import { speakers, type Speaker } from '../data/speakers'
import ScrollReveal from './ScrollReveal'

function SpeakerCard({ speaker, index }: { speaker: Speaker; index: number }) {
  const [showBio, setShowBio] = useState(false)

  return (
    <ScrollReveal delay={index * 60}>
      <div
        className={`relative group cursor-pointer transition-all duration-500 hover:-translate-y-2 ${
          speaker.headliner
            ? 'col-span-1 sm:col-span-1'
            : ''
        }`}
        onClick={() => setShowBio(!showBio)}
      >
        <div
          className={`relative overflow-hidden rounded-2xl p-6 text-center h-full flex flex-col items-center ${
            speaker.headliner
              ? 'bg-gradient-to-b from-brand-gold/10 to-brand-card border-2 border-brand-gold/40 hover:border-brand-gold/70'
              : 'glass hover:border-brand-purple/30'
          }`}
        >
          {/* Headliner badge */}
          {speaker.headliner && (
            <div className="absolute top-3 right-3 bg-brand-gold text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded">
              ★ Headliner
            </div>
          )}

          {/* Gold shimmer for headliners */}
          {speaker.headliner && (
            <div className="absolute inset-0 gold-shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          )}

          {/* Avatar */}
          <div
            className={`relative rounded-full overflow-hidden mb-4 flex-shrink-0 ${
              speaker.headliner ? 'w-28 h-28 ring-4 ring-brand-gold/50' : 'w-20 h-20 ring-2 ring-white/10'
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={speaker.image}
              alt={speaker.name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          {/* Info */}
          <h3 className={`font-heading font-extrabold text-white mb-1 ${speaker.headliner ? 'text-xl' : 'text-lg'}`}>
            {speaker.name}
          </h3>
          <p className={`text-sm font-semibold mb-1 ${speaker.headliner ? 'text-brand-gold' : 'text-brand-purple'}`}>
            {speaker.title}
          </p>
          <p className="text-xs text-white/40 mb-3">{speaker.company}</p>

          {/* Bio (expand on click) */}
          <div
            className={`overflow-hidden transition-all duration-500 ${
              showBio ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <p className="text-sm text-white/50 italic leading-relaxed">{speaker.bio}</p>
          </div>

          {/* Tap hint */}
          <p className="text-[10px] text-white/20 mt-auto pt-2">Tap for bio</p>
        </div>
      </div>
    </ScrollReveal>
  )
}

export default function Speakers() {
  const headliners = speakers.filter((s) => s.headliner)
  const rest = speakers.filter((s) => !s.headliner)

  return (
    <section id="speakers" className="section-pad relative overflow-hidden">
      <div className="glow-orb w-[500px] h-[500px] bg-brand-cyan bottom-0 left-[-200px] absolute" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl mb-4">
              The <span className="text-gradient">Operators</span>
            </h2>
            <p className="text-white/50 text-lg">Real people. Real numbers. Zero fluff.</p>
          </div>
        </ScrollReveal>

        {/* Headliners */}
        <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto mb-12">
          {headliners.map((s, i) => (
            <SpeakerCard key={s.name} speaker={s} index={i} />
          ))}
        </div>

        {/* Rest of speakers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {rest.map((s, i) => (
            <SpeakerCard key={s.name} speaker={s} index={i + 2} />
          ))}
        </div>

        <ScrollReveal>
          <div className="text-center mt-12">
            <span className="inline-block glass px-8 py-3 text-brand-pink font-bold animate-pulse-slow">
              + More Speakers Being Announced
            </span>
            <p className="text-white/30 italic mt-4">
              The kind that make you nod and go, &ldquo;Alright, that&apos;s legit.&rdquo;
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
