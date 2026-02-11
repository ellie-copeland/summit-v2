import ScrollReveal from './ScrollReveal'

export default function FinalCTA() {
  return (
    <section className="section-pad relative">
      <div className="max-w-4xl mx-auto px-6">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl p-12 md:p-16 text-center animated-gradient">
            <div className="glow-orb w-[300px] h-[300px] bg-brand-pink top-[-100px] right-[-100px] absolute" />
            <div className="glow-orb w-[200px] h-[200px] bg-brand-purple bottom-[-50px] left-[-50px] absolute" />

            <div className="relative z-10">
              <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-white mb-6 leading-tight">
                Growth is changing.
                <br />
                Leadership is changing.
                <br />
                The tools are changing.
              </h2>
              <p className="text-white/60 text-lg mb-2 max-w-xl mx-auto">
                You can stay where you are… or you can build something that scales cleanly.
              </p>
              <p className="text-white font-bold text-lg mb-8">Built to Scale starts March 24.</p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#register" className="btn-primary text-lg">Reserve Free Ticket</a>
                <a href="#register" className="btn-outline text-lg">Get VIP Access — $297</a>
              </div>

              <p className="mt-6 text-sm text-white/30 italic">
                Or don&apos;t. Either way, we&apos;ll see who&apos;s ahead a year from now.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
