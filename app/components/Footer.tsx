export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-16">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <a href="#" className="font-heading font-extrabold text-2xl text-white inline-block mb-4">
          Built <span className="text-gradient">to Scale</span>
        </a>
        <p className="text-white/40 mb-6">Produced by Assistable. Systems for the ambitious.</p>

        <div className="flex flex-wrap gap-6 justify-center mb-8">
          {[
            { href: '#about', label: 'Why Attend' },
            { href: '#speakers', label: 'Speakers' },
            { href: '#schedule', label: 'Schedule' },
            { href: '#tickets', label: 'Tickets' },
            { href: '#faq', label: 'FAQ' },
          ].map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-white/30 hover:text-white/60 transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <p className="text-xs text-white/20">© 2026 Built to Scale Summit. All rights reserved.</p>
      </div>
    </footer>
  )
}
