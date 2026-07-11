import { Certificate, Skill, Project, Profile } from './types';
import heroAvatar from './assets/images/automation_hero_avatar_1783681900506.jpg';

export const profileData: Profile = {
  name: 'Farrel Al Ghozali',
  categoryLabel: 'Sistem Kontrol & Otomasi Industri',
  title: 'PLC & Industrial Automation Engineer',
  intro: 'Mewujudkan efisiensi industri melalui logika kontrol presisi, wiring panel PUIL terstandarisasi, dan desain antarmuka HMI/SCADA interaktif. Berpengalaman dalam menjuarai berbagai kompetisi otomasi industri nasional dan regional.',
  aboutHeader: 'Membangun Solusi Kontrol Cerdas & Presisi',
  aboutSubHeader: 'Spesialis Otomasi dengan Dedikasi Mutu Tinggi',
  aboutPara1: 'Saya adalah seorang spesialis di bidang Otomasi Industri & Sistem Kontrol Elektrikal. Fokus saya terletak pada perancangan arsitektur logika PLC, integrasi antarmuka visual HMI/SCADA, serta implementasi kabel panel (wiring) industri yang sesuai dengan standardisasi nasional PUIL (Persyaratan Umum Instalasi Listrik).',
  aboutPara2: 'Dengan landasan kompetensi teknis yang kuat, saya telah dipercaya mewakili institusi dalam berbagai perlombaan prestisius. Di antaranya meraih Juara 1 PLC Competition FST Fest 2024 serta menyabet Juara 2 Industrial Control LKS Tingkat Provinsi Banten 2024.',
  aboutPara3: 'Melalui pengalaman tersebut, saya terlatih menyusun kode program ladder/SFC yang optimal, melakukan troubleshooting perangkat keras listrik secara kilat di bawah tekanan, serta mengonfigurasi jaringan industri (Modbus TCP/RTU) untuk pelaporan data berbasis IoT Cloud.',
  avatarUrl: heroAvatar
};


