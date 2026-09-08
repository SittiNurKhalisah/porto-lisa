import puskesmas from "../assets/images/puskesmas.png";
import rencana from "../assets/images/rencana.png";
import TK from "../assets/images/TK.png";

const projectData = [
  {
    title: "Sistem Informasi Puskesmas",
    description:
      "Sistem informasi puskesmas terintegrasi yang mencakup manajemen pasien, pencatatan medis, pengelolaan apotek, administrasi keuangan, dan pelaporan. Dilengkapi dengan fitur antrian online, rekam medis elektronik, inventaris obat, dan sistem pembayaran untuk meningkatkan efisiensi operasional puskesmas.",
    image: puskesmas,
    techStack: [
      {
        name: "PHP",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/php/php-original.svg",
      },
      {
        name: "MySQL",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg",
      },
      {
        name: "Bootstrap",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/bootstrap/bootstrap-original.svg",
      },
    ],
    repoLink: "#",
    isPrivate: true,
    url: "",
    isLive: false,
  },
  {
    title: "Sistem Rencana Studi",
    description:
      "Sistem Rencana Studi yang memungkinkan mahasiswa merencanakan dan mengelola studi dari semester 1-8. Fitur utama mencakup perencanaan mata kuliah per semester, penetapan target nilai, analisis beban SKS, dan tracking pencapaian akademik. Dilengkapi dengan visualisasi progres dan rekomendasi mata kuliah berdasarkan prasyarat.",
    image: rencana,
    techStack: [
      {
        name: "PHP",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/php/php-original.svg",
      },
      {
        name: "MySQL",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg",
      },
      {
        name: "Bootstrap",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/bootstrap/bootstrap-original.svg",
      },
    ],
    // repoLink: "https://github.com/abdulrahemfaqih/rencana-studi",
    repoLink: "#",
    isPrivate: true,
    url: "",
    isLive: false,
  },
  {
    title: "Sistem Absensi TK",
    description:
      "Sistem Absensi TK Al-Hasan merupakan aplikasi web berbasis peran (role-based) yang dirancang untuk membantu sekolah mengelola kehadiran siswa secara digital sebagai pengganti pencatatan manual. Sistem ini digunakan oleh tiga jenis pengguna, yaitu Admin, Guru, dan Orang Tua, dengan akses dan tampilan yang disesuaikan dengan kebutuhan masing-masing. Fitur utama meliputi pencatatan kehadiran harian siswa dengan status Hadir, Sakit, Izin, dan Alpha, pengelolaan data siswa, kelas, dan guru, rekap serta laporan kehadiran berdasarkan periode tertentu dengan fitur ekspor CSV, pengumuman sekolah, dan pendaftaran akun mandiri bagi orang tua yang terhubung dengan data anak. Selain itu, sistem dilengkapi dashboard statistik *real-time* untuk memantau tingkat kehadiran harian dan bulanan.",
    image: TK,
    techStack: [
      {
        name: "JavaScript",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg",
      },
      {
        name: "Node.js",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "Express.js",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original.svg",
      },
      {
        name: "CSS",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg",
      },
      {
        name: "SQL",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg",
      },
    ],
    // repoLink: "https://github.com/abdulrahemfaqih/rencana-studi",
    repoLink: "#",
    isPrivate: true,
    url: "",
    isLive: false,
  },
];

export default projectData;
