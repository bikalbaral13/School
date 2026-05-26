export default function Faculty({ data }) {
  return (
    <section id="faculty" className="section bg-navy-900 text-white">
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="section-kicker !text-gold-400">Educators</p>
          <h2 className="section-title text-white">{data.title}</h2>
          <p className="mt-4 text-white/75">{data.intro}</p>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.members.map((m) => (
            <div key={m.name} className="bg-navy-800/60 rounded-2xl overflow-hidden ring-1 ring-white/10">
              <img src={m.image} alt={m.name} className="h-60 w-full object-cover" />
              <div className="p-5">
                <h3 className="font-serif text-lg font-semibold">{m.name}</h3>
                <p className="text-gold-400 text-sm">{m.role}</p>
                <p className="mt-3 text-sm text-white/70">{m.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
