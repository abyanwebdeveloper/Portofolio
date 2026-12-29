import { useEffect } from 'react';

export default function NotFound() {
  useEffect(() => {
    const judulSebelumnya = document.title;
    document.title = 'Halaman tidak ditemukan | Abyan';
    return () => {
      document.title = judulSebelumnya;
    };
  }, []);

  return (
    <main className="galat">
      <div className="kode">404</div>
      <h1>Halaman tidak ditemukan.</h1>
      <p>
        Alamat yang Anda buka tidak ada atau sudah dipindahkan. Silakan kembali
        ke halaman utama.
      </p>
      <div>
        <a className="btn main" href="/">
          Kembali ke beranda
        </a>
      </div>
    </main>
  );
}
