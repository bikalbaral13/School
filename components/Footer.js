export default function Footer({ meta, footer, nav }) {
  return (
    <footer className="bg-navy-900 text-white/80 border-t border-white/10">
      <div className="container-x py-14 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-3">
            <img src={meta.logo} alt="" className="h-10 w-10" />
            <span className="font-serif text-lg font-semibold text-white">{meta.schoolName}</span>
          </div>
          <p className="mt-4 text-sm text-white/65">{meta.description}</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Explore</h4>
          <ul className="space-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.href}><a href={n.href} className="hover:text-gold-400">{n.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {footer.quickLinks.map((q) => (
              <li key={q.label}><a href={q.href} className="hover:text-gold-400">{q.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/60">
        {footer.copyright}
      </div>
    </footer>
  );
}
