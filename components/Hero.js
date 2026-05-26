export default function Hero({ data, meta }) {
  return (
    <section id="home" className="relative min-h-[100vh] flex items-center text-white overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        poster={data.backgroundImage}
      >
        <source src={data.backgroundVideo} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900/80 via-navy-900/65 to-navy-900/90" />
      <div className="container-x relative pt-32 pb-20">
        <p className="section-kicker !text-gold-400">{meta.tagline}</p>
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold max-w-4xl leading-tight">
          {data.headline}
        </h1>
        <p className="mt-6 text-lg sm:text-xl max-w-2xl text-white/85">
          {data.subheadline}
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href={data.primaryCta.href} className="btn-primary">{data.primaryCta.label}</a>
          <a href={data.secondaryCta.href} className="btn-secondary">{data.secondaryCta.label}</a>
        </div>
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl border-t border-white/20 pt-8">
          {data.stats.map((s) => (
            <div key={s.label}>
              <div className="font-serif text-3xl sm:text-4xl font-bold text-gold-400">{s.value}</div>
              <div className="mt-1 text-xs sm:text-sm uppercase tracking-wider text-white/75">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
