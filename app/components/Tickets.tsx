import ScrollReveal from './ScrollReveal'

export default function Tickets() {
  return (
    <section id="tickets" className="section-pad relative bg-brand-darker">
      <div className="max-w-5xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="font-heading font-extrabold text-4xl md:text-5xl">
              Choose Your <span className="text-gradient">Track</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free */}
          <ScrollReveal>
            <div className="glass p-10 h-full flex flex-col hover:-translate-y-2 transition-all duration-300">
              <h3 className="font-heading font-extrabold text-2xl text-white mb-2">Free Ticket</h3>
              <p className="text-white/40 italic text-sm mb-6">Perfect if you want access and ideas.</p>
              <p className="font-heading font-extrabold text-5xl text-white mb-8">$0</p>
              <ul className="space-y-3 mb-8 flex-grow">
                {[
                  'Live access to all sessions',
                  'The core experience',
                  'Zero pressure to buy anything',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-white/60">
                    <span className="text-brand-pink mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-white/30 italic mb-6">Come. Learn. Steal what you need.</p>
              <a href="#register" className="btn-outline w-full text-center">
                Claim Free Seat
              </a>
            </div>
          </ScrollReveal>

          {/* VIP */}
          <ScrollReveal delay={150}>
            <div className="relative vip-border rounded-2xl p-10 h-full flex flex-col hover:-translate-y-2 transition-all duration-300 animate-glow">
              <span className="absolute top-4 right-4 bg-brand-pink text-white text-xs font-black uppercase px-4 py-1.5 rounded-full">
                Best Value
              </span>
              <h3 className="font-heading font-extrabold text-2xl mb-2">
                <span className="text-gradient">VIP Ticket</span>
              </h3>
              <p className="text-white/40 italic text-sm mb-6">For builders who don&apos;t want to miss a thing.</p>
              <p className="font-heading font-extrabold text-5xl text-white mb-8">$297</p>
              <ul className="space-y-3 mb-8 flex-grow">
                {[
                  { text: 'Lifetime access to all session replays', bold: true },
                  { text: 'Exclusive software and AI credits', bold: false },
                  { text: 'Priority access to giveaways and bonuses', bold: false },
                  { text: 'Bonus content & behind-the-scenes material', bold: false },
                  { text: 'Pays for itself if you implement even one thing', bold: false },
                ].map((item) => (
                  <li key={item.text} className="flex items-start gap-3 text-white/60">
                    <span className="text-brand-pink mt-0.5">✓</span>
                    <span className={item.bold ? 'font-bold text-white' : ''}>{item.text}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-white/30 italic mb-6">
                If you know you&apos;ll want the replays later… just get the VIP. Future you will say thanks.
              </p>
              <a href="#register" className="btn-primary w-full text-center">
                Get VIP Access — $297
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
