function formatDate(d) {
  try {
    return new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  } catch { return d; }
}

function NewsCard({ item, featured }) {
  const fitClass = item.imageFit === "contain" ? "object-contain bg-navy-50" : "object-cover";
  if (featured) {
    return (
      <article className="card md:col-span-3 grid md:grid-cols-2 gap-0 overflow-hidden">
        <div className="bg-navy-50 flex items-center justify-center">
          <img src={item.image} alt={item.title} className={`w-full h-full max-h-[520px] ${fitClass}`} />
        </div>
        <div className="p-8 md:p-10 flex flex-col justify-center">
          <div className="inline-flex self-start items-center gap-2 bg-gold-500 text-navy-900 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            ★ Featured Achievement
          </div>
          <time className="mt-4 text-xs uppercase tracking-wider text-gold-600 font-semibold">{formatDate(item.date)}</time>
          <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold">{item.title}</h3>
          <p className="mt-4 text-navy-700 leading-relaxed">{item.summary}</p>
        </div>
      </article>
    );
  }
  return (
    <article className="card flex flex-col">
      <img src={item.image} alt={item.title} className={`h-48 w-full ${fitClass}`} />
      <div className="p-6 flex-1 flex flex-col">
        <time className="text-xs uppercase tracking-wider text-gold-600 font-semibold">{formatDate(item.date)}</time>
        <h3 className="mt-2 font-serif text-xl font-semibold">{item.title}</h3>
        <p className="mt-3 text-sm text-navy-600 flex-1">{item.summary}</p>
        <a href="#" className="mt-4 text-sm font-semibold text-navy-900 hover:text-gold-600">Read more →</a>
      </div>
    </article>
  );
}

export default function News({ data }) {
  return (
    <section id="news" className="section bg-white">
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="section-kicker">Latest</p>
          <h2 className="section-title">{data.title}</h2>
          <p className="mt-4 text-navy-600">{data.intro}</p>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {data.items.map((n) => (
            <NewsCard key={n.title} item={n} featured={n.featured} />
          ))}
        </div>
      </div>
    </section>
  );
}
