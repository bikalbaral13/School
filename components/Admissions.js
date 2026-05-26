function formatDate(d) {
  try {
    return new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  } catch { return d; }
}

export default function Admissions({ data }) {
  return (
    <section id="admissions" className="section bg-gradient-to-br from-navy-900 to-navy-700 text-white">
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="section-kicker !text-gold-400">Join Us</p>
          <h2 className="section-title text-white">{data.title}</h2>
          <p className="mt-4 text-white/80">{data.intro}</p>
        </div>
        <div className="mt-12 grid lg:grid-cols-5 gap-4">
          {data.steps.map((s) => (
            <div key={s.step} className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-6">
              <div className="h-10 w-10 rounded-full bg-gold-500 text-navy-900 font-bold flex items-center justify-center">
                {s.step}
              </div>
              <h3 className="mt-4 font-serif text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-white/70">{s.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="font-serif text-2xl text-gold-400 font-semibold">Key Dates</h3>
            <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
              {data.keyDates.map((d) => (
                <li key={d.label} className="flex justify-between py-3">
                  <span className="text-white/80">{d.label}</span>
                  <span className="font-semibold">{formatDate(d.date)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="text-center md:text-right">
            <a href={data.cta.href} className="btn-primary text-base">{data.cta.label}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
