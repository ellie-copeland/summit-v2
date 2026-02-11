import ScrollReveal from './ScrollReveal'

export default function About() {
  return (
    <section id="about" className="section-pad relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <ScrollReveal>
          <h2 className="font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl mb-8">
            Not a hype-fest.
            <br />
            <span className="text-gradient">Not a pitch parade.</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <p className="text-lg text-white/60 mb-4 max-w-2xl mx-auto">
            Not something you could&apos;ve &ldquo;just watched on YouTube.&rdquo; Built to Scale brings together
            leaders who&apos;ve actually scaled brands, teams, and infrastructure to 9-figure valuations
            and exits.
          </p>
          <p className="text-lg text-white/50 mb-12 max-w-2xl mx-auto">
            Branding. Marketing. Sales. Systems. Infrastructure. The unsexy stuff that decides
            whether you scale cleanly… or burn out expensively.
          </p>
        </ScrollReveal>

        {/* 3-day breakdown */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            { day: 'Day 1', theme: 'Foundation', icon: '🏗️', desc: 'Build the base. Fix the money. Audit the systems.' },
            { day: 'Day 2', theme: 'Scale', icon: '🚀', desc: 'AI, automation, teams, and sales machines that run without you.' },
            { day: 'Day 3', theme: 'Dominate', icon: '👑', desc: 'Mindset, leadership, and building an empire — not just a business.' },
          ].map((d, i) => (
            <ScrollReveal key={d.day} delay={i * 100}>
              <div className="glass p-8 hover:bg-white/10 transition-all duration-300 group">
                <div className="text-4xl mb-4">{d.icon}</div>
                <p className="text-sm text-brand-purple font-bold uppercase tracking-widest mb-2">{d.day}</p>
                <h3 className="font-heading font-extrabold text-2xl text-white mb-3">{d.theme}</h3>
                <p className="text-white/50">{d.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
