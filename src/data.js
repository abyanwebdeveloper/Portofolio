// Semua data konten website ada di sini.
// Ubah data di file ini untuk mengganti teks, tautan, keahlian, dan lainnya.

export const site = {
  nama: 'Abyan',
  peran: 'Web Developer',
  email: 'abyanwebdeveloper@gmail.com',
  telepon: '6285854436539',
  teleponTampil: '085854436539',
  github: 'https://github.com/abyanwebdeveloper',

  navigasi: [
    { href: '#tentang', label: 'Tentang' },
    { href: '#keahlian', label: 'Keahlian' },
    { href: '#layanan', label: 'Layanan' },
    { href: '#kontak', label: 'Kontak' }
  ],

  hero: {
    sambutan: 'Abyan, Web Developer',
    judul: 'Website yang rapi, cepat, dan nyaman digunakan.',
    deskripsi:
      'Saya menikmati proses mengubah ide menjadi website yang rapi, cepat, dan nyaman digunakan — dari tampilan antarmuka hingga logika di baliknya.'
  },

  tentang:
    'Bagi saya, website yang baik bukan hanya enak dilihat. Halamannya harus cepat dibuka, mudah dipahami, dan kodenya mudah dirawat. Karena itu saya memperhatikan sisi depan maupun sisi belakang sejak awal.',

  // Bagian proyek akan tampil otomatis jika daftar ini berisi data.
  // Contoh: { judul, deskripsi, demo, kode }
  proyek: [],

  keahlian: [
    'HTML',
    'CSS',
    'JavaScript',
    'React.js',
    'Vue.js',
    'Node.js',
    'PHP',
    'Laravel',
    'MySQL'
  ],

  layanan: [
    {
      judul: 'Tampilan antarmuka',
      deskripsi: 'Halaman yang rapi dan nyaman di ponsel maupun komputer.'
    },
    {
      judul: 'Aplikasi web interaktif',
      deskripsi: 'Dashboard dan formulir dengan React.js atau Vue.js.'
    },
    {
      judul: 'Backend dan basis data',
      deskripsi: 'API, login, dan pengelolaan data dengan Node.js, Laravel, dan MySQL.'
    }
  ],

  proses: [
    { judul: 'Diskusi', deskripsi: 'Memahami tujuan, pengguna, dan kebutuhan website.' },
    { judul: 'Desain', deskripsi: 'Menyusun struktur dan tampilan untuk disetujui.' },
    { judul: 'Pembuatan', deskripsi: 'Membangun antarmuka, logika, dan basis data.' },
    { judul: 'Uji dan rilis', deskripsi: 'Memeriksa di berbagai layar, lalu menayangkan.' }
  ],

  kontak: {
    judul: 'Punya ide website? Mari kita wujudkan.',
    catatan: '© 2026 Abyan'
  }
};

export const tautanWA = `https://wa.me/${site.telepon}`;
export const tautanEmail = `mailto:${site.email}`;
