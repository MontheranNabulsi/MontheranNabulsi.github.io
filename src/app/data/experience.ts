import { IconName, L } from './types';

export type EntryType = 'work' | 'education' | 'certificate';

export interface Entry {
  id: string;
  type: EntryType;
  title: L;
  org: L;
  date: L;
  icon: IconName;
  bullets: L[];
  url?: string; // certificate URL: button hidden when absent
}

export const experience: Entry[] = [
  {
    id: 'fix', type: 'work', icon: 'briefcase',
    title: { en: 'Export and Business Development Intern', tr: 'İhracat ve İş Geliştirme Stajyeri' },
    org: { en: 'FIX Danışmanlık A.Ş., Ankara', tr: 'FIX Danışmanlık A.Ş., Ankara' },
    date: { en: 'Feb 2026 – May 2026', tr: 'Şub 2026 – May 2026' },
    bullets: [
      { en: 'Coordinated with internal and external stakeholders and supported project schedules to keep work on track with timelines and deliverables.', tr: 'İç ve dış paydaşlarla koordinasyon sağladım; proje takvimlerini destekleyerek işlerin zamanında ilerlemesine yardımcı oldum.' },
      { en: 'Prepared Excel reports and organized customer databases for management review.', tr: 'Yönetim incelemesi için Excel raporları hazırladım ve müşteri veritabanlarını düzenledim.' },
      { en: 'Communicated with prospective customers and partners across international markets.', tr: 'Uluslararası pazarlardaki potansiyel müşteri ve iş ortaklarıyla iletişim kurdum.' },
    ],
  },
  {
    id: 'irmarinetech', type: 'work', icon: 'server',
    title: { en: 'Software Development Intern', tr: 'Yazılım Geliştirme Stajyeri' },
    org: { en: 'IRMARINETECH (FLIR Türkiye distributor), Istanbul', tr: 'IRMARINETECH (FLIR Türkiye distribütörü), İstanbul' },
    date: { en: 'Mar 2024 – May 2024', tr: 'Mar 2024 – May 2024' },
    bullets: [
      { en: 'Deployed OpenSeaMap on a virtual machine server and integrated it with a radar server.', tr: 'OpenSeaMap\'i bir sanal makine sunucusuna kurdum ve bir radar sunucusuyla entegre ettim.' },
      { en: 'Worked on interactive web mapping applications and tile generation (map server configuration, tile rendering).', tr: 'Etkileşimli web harita uygulamaları ve karo (tile) üretimi üzerinde çalıştım (harita sunucusu yapılandırması, tile render).' },
      { en: 'Tech: Mapnik, TileServer, GeoServer, TileCache/GeoWebCache, PostGIS, PostgreSQL.', tr: 'Teknolojiler: Mapnik, TileServer, GeoServer, TileCache/GeoWebCache, PostGIS, PostgreSQL.' },
    ],
  },
  {
    id: 'piksel', type: 'work', icon: 'code',
    title: { en: 'Software Development Intern', tr: 'Yazılım Geliştirme Stajyeri' },
    org: { en: 'PİKSEL Bilişim Teknolojileri, Ankara', tr: 'PİKSEL Bilişim Teknolojileri, Ankara' },
    date: { en: 'Jul 2023 – Aug 2023', tr: 'Tem 2023 – Ağu 2023' },
    bullets: [
      { en: 'Developed a full-stack web application with the MERN stack (MongoDB, Express.js, React, Node.js) across the full development lifecycle: design, coding, testing and deployment.', tr: 'MERN yığını (MongoDB, Express.js, React, Node.js) ile tam geliştirme döngüsünde (tasarım, kodlama, test ve yayına alma) full-stack bir web uygulaması geliştirdim.' },
      { en: 'Learned Vue.js for a student-metaverse nightclub loyalty web application.', tr: 'Öğrenci metaverse gece kulübü sadakat web uygulaması için Vue.js öğrendim.' },
      { en: 'Tech: React, Node.js, Vue.js, MySQL, Git, JavaScript, TypeScript.', tr: 'Teknolojiler: React, Node.js, Vue.js, MySQL, Git, JavaScript, TypeScript.' },
    ],
  },
  {
    id: 'ankara', type: 'education', icon: 'graduation',
    title: { en: 'B.Eng. Computer Engineering', tr: 'Lisans, Bilgisayar Mühendisliği' },
    org: { en: 'Ankara University, Ankara', tr: 'Ankara Üniversitesi, Ankara' },
    date: { en: '2019 – 2024', tr: '2019 – 2024' },
    bullets: [
      { en: 'Fully English-taught program.', tr: 'Tamamen İngilizce eğitim veren program.' },
      { en: 'Coursework: Data Structures and Algorithms, Object-Oriented Design, Software Engineering, Server-Side Web Programming, JavaScript, Database Management, Machine Learning, Information Security.', tr: 'Dersler: Veri Yapıları ve Algoritmalar, Nesne Yönelimli Tasarım, Yazılım Mühendisliği, Sunucu Taraflı Web Programlama, JavaScript, Veritabanı Yönetimi, Makine Öğrenmesi, Bilgi Güvenliği.' },
    ],
  },
  {
    id: 'tf', type: 'certificate', icon: 'award',
    title: { en: 'Introduction to Machine Learning with TensorFlow', tr: 'TensorFlow ile Makine Öğrenmesine Giriş' },
    org: { en: 'Udacity, Nanodegree', tr: 'Udacity, Nanodegree' },
    date: { en: 'Feb 2026', tr: 'Şub 2026' },
    bullets: [],
  },
  {
    id: 'ai', type: 'certificate', icon: 'award',
    title: { en: 'AI Practitioner Training', tr: 'Yapay Zekâ Uygulayıcı Eğitimi' },
    org: { en: 'Gigaverse & Tech4Good', tr: 'Gigaverse & Tech4Good' },
    date: { en: 'Sep 2025 – Nov 2025', tr: 'Eyl 2025 – Kas 2025' },
    bullets: [],
  },
  {
    id: 'git', type: 'certificate', icon: 'award',
    title: { en: 'Git & GitHub: The Practical Guide', tr: 'Git & GitHub: Uygulamalı Rehber' },
    org: { en: 'Udemy', tr: 'Udemy' },
    date: { en: 'Jul 2025', tr: 'Tem 2025' },
    bullets: [],
  },
];
