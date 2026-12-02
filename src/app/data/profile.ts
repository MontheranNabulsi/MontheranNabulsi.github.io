import { L } from './types';

export const profile = {
  name: 'Monther Nabulsi',
  firstName: 'Monther',
  lastName: 'Nabulsi',
  email: 'm.nabulsi00@gmail.com',
  phone: '+90 552 850 31 80',
  showPhone: true,
  github: 'https://github.com/MontheranNabulsi',
  linkedin: 'https://www.linkedin.com/in/montherannabulsi/',
  siteUrl: 'https://montherannabulsi.github.io',
  /** Set to true only when public/cv.pdf exists. */
  hasCv: false,
  roles: [
    { en: 'Software Developer', tr: 'Yazılım Geliştirici' },
    { en: 'Front-End Developer', tr: 'Front-End Geliştirici' },
    { en: 'Full-Stack Web Developer', tr: 'Full-Stack Web Geliştirici' },
  ] as L[],
  tagline: {
    en: 'Building responsive, user-friendly web interfaces and scalable applications.',
    tr: 'Duyarlı, kullanıcı dostu web arayüzleri ve ölçeklenebilir uygulamalar geliştiriyorum.',
  } as L,
  location: { en: 'Ankara, Türkiye', tr: 'Ankara, Türkiye' } as L,
  bio: {
    en: [
      'Computer Engineer (Ankara University, 2024; fully English-taught) with a passion for building scalable web applications and design systems. I like drawing cohesive design systems that improve user experience.',
      'I build modern, responsive, user-friendly interfaces with HTML5, CSS3, JavaScript and Tailwind CSS, with experience in React, Angular, Node.js and databases. Three internships in software development and business development gave me exposure to the full development lifecycle, from requirements to deployment, and to coordinating with internal and external teams.',
      'Trilingual (Arabic, Turkish, English); detail-oriented, creative and solution-focused. I am based in Ankara, Türkiye, value humble collaboration and treat challenges as learning opportunities.',
    ],
    tr: [
      'Bilgisayar Mühendisi (Ankara Üniversitesi, 2024; tamamen İngilizce eğitim). Ölçeklenebilir web uygulamaları ve tasarım sistemleri geliştirmeyi seviyorum. Kullanıcı deneyimini iyileştiren tutarlı tasarım sistemleri beni heyecanlandırıyor.',
      'HTML5, CSS3, JavaScript ve Tailwind CSS ile modern, duyarlı ve kullanıcı dostu arayüzler geliştiriyorum. React, Angular, Node.js ve veritabanı deneyimim var. Yazılım geliştirme ve iş geliştirme alanındaki üç stajım, gereksinimlerden yayına kadar tüm geliştirme sürecini ve iç ve dış ekiplerle koordinasyonu görmemi sağladı.',
      'Üç dilliyim (Arapça, Türkçe, İngilizce); detaylara önem veririm, yaratıcıyım ve çözüm odaklıyım. Ankara, Türkiye\'de yaşıyorum. Alçakgönüllü iş birliğine değer veriyorum ve zorlukları öğrenme fırsatı olarak görüyorum.',
    ],
  } as Record<'en' | 'tr', string[]>,
  languages: [
    { name: { en: 'Arabic', tr: 'Arapça' } as L, level: { en: 'Native', tr: 'Ana dil' } as L },
    { name: { en: 'English', tr: 'İngilizce' } as L, level: { en: 'Advanced', tr: 'İleri' } as L },
    { name: { en: 'Turkish', tr: 'Türkçe' } as L, level: { en: 'Advanced', tr: 'İleri' } as L },
  ],
  codeSnippet: {
    name: 'Monther Nabulsi',
    role: 'Software Developer',
    education: 'B.Eng. Computer Engineering',
    stack: ['Angular', 'Tailwind CSS', 'Node.js', 'MySQL'],
  },
};
