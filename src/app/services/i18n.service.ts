import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { L, Lang } from '../data/types';
import { Dict, en } from '../i18n/en';
import { tr } from '../i18n/tr';

const KEY = 'lang';
const dicts: Record<Lang, Dict> = { en, tr };

@Injectable({ providedIn: 'root' })
export class I18nService {
  private doc = inject(DOCUMENT);
  readonly lang = signal<Lang>(this.initial());
  readonly t = computed(() => dicts[this.lang()]);

  constructor() {
    effect(() => {
      const lang = this.lang();
      const d = dicts[lang];
      this.doc.documentElement.lang = lang;
      this.doc.title = d.meta.title;
      this.setMeta('meta[name="description"]', d.meta.description);
      this.setMeta('meta[property="og:title"]', d.meta.title);
      this.setMeta('meta[property="og:description"]', d.meta.description);
      this.setMeta('meta[name="twitter:title"]', d.meta.title);
      this.setMeta('meta[name="twitter:description"]', d.meta.description);
      this.setMeta('meta[property="og:locale"]', lang === 'tr' ? 'tr_TR' : 'en_US');
      try { localStorage.setItem(KEY, lang); } catch { /* ignore */ }
    });
  }

  toggle(): void {
    this.lang.update((l) => (l === 'en' ? 'tr' : 'en'));
  }

  /** Pick the current-language string from a localized value. */
  l(v: L): string {
    return v[this.lang()];
  }

  /** Pick the current-language list of strings. */
  l2(v: Record<Lang, string[]>): string[] {
    return v[this.lang()];
  }

  private setMeta(selector: string, value: string): void {
    this.doc.head.querySelector(selector)?.setAttribute('content', value);
  }

  private initial(): Lang {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === 'en' || saved === 'tr') return saved;
    } catch { /* ignore */ }
    return typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('tr') ? 'tr' : 'en';
  }
}
