export default function About({ data }) {
  const ctx = data.municipalityContext;
  return (
    <section id="about" className="section bg-navy-50">
      <div className="container-x">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="section-kicker">Welcome</p>
            <h2 className="section-title">{data.title}</h2>
            <p className="mt-6 text-navy-700 leading-relaxed">{data.principalMessage}</p>
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <div className="card p-5">
                <h3 className="font-serif text-lg font-semibold text-gold-600">Our Mission</h3>
                <p className="mt-2 text-sm text-navy-700">{data.mission}</p>
              </div>
              <div className="card p-5">
                <h3 className="font-serif text-lg font-semibold text-gold-600">Our Vision</h3>
                <p className="mt-2 text-sm text-navy-700">{data.vision}</p>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              {data.values.map((v) => (
                <div key={v.title} className="card p-5">
                  <h3 className="font-serif text-base font-semibold text-navy-900">{v.title}</h3>
                  <p className="mt-2 text-sm text-navy-600">{v.description}</p>
                </div>
              ))}
            </div>
            {ctx && (
              <div className="rounded-2xl bg-navy-900 text-white p-6 shadow-md">
                <h3 className="font-serif text-xl font-semibold text-gold-400">Where We Are</h3>
                <p className="mt-1 text-sm text-white/75">{ctx.name}</p>
                <dl className="mt-4 grid grid-cols-2 gap-y-3 gap-x-6 text-sm">
                  <div>
                    <dt className="text-white/60 text-xs uppercase tracking-wider">District</dt>
                    <dd className="font-medium">{ctx.district}</dd>
                  </div>
                  <div>
                    <dt className="text-white/60 text-xs uppercase tracking-wider">Province</dt>
                    <dd className="font-medium">{ctx.province}</dd>
                  </div>
                  <div>
                    <dt className="text-white/60 text-xs uppercase tracking-wider">Wards</dt>
                    <dd className="font-medium">{ctx.wards}</dd>
                  </div>
                  <div>
                    <dt className="text-white/60 text-xs uppercase tracking-wider">Area</dt>
                    <dd className="font-medium">{ctx.area}</dd>
                  </div>
                  <div>
                    <dt className="text-white/60 text-xs uppercase tracking-wider">Population</dt>
                    <dd className="font-medium">{ctx.population}</dd>
                  </div>
                  <div>
                    <dt className="text-white/60 text-xs uppercase tracking-wider">Coordinates</dt>
                    <dd className="font-medium">{ctx.coordinates}</dd>
                  </div>
                </dl>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
