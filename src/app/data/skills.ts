import { IconName, L } from './types';

export interface SkillGroup {
  id: string;
  title: L;
  icon: IconName;
  items: string[];
  /** Items are translated labels instead of tech names. */
  localized?: L[];
  /** Counted in the "technologies" stat. */
  tech: boolean;
}

// Order follows the front-end-first rule. Only confirmed skills (kit/PROFILE.md).
export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend', icon: 'monitor', tech: true,
    title: { en: 'Front-End', tr: 'Front-End' },
    items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Angular', 'React'],
    localized: [
      { en: 'Responsive Design', tr: 'Duyarlı Tasarım' },
      { en: 'Mobile-Friendly UI', tr: 'Mobil Uyumlu Arayüz' },
      { en: 'UI/UX Principles', tr: 'UI/UX İlkeleri' },
    ],
  },
  {
    id: 'perf', icon: 'gauge', tech: false,
    title: { en: 'Web Performance & SEO', tr: 'Web Performansı ve SEO' },
    items: ['Lighthouse', 'JSON-LD'],
    localized: [
      { en: 'Semantic HTML', tr: 'Semantik HTML' },
      { en: 'Meta tags & Open Graph', tr: 'Meta etiketleri ve Open Graph' },
      { en: 'Image optimization', tr: 'Görsel optimizasyonu' },
      { en: 'Lazy loading', tr: 'Lazy loading' },
    ],
  },
  {
    id: 'languages', icon: 'code', tech: true,
    title: { en: 'Programming Languages', tr: 'Programlama Dilleri' },
    items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C', 'C++'],
  },
  {
    id: 'backend', icon: 'server', tech: true,
    title: { en: 'Back-End', tr: 'Back-End' },
    items: ['Node.js', 'Express.js', 'REST APIs', 'Ubuntu Linux'],
    localized: [{ en: 'Virtual Machine Management', tr: 'Sanal Makine Yönetimi' }],
  },
  {
    id: 'databases', icon: 'database', tech: true,
    title: { en: 'Databases', tr: 'Veritabanları' },
    items: ['MongoDB', 'SQL / MySQL'],
  },
  {
    id: 'tools', icon: 'wrench', tech: true,
    title: { en: 'Tools', tr: 'Araçlar' },
    items: ['Git', 'GitHub', 'npm', 'VS Code', 'IntelliJ IDEA', 'JUnit', 'Microsoft Office'],
  },
  {
    id: 'ml', icon: 'cpu', tech: true,
    title: { en: 'Data & Machine Learning', tr: 'Veri ve Makine Öğrenmesi' },
    items: ['TensorFlow', 'Keras', 'Scikit-learn', 'Pandas', 'NumPy'],
  },
  {
    id: 'concepts', icon: 'layers', tech: false,
    title: { en: 'Core Concepts', tr: 'Temel Kavramlar' },
    items: [],
    localized: [
      { en: 'Data Structures & Algorithms', tr: 'Veri Yapıları ve Algoritmalar' },
      { en: 'OOP', tr: 'Nesne Yönelimli Programlama' },
      { en: 'Software Engineering', tr: 'Yazılım Mühendisliği' },
    ],
  },
  {
    id: 'strengths', icon: 'sparkles', tech: false,
    title: { en: 'Strengths', tr: 'Güçlü Yönlerim' },
    items: [],
    localized: [
      { en: 'Teamwork', tr: 'Takım çalışması' },
      { en: 'Attention to detail', tr: 'Detaylara önem' },
      { en: 'Creativity', tr: 'Yaratıcılık' },
      { en: 'Problem solving', tr: 'Problem çözme' },
      { en: 'Discipline', tr: 'Disiplin' },
      { en: 'Fast learning', tr: 'Hızlı öğrenme' },
      { en: 'Time management', tr: 'Zaman yönetimi' },
      { en: 'Adaptability', tr: 'Uyum yeteneği' },
      { en: 'Communication', tr: 'İletişim' },
    ],
  },
];

/** Unique technology names, counted from the data above. */
export const technologyCount = new Set(
  skillGroups.filter((g) => g.tech).flatMap((g) => g.items.map((i) => i.toLowerCase())),
).size;
