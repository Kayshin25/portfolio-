/**
 * ==========================================
 * KYFORMATION PERSONAL PORTFOLIO DATA (js/data.js)
 * Silakan edit file ini untuk memperbarui informasi,
 * tautan media sosial, daftar keahlian, riwayat,
 * dan proyek portofolio.
 * ==========================================
 */

// 1. Data Profil Pribadi
const profileData = {
  name: "Khautal",
  title: "Fullstack Developer & Storywritter",
  avatarInitials: "KYO",
  // Letakkan file foto Anda di folder assets (misal: "assets/profile.jpg") dan masukkan jalurnya di bawah ini.
  // Jika dikosongkan (""), inisial avatar di atas (KF) akan digunakan.
  avatarUrl: "", 
  
  // Letakkan file resume/CV Anda di folder assets (misal: "assets/cv-kyoformation.pdf") dan masukkan jalurnya di bawah.
  cvUrl: "#", 

  // Tautan Media Sosial
  socials: {
    github: "https://github.com/Kayshin25",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com/4Kysh",
    email: "mailto:khautalkhan2009@gmail.com"
  },

  // Deskripsi Diri di Halaman About
  about: {
    heading: "Siapa Khautal?",
    textParagraph1: "Saya Muhammad Khautal Ishomi Yanuar merupakan pelajar dari Program Keahlian Rekayasa Perangkat Lunak di SMK Negeri 2 Surakarta. Saya seorang developer yang sedang berkembang dan berminat pada dunia Developing game indie pixel dan juga fantasi serta amatir dalam membuat asset pixel",
    textParagraph2: "Saya percaya bahwa game bukan sekadar hiburan, tetapi juga media untuk bercerita, menginspirasi, dan membangun komunitas. Dengan menggabungkan keahlian teknis sebagai developer dan visi artistik sebagai storywritter, saya berusaha menciptakan pengalaman yang imersif, berkesan, dan bermakna bagi setiap pemain."
  },

  // Statistik di Halaman About
  stats: [
    { num: "10+", label: "Proyek Selesai" },
    { num: "5+", label: "Sertifikasi" },
    { num: "2+", label: "Tahun Pengalaman" }
  ],

  // Daftar Keahlian & Teknologi
  skills: [
    { 
      name: "Frontend Development", 
      desc: "HTML5, CSS3, Vanilla JS, Responsive Design", 
      icon: "fa-brands fa-html5", 
      color: "#e34c26" 
    },
    { 
      name: "Backend & Server", 
      desc: "Node.js, React, PHP, Laravel", 
      icon: "fa-brands fa-node-js", 
      color: "#3c873a" 
    },
    { 
      name: "Database & Cloud", 
      desc: "Supabase, MySQL, Firebase", 
      icon: "fa-solid fa-database", 
      color: "#00ce9b" 
    },
    { 
      name: "IT Training & Mentoring", 
      desc: "Enuma Technology, Penilaian Hasil Belajar, Workshop", 
      icon: "fa-solid fa-sliders", 
      color: "#a855f7" 
    }
  ],

  // Riwayat Pengalaman Kerja / Pelatihan
  timeline: [
    { 
      date: "2026", 
      title: "Game jam", 
      org: "Campfire Solo", 
      desc: "Membuat game sederhana menggunakan gamemaker dan godot." 
    },
    { 
      date: "2026", 
      title: "Workshop Game Dev", 
      org: "TSU 2026", 
      desc: "mempelajari dasar dasar dalam mengguanakan aplikasi godot,serta memahami alur dalam pembuatan game " 
    },
    { 
      date: "2025", 
      title: "Desain Web", 
      org: "Bytefest 2025", 
      desc: "Mendalami dasar-dasar desain UI/UX, alur kerja pengembangan web, serta teknik penempatan aset grafis yang efektif." 
    }
  ]
};

// 2. Data Proyek Portofolio
const projectsData = [
  {
    id: 1,
    title: 'Valleycamp',
    description: 'Platform komunitas untuk menyampaikai inspirasi desain Stardew valley map yang dihubungkan langsung dengan website Stardewvalleymapping .',
    image_url: './assets/valleycamp.png',
    tech_stack: ['HTML5', 'CSS3', 'JavaScript', 'React'],
    project_url: 'https://github.com/Kayshin25/valleycamp',
    category: 'Web',
    order_index: 1
  },
  {
    id: 2,
    title: 'Kyocard',
    description: 'Sebuah website pribadi yang digunakan sebagai linktree.',
    image_url: './assets/kyocard.png',
    tech_stack: ['Html', 'CSs', 'JS'],
    project_url: 'https://github.com/Kayshin25/CardProfile',
    category: 'Web',
    order_index: 2
  },
  {
    id: 3,
    title: 'Game',
    description: 'Game platformer sederhana yang dibuat menggunakan godot bertemakan action rpg serta animasi.',
    image_url: './assets/game1.png',
    tech_stack: ['gdscript'],
    project_url: 'https://github.com/Kayshin25/game',
    category: 'Game',
    order_index: 3
  }
];