export const certificatesData: Certificate[] = [
  {
    id: '1',
    title: 'Juara 1 PLC Competition',
    event: 'FST Fest 2024',
    institution: 'Universitas Faletehan',
    badge: 'Juara 1',
    badgeColor: 'from-amber-400 to-yellow-600 shadow-amber-500/20 text-amber-950',
    year: '2024',
    category: 'Competition',
    description: 'Meraih peringkat pertama dalam kompetisi pemrograman PLC tingkat regional. Berhasil memecahkan studi kasus otomatisasi sistem penyortiran barang berbasis conveyor belt menggunakan PLC Omron dengan durasi tercepat dan efisiensi logic terbaik.',
    image: 'gambar/sertifikat-fst-fest..jpg',
    technicalDetails: [
      'Pemrograman Omron CP1E & CP1H',
      'Desain Logic Berurutan (Sequential Programming)',
      'Optimasi Cycle-Time Sistem',
      'Integrasi Sensor Proximity & Optik'
    ]
  },
  {
    id: '2',
    title: 'Juara 2 LKS Industrial Control',
    event: 'LKS SMK Tingkat Provinsi Banten 2024',
    institution: 'Dinas Pendidikan Provinsi Banten',
    badge: 'Juara 2',
    badgeColor: 'from-slate-300 to-slate-500 shadow-slate-400/20 text-slate-950',
    year: '2024',
    category: 'Competition',
    description: 'Mewakili daerah dalam Lomba Kompetensi Siswa (LKS) tingkat Provinsi Banten pada bidang Industrial Control. Ujian meliputi instalasi panel listrik industri, pemrograman PLC Schneider Zelio/M221, troubleshooting hardware, serta kalibrasi sensor.',
    image: 'gambar/piagam-lks-provinsi..jpg',
    technicalDetails: [
      'Wiring Panel Kontrol Standar PUIL 2011',
      'Pemrograman PLC Schneider EcoStruxure Machine Basic',
      'Konfigurasi Variable Frequency Drive (VFD)',
      'Troubleshooting Rangkaian Kontrol Elektromagnetik'
    ]
  },
  {
    id: '3',
    title: 'Peserta Lomba PLC Nasional',
    event: 'Maestro Fest 2024',
    institution: 'Politeknik Astra',
    badge: 'Peserta',
    badgeColor: 'from-blue-400 to-indigo-600 shadow-blue-500/20 text-white',
    year: '2024',
    category: 'Competition',
    description: 'Menjadi salah satu finalis terpilih dalam ajang kompetisi otomatisasi tingkat nasional Maestro Fest di Politeknik Astra. Berkompetisi menyelesaikan kasus industri kompleks menggunakan PLC modular tingkat lanjut.',
    image: 'gambar/sertifikat-maestro-fest..jpg',
    technicalDetails: [
      'Pemrograman Otomasi Terdistribusi',
      'Interfacing HMI ke PLC Siemens S7-1200',
      'Desain Sistem Pneumatik & Hidrolik',
      'Analisis Safety System Mesin Industri'
    ]
  },
  {
    id: '4',
    title: 'Peserta WECON Tech Competition',
    event: 'Lomba PLC & HMI Wecon 2026',
    institution: 'Wecon Technology',
    badge: 'Peserta',
    badgeColor: 'from-cyan-400 to-blue-600 shadow-cyan-500/20 text-white',
    year: '2026',
    category: 'Competition',
    description: 'Berpartisipasi dalam kompetisi teknologi global yang diselenggarakan oleh Wecon Technology. Kompetisi difokuskan pada pemrograman PLC Wecon LX Series dan desain interface HMI Haiwell/Wecon yang interaktif untuk monitoring real-time.',
    image: 'gambar/sertifikat-wecon..jpg',
    technicalDetails: [
      'Pemrograman PLC Wecon LX3V / LX5V',
      'Desain Layar HMI Wecon LeviSeries / PI Series',
      'Komunikasi Modbus TCP/RTU',
      'IoT Cloud Integration untuk Remote Monitoring'
    ]
  },
  {
    id: '5',
    title: 'Peserta Workshop PLC & HMI',
    event: 'Workshop Otomasi Industri',
    institution: 'Universitas Faletehan',
    badge: 'Workshop',
    badgeColor: 'from-emerald-400 to-teal-600 shadow-emerald-500/20 text-white',
    year: '2024',
    category: 'Workshop',
    description: 'Mengikuti workshop intensif mengenai integrasi PLC Omron dengan HMI Haiwell. Fokus pelatihan pada pembuatan arsitektur komunikasi data, pembuatan alarm logging, dan pembuatan visualisasi trend industri.',
    image: 'gambar/sertifikat-workshop-uf..jpg',
    technicalDetails: [
      'Integrasi Serial RS232 / RS485',
      'Konfigurasi Haiwell Cloud HMI',
      'Sistem Alarm & Historical Data Logging',
      'Desain Antarmuka User-Friendly untuk Operator'
    ]
  },
  {
    id: '6',
    title: 'Peserta Lomba Poster',
    event: 'RDK Competition 1447 H',
    institution: 'Universitas Sultan Ageng Tirtayasa (UNTIRTA)',
    badge: 'Peserta',
    badgeColor: 'from-pink-400 to-purple-600 shadow-pink-500/20 text-white',
    year: '2025',
    category: 'Design',
    description: 'Menyalurkan kreativitas visual dalam ajang desain poster edukatif berskala regional. Menampilkan visualisasi konsep harmoni teknologi dan spiritualitas dalam format infografis yang modern dan estetis.',
    image: 'gambar/sertifikat-poster-untirta..jpg',
    technicalDetails: [
      'Desain Grafis & Komposisi Visual',
      'Ilustrasi Konsep & Tipografi',
      'Penyampaian Informasi Infografis Medis/Teknis',
      'Pengolahan Warna & Kontras Tinggi'
    ]
  },
  {
    id: '7',
    title: 'Peserta Electrical Skill Competition',
    event: 'PLC Competition HIMATEKLIS 2025',
    institution: 'Politeknik Negeri Madiun',
    badge: 'Peserta',
    badgeColor: 'from-teal-400 to-emerald-600 shadow-teal-500/20 text-white',
    year: '2025',
    category: 'Competition',
    description: 'Berkompetisi secara nasional dalam menyelesaikan tantangan kelistrikan dan kontrol listrik. Menguji kemampuan merancang kontrol motor 3 fasa, instalasi inverter (VFD), serta pemrograman kontrol logika terprogram (PLC) dengan standardisasi tinggi.',
    image: 'gambar/Sertifikat_esc_pnm..jpg',
    technicalDetails: [
      'Kontrol Motor AC 3 Fasa (DOL, Star-Delta)',
      'Pemrograman PLC Industri Terstandar',
      'Wiring dan Commissioning Hardware',
      'Analisis Keamanan Kelistrikan (K3 Listrik)'
    ]
  },
  {
    id: '8',
    title: 'Pemateri Workshop APEX',
    event: 'Automation & PLC Engineering Experience',
    institution: 'APEX Automation Community',
    badge: 'Pemateri',
    badgeColor: 'from-purple-400 to-violet-600 shadow-purple-500/20 text-white',
    year: '2025',
    category: 'Workshop',
    description: 'Bertindak sebagai pembicara utama dan mentor dalam workshop APEX. Membagikan materi mengenai praktik terbaik pemrograman PLC dasar hingga menengah serta tips instalasi hardware yang aman kepada mahasiswa dan teknisi muda.',
    image: 'gambar/sertifikat_pemateri_apex..jpg',
    technicalDetails: [
      'Public Speaking & Pengajaran Teknis',
      'Penyusunan Silabus Modul PLC & HMI',
      'Demo Praktik Live Wiring & Coding',
      'Mentoring Kelompok Troubleshooting Rangkaian'
    ]
  },
  {
    id: '9',
    title: 'Peserta Technocorner 2026',
    event: 'Technocorner National PLC Competition',
    institution: 'Universitas Gadjah Mada (UGM)',
    badge: 'Peserta',
    badgeColor: 'from-sky-400 to-cyan-600 shadow-sky-500/20 text-white',
    year: '2026',
    category: 'Competition',
    description: 'Berpartisipasi dalam salah satu ajang kompetisi teknologi paling bergengsi di Indonesia, Technocorner UGM. Berkompetisi mengendalikan sistem miniatur pabrik (MPS) otomatis berbasis PLC berkecepatan tinggi.',
    image: 'gambar/Sertifikat Technocorner..jpg',
    technicalDetails: [
      'Interfacing Sensor & Actuator Industri',
      'Pemrograman State Machine (SFC / Grafcet)',
      'Optimasi Kecepatan Eksekusi Logic',
      'Kalibrasi Akurasi Sorting & Assembly Miniatur'
    ]
  }
];

