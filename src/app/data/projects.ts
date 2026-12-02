import { IconName, L } from './types';

export interface Project {
  id: string;
  title: L;
  description: L;
  tags: string[];
  repo: string;
  demo?: string;
  icon: IconName;
  highlight?: L;
}

export const projects: Project[] = [
  {
    id: 'portfolio',
    title: { en: 'This Portfolio', tr: 'Bu Portfolyo' },
    description: {
      en: 'A single-page, static portfolio built with Angular and Tailwind CSS. Responsive from phone to desktop, with dark and light themes, English and Turkish, keyboard-friendly navigation and SEO basics in place.',
      tr: 'Angular ve Tailwind CSS ile geliştirilmiş tek sayfalık, statik bir portfolyo. Telefondan masaüstüne duyarlı; koyu ve açık tema, İngilizce ve Türkçe, klavye ile gezinme ve temel SEO çalışmaları içerir.',
    },
    tags: ['Angular', 'TypeScript', 'Tailwind CSS', 'i18n', 'SEO'],
    repo: 'https://github.com/MontheranNabulsi/MontheranNabulsi.github.io',
    icon: 'monitor',
    // Measured with Lighthouse on the production build (mobile): performance 97, accessibility 100, best practices 100, SEO 100.
    highlight: { en: 'Lighthouse: 97 · 100 · 100 · 100', tr: 'Lighthouse: 97 · 100 · 100 · 100' },
  },
  {
    id: 'moviecorn',
    title: { en: 'movieCorn', tr: 'movieCorn' },
    description: {
      en: 'A responsive movie discovery app with a cinematic hero, search, sorting, movie detail modals and a watchlist saved in the browser. It runs on a built-in sample dataset.',
      tr: 'Sinematik bir hero bölümü, arama, sıralama, film detay pencereleri ve tarayıcıda saklanan bir izleme listesi olan duyarlı bir film keşif uygulaması. Yerleşik örnek veri kümesiyle çalışır.',
    },
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui'],
    repo: 'https://github.com/MontheranNabulsi/movieCorn',
    demo: 'https://montherannabulsi.github.io/movieCorn/',
    icon: 'film',
    highlight: { en: 'React + TypeScript', tr: 'React + TypeScript' },
  },
  {
    id: 'aidnexus',
    title: { en: 'AidNexus', tr: 'AidNexus' },
    description: {
      en: 'An AI first-aid assistant MVP. Upload a photo of an injury and Google Gemini returns short, step-by-step first-aid guidance together with a medical disclaimer.',
      tr: 'Yapay zekâ destekli bir ilk yardım asistanı MVP\'si. Yaralanma fotoğrafı yüklenir; Google Gemini kısa, adım adım ilk yardım önerileri ve bir tıbbi uyarı notu döndürür.',
    },
    tags: ['Python', 'Streamlit', 'Google Gemini'],
    repo: 'https://github.com/MontheranNabulsi/first-aid-ai-agent',
    icon: 'heart-pulse',
    highlight: { en: 'Gemini multimodal', tr: 'Gemini çok modlu' },
  },
  {
    id: 'marketplace',
    title: { en: 'Marketplace', tr: 'Marketplace' },
    description: {
      en: 'A marketplace platform built in sprints: a React Native mobile app, a Node.js and Express REST API, and a local MongoDB database. The API and app are set up; connecting them is the next step.',
      tr: 'Sprintler halinde geliştirilen bir pazar yeri platformu: React Native mobil uygulama, Node.js ve Express REST API ve yerel MongoDB veritabanı. API ve uygulama kuruldu; sıradaki adım bunları birbirine bağlamak.',
    },
    tags: ['React Native', 'Expo', 'Node.js', 'Express', 'TypeScript', 'MongoDB'],
    repo: 'https://github.com/MontheranNabulsi/product-sprints',
    icon: 'store',
    highlight: { en: 'In progress', tr: 'Devam ediyor' },
  },
];
