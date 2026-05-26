export default function Contact({ data }) {
  return (
    <section id="contact" className="section bg-white">
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="section-kicker">Contact</p>
          <h2 className="section-title">{data.title}</h2>
        </div>
        <div className="mt-12 grid lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div>
              <div className="text-xs uppercase tracking-wider text-gold-600 font-semibold">Address</div>
              <p className="mt-1 text-navy-800">{data.address}</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <div className="text-xs uppercase tracking-wider text-gold-600 font-semibold">Phone</div>
                <p className="mt-1 text-navy-800">{data.phone}</p>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-gold-600 font-semibold">Email</div>
                <a href={`mailto:${data.email}`} className="mt-1 inline-block text-navy-800 hover:text-gold-600">{data.email}</a>
              </div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-gold-600 font-semibold">Office Hours</div>
              <p className="mt-1 text-navy-800">{data.hours}</p>
            </div>
            <div className="flex gap-3 pt-2">
              {data.social.map((s) => (
                <a key={s.platform} href={s.href} target="_blank" rel="noreferrer"
                  className="h-10 px-4 inline-flex items-center justify-center rounded-full bg-navy-900 text-white text-sm hover:bg-gold-500 hover:text-navy-900 transition">
                  {s.platform}
                </a>
              ))}
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg ring-1 ring-navy-100 aspect-[4/3]">
            <iframe
              src={data.mapEmbed}
              className="w-full h-full"
              title="Campus location"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
