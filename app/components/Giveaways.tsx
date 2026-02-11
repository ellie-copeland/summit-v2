import ScrollReveal from './ScrollReveal'

const giveaways = [
  { icon: '🎯', label: 'Real Deliverables' },
  { icon: '💻', label: 'Software Credits' },
  { icon: '🤖', label: 'AI Tools' },
  { icon: '🛠️', label: 'Services' },
  { icon: '🏆', label: 'Prizes That Don\'t Collect Dust' },
]

export default function Giveaways() {
  return (
    <section className="section-pad relative">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <ScrollReveal>
          <h2 className="font-heading font-extrabold text-4xl md:text-5xl mb-4">
            <span className="text-gradient">Giveaways</span>
          </h2>
          <p className="text-white/50 text-lg mb-12">We&apos;re not doing swag bags full of nonsense.</p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="flex flex-wrap gap-4 justify-center mb-8">
            {giveaways.map((g) => (
              <div key={g.label} className="glass px-6 py-4 flex items-center gap-3 hover:bg-white/10 transition-all">
                <span className="text-2xl">{g.icon}</span>
                <span className="font-bold text-white">{g.label}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p className="text-lg font-semibold">
            Free attendees get value.{' '}
            <span className="text-gradient">VIPs get spoiled.</span>
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
