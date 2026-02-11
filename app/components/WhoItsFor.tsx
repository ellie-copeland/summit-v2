import ScrollReveal from './ScrollReveal'

const audiences = [
  { icon: '🏢', title: 'Agency Owners', desc: 'Who\'ve outgrown their current setup and need systems that scale.' },
  { icon: '🚀', title: 'Entrepreneurs', desc: 'Building 7-8 figure businesses and tired of duct-taping growth.' },
  { icon: '🎯', title: 'Coaches & Consultants', desc: 'Ready to stop trading time for money and build real infrastructure.' },
  { icon: '💻', title: 'SaaS Founders', desc: 'Scaling product, team, and revenue without breaking everything.' },
  { icon: '📈', title: 'Growth Leaders', desc: 'CMOs, VPs, and operators who need frameworks that actually work.' },
]

export default function WhoItsFor() {
  return (
    <section className="section-pad relative bg-brand-darker">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="font-heading font-extrabold text-4xl md:text-5xl mb-4">
              This is for <span className="text-gradient">you</span> if:
            </h2>
            <p className="text-white/50 text-lg max-w-xl mx-auto">
              You&apos;ve hit 7 figures and realized something uncomfortable — what got you here won&apos;t get you where you want to go.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {audiences.map((a, i) => (
            <ScrollReveal key={a.title} delay={i * 80}>
              <div className="glass p-8 h-full hover:border-brand-purple/30 transition-all duration-300 hover:-translate-y-1">
                <div className="text-4xl mb-4">{a.icon}</div>
                <h3 className="font-heading font-bold text-xl text-white mb-2">{a.title}</h3>
                <p className="text-white/50">{a.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={400}>
          <p className="text-center mt-12 text-white/40 italic">
            If you&apos;re still &ldquo;figuring it out,&rdquo; this might sting a little. Good.
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
