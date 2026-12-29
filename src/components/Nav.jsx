import { site } from '../data.js';
import useActiveSection from '../hooks/useActiveSection.js';

export default function Nav() {
  const ids = site.navigasi.map((item) => item.href.slice(1));
  const active = useActiveSection(ids);

  return (
    <nav className="w" aria-label="Navigasi utama">
      <a href="#" aria-label={`${site.nama}, kembali ke atas`}>
        <b>{site.nama}</b>
      </a>
      <div>
        {site.navigasi.map((item) => {
          const isActive = active === item.href.slice(1);
          return (
            <a
              key={item.href}
              href={item.href}
              aria-current={isActive ? 'true' : undefined}
            >
              {item.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
