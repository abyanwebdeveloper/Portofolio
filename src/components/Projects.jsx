import { site } from '../data.js';

export default function Projects() {
  if (!site.proyek.length) return null;

  return (
    <section id="proyek">
      <h2>Proyek pilihan</h2>
      <div className="cards">
        {site.proyek.map((proyek) => (
          <article className="card" key={proyek.judul}>
            <h3>{proyek.judul}</h3>
            <p>{proyek.deskripsi}</p>
            {(proyek.demo || proyek.kode) && (
              <p>
                {proyek.demo && (
                  <a href={proyek.demo} target="_blank" rel="noopener">
                    Lihat demo
                  </a>
                )}
                {proyek.demo && proyek.kode && ' · '}
                {proyek.kode && (
                  <a href={proyek.kode} target="_blank" rel="noopener">
                    Kode
                  </a>
                )}
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
