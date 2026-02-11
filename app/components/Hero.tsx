import CountdownTimer from './CountdownTimer'
import ScrollReveal from './ScrollReveal'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center animated-gradient particle-grid overflow-hidden">
      {/* Glow orbs */}
      <div className="glow-orb w-[600px] h-[600px] bg-brand-pink top-[-200px] right-[-200px] absolute" />
      <div className="glow-orb w-[500px] h-[500px] bg-brand-purple bottom-[-100px] left-[-200px] absolute" />
      <div className="glow-orb w-[300px] h-[300px] bg-brand-cyan top-[30%] left-[50%] absolute animate-float" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-24 pb-16">
        <ScrollReveal>
          <p className="text-sm md:text-base font-bold uppercase tracking-[0.25em] text-brand-purple mb-6">
            March 24–26, 2026 • Live Virtual Summit
          </p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h1 className="font-heading font-extrabold text-5xl md:text-7xl lg:text-8xl leading-[0.95] mb-6">
            Done{' '}
            <span className="text-gradient">duct-taping</span>
            <br />
            your growth?
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-4">
            Are you scaling… or just surviving at a higher revenue level?
          </p>
          <p className="text-base md:text-lg text-white/40 max-w-2xl mx-auto mb-10">
            3 days. 18+ operators who&apos;ve actually done it. Zero fluff. The frameworks, systems, and strategies to scale cleanly — or keep duct-taping. Your call.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a href="#register" className="btn-primary text-lg">
              Reserve Free Ticket
            </a>
            <a href="#tickets" className="btn-outline text-lg">
              Get VIP Access — $297
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={400}>
          <CountdownTimer />
        </ScrollReveal>

        <ScrollReveal delay={500}>
          <p className="text-sm text-white/30 mt-8">
            Late morning EDT • ~5 hours/day • Free + VIP options
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
