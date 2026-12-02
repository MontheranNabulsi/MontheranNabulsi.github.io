import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { experience } from '../data/experience';
import { I18nService } from '../services/i18n.service';
import { Icon } from './icon';
import { Reveal } from './reveal';

@Component({
  selector: 'app-experience',
  imports: [Icon, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t();
    <section id="experience" class="section bg-alt" aria-labelledby="exp-title">
      <div class="container-x">
        <div class="text-center">
          <div class="divider" aria-hidden="true"></div>
          <p class="eyebrow" reveal>{{ t.experience.eyebrow }}</p>
          <h2 id="exp-title" class="section-title" reveal>{{ t.experience.title }}</h2>
        </div>
        <div class="mt-12 grid gap-6 md:grid-cols-2">
          @for (e of items; track e.id; let i = $index) {
            <article class="card card-hover p-6" [reveal]="i % 2">
              <div class="flex items-start gap-4">
                <span class="tile shrink-0" [class]="'tile-' + e.type"><app-icon [name]="e.icon" [size]="22" /></span>
                <div class="min-w-0 flex-1">
                  <div class="flex flex-wrap items-start justify-between gap-2">
                    <h3 class="font-display text-lg leading-snug font-bold">{{ i18n.l(e.title) }}</h3>
                    <span class="date-pill">{{ i18n.l(e.date) }}</span>
                  </div>
                  <p class="mt-1 text-sm font-medium text-accent">{{ i18n.l(e.org) }}</p>
                  <p class="type-badge mt-2" [class]="'type-' + e.type">{{ t.experience[e.type] }}</p>
                </div>
              </div>
              @if (e.bullets.length) {
                <ul class="mt-5 space-y-2 text-sm leading-6 text-muted">
                  @for (b of e.bullets; track b.en) {
                    <li class="flex gap-2"><span class="mt-1 text-accent"><app-icon name="chevron" [size]="14" /></span><span>{{ i18n.l(b) }}</span></li>
                  }
                </ul>
              }
              @if (e.url) {
                <a [href]="e.url" target="_blank" rel="noopener noreferrer" class="btn btn-outline mt-5 text-sm">{{ t.experience.view }}</a>
              }
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class Experience {
  protected i18n = inject(I18nService);
  protected items = experience;
}
