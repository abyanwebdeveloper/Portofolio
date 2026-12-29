import { site } from '../data.js';

export default function Hero() {
  return (
    <header className="w hero">
      <div>
        <div className="role">{site.hero.sambutan}</div>
        <h1>{site.hero.judul}</h1>
        <p>{site.hero.deskripsi}</p>
        <a className="btn main" href="#kontak">Hubungi saya</a>
        <a className="btn" href="#keahlian">Lihat keahlian</a>
      </div>
      <div className="foto">
        <img
          src="/assets/foto.jpg"
          alt={`Foto ${site.nama}`}
          width="640"
          height="640"
          decoding="async"
          fetchPriority="high"
        />
      </div>
    </header>
  );
}
