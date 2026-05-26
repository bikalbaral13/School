export default function Gallery({ data }) {
  return (
    <section id="gallery" className="section bg-navy-50">
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="section-kicker">Gallery</p>
          <h2 className="section-title">{data.title}</h2>
          <p className="mt-4 text-navy-600">{data.intro}</p>
        </div>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4">
          {data.images.map((img, i) => (
            <div key={i} className={`overflow-hidden rounded-xl ${i % 5 === 0 ? "md:col-span-2 md:row-span-2" : ""}`}>
              <img src={img.src} alt={img.alt} className="h-full w-full object-cover aspect-[4/3] hover:scale-105 transition duration-500" />
            </div>
          ))}
        </div>
        {data.videos?.length > 0 && (
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            {data.videos.map((v, i) => (
              <div key={i} className="rounded-2xl overflow-hidden shadow-lg bg-black">
                <video controls poster={v.poster} className="w-full aspect-video">
                  <source src={v.src} type="video/mp4" />
                </video>
                {v.title && <div className="bg-navy-900 text-white px-4 py-3 text-sm">{v.title}</div>}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
