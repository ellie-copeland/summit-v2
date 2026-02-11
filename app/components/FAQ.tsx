'use client'

import { useState } from 'react'
import { faqs } from '../data/faq'
import ScrollReveal from './ScrollReveal'

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <ScrollReveal delay={index * 50}>
      <div className="border-b border-white/5">
        <button
          className="w-full py-6 flex items-center justify-between text-left group"
          onClick={() => setOpen(!open)}
        >
          <span className="font-heading font-bold text-lg text-white pr-4 group-hover:text-brand-pink transition-colors">
            {q}
          </span>
          <span
            className={`flex-shrink-0 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-brand-pink font-bold transition-transform duration-300 ${
              open ? 'rotate-45' : ''
            }`}
          >
            +
          </span>
        </button>
        <div
          className={`overflow-hidden transition-all duration-500 ${
            open ? 'max-h-96 pb-6' : 'max-h-0'
          }`}
        >
          <p className="text-white/50 leading-relaxed">{a}</p>
        </div>
      </div>
    </ScrollReveal>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="section-pad relative bg-brand-darker">
      <div className="max-w-3xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="font-heading font-extrabold text-4xl md:text-5xl mb-4">
              Common <span className="text-gradient">Questions</span>
            </h2>
          </div>
        </ScrollReveal>

        <div>
          {faqs.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
