import ScrollReveal from './ScrollReveal'

const items = [
  { icon: '🎙️', title: 'Expert Talks', desc: 'From operators who\'ve been in the trenches — not theorists.' },
  { icon: '💬', title: 'Real Panels', desc: 'With people who disagree politely and share what actually works.' },
  { icon: '🛠️', title: 'Live Workshops', desc: 'You can actually apply — not just take notes on.' },
  { icon: '❓', title: 'Live Q&A', desc: 'Get your specific questions answered by people who\'ve been there.' },
]

export default function Experience() {
  return (
    <section className="section-pad relative bg-brand-darker">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="font-heading font-extrabold text-4xl md:text-5xl mb-4">
              The <span className="text-gradient">Experience</span>
            </h2>
            <p className="text-white/50 text-lg">
              March 24–26 • Live starting late morning EDT • ~5 hours per day
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {items.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 100}>
              <div className="glass p-8 text-center h-full hover:bg-white/10 transition-all duration-300 hover:-translate-y-2">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h4 className="font-heading font-bold text-lg text-white mb-2">{item.title}</h4>
                <p className="text-white/50 text-sm">{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <p className="text-center font-bold text-white/80">
            No fluff. No hiding behind slides. No &ldquo;DM me on Instagram for the real stuff.&rdquo;
            <br />
            <span className="text-gradient">This is implementation-level thinking.</span>
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
