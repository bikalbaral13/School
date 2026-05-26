export default function Academics({ data }) {
  return (
    <section id="academics" className="section bg-white">
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="section-kicker">Academics</p>
          <h2 className="section-title">{data.title}</h2>
          <p className="mt-4 text-navy-600">{data.intro}</p>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {data.programs.map((p) => (
            <article key={p.name} className="card group flex flex-col">
              <div className="relative h-52 overflow-hidden">
                <img src={p.image} alt={p.name} className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute top-3 left-3 bg-navy-900/85 text-gold-400 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
                  {p.grades}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-serif text-2xl font-semibold">{p.name}</h3>
                <p className="mt-2 text-sm text-navy-600 flex-1">{p.description}</p>
                <ul className="mt-4 grid grid-cols-2 gap-2 text-xs text-navy-700">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
