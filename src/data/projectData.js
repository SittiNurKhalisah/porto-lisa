import puskesmas from "../assets/images/puskesmas.png";
import rencana from "../assets/images/rencana.png";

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
      repoLink: "https://github.com/abdulrahemfaqih/rencana-studi",
      isPrivate: false,
      url: "",
      isLive: false,
   },
];

export default projectData;
