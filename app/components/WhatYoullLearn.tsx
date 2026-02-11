import ScrollReveal from './ScrollReveal'

const outcomes = [
  { icon: '🎯', title: 'Actionable Plans', desc: 'To outpace your competition — not just keep up with it.' },
  { icon: '🔧', title: 'Proven Frameworks', desc: 'Used by people who\'ve already won. Not theory. Implementation.' },
  { icon: '🧭', title: 'Clear Direction', desc: 'On what actually matters next — not 47 conflicting tactics.' },
  { icon: '⚙️', title: 'Scalable Systems', desc: 'That work without constant babysitting.' },
  { icon: '💪', title: 'Real Confidence', desc: 'That you\'re building for the future, not the past.' },
  { icon: '🤖', title: 'AI & Automation Plays', desc: 'The tools and workflows your competitors don\'t know about yet.' },
]

export default function WhatYoullLearn() {
  return (
    <section className="section-pad relative">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="font-heading font-extrabold text-4xl md:text-5xl mb-4">
              What You&apos;ll <span className="text-gradient">Walk Away With</span>
            </h2>
            <p className="text-white/50 text-lg">After Built to Scale, you won&apos;t just feel inspired. You&apos;ll have:</p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {outcomes.map((o, i) => (
            <ScrollReveal key={o.title} delay={i * 80}>
              <div className="glass p-8 h-full border-l-4 border-brand-pink hover:bg-white/10 transition-all duration-300">
                <div className="text-3xl mb-3">{o.icon}</div>
                <h4 className="font-heading font-bold text-lg text-white mb-2">{o.title}</h4>
                <p className="text-white/50">{o.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={500}>
          <p className="text-center mt-12 text-white/40 italic max-w-2xl mx-auto">
            Miss this summit and here&apos;s the honest truth… what worked before will keep working — right up until it doesn&apos;t. And by the time you notice, someone else already passed you.
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