export const skillsData: Skill[] = [
  { name: 'PLC Programming (Omron, Schneider, Siemens)', level: 92, category: 'PLC', iconName: 'Cpu' },
  { name: 'HMI & SCADA Interface Design (Haiwell, Wecon)', level: 88, category: 'HMI/SCADA', iconName: 'Monitor' },
  { name: 'Industrial Electrical Control & Wiring (PUIL)', level: 90, category: 'Electrical', iconName: 'Zap' },
  { name: 'VFD & Motor AC/DC Drive Configuration', level: 85, category: 'Electrical', iconName: 'Activity' },
  { name: 'Troubleshooting & Fault Finding System', level: 94, category: 'PLC', iconName: 'Wrench' },
  { name: 'Pneumatic & Hydraulic System Design', level: 80, category: 'Others', iconName: 'Wind' },
  { name: 'Vector Illustration & Graphic Poster Design', level: 78, category: 'Others', iconName: 'Palette' },
  { name: 'Modbus TCP/RTU & Industrial IoT Protocols', level: 83, category: 'PLC', iconName: 'Network' }
];

export const projectsData: Project[] = [
  {
    id: 'p1',
    title: 'Otomatisasi Sorting Conveyor Berbasis PLC',
    description: 'Sistem penyortiran barang otomatis berdasarkan ukuran dan jenis material logam/non-logam dengan efisiensi logic optimal.',
    tags: ['Omron PLC', 'Proximity Sensor', 'Conveyor', 'HMI'],
    image: 'https://picsum.photos/seed/conveyor/600/400',
    features: [
      'Penyortiran barang berkecepatan tinggi menggunakan High-Speed Counter',
      'Integrasi HMI Haiwell untuk monitoring jumlah barang & status conveyor',
      'Sistem deteksi kegagalan (fault warning) otomatis'
    ]
  },
  {
    id: 'p2',
    title: 'Panel Control Centrifugal Pump Star-Delta',
    description: 'Perancangan, perakitan, dan pengujian panel kontrol pompa air industri berkapasitas besar lengkap dengan proteksi beban lebih.',
    tags: ['Wiring Panel', 'Star-Delta', 'Thermal Overload', 'Amphere Meter'],
    image: 'https://picsum.photos/seed/panel/600/400',
    features: [
      'Transisi rangkaian Star ke Delta otomatis berbasis timer presisi',
      'Sistem emergency stop bersertifikat K3 kelistrikan',
      'Indikator visual kegagalan fase (Phase Failure Relay)'
    ]
  },
  {
    id: 'p3',
    title: 'Smart Monitoring SCADA via IoT Modbus',
    description: 'Sistem pengawasan parameter kelistrikan dan suhu ruangan server secara real-time berbasis Modbus RTU dan IoT Dashboard.',
    tags: ['Modbus TCP/RTU', 'Wecon HMI', 'IoT Cloud', 'Temperature Sensor'],
    image: 'https://picsum.photos/seed/iot/600/400',
    features: [
      'Sinkronisasi data multi-device menggunakan RS485 Modbus RTU',
      'Visualisasi grafik tren suhu & histori konsumsi daya',
      'Peringatan otomatis via Telegram Bot saat terjadi anomali listrik'
    ]
  }
];
