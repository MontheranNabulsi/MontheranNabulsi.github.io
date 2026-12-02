import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { experience } from '../data/experience';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { technologyCount } from '../data/skills';
import { I18nService } from '../services/i18n.service';
import { Counter } from './counter';
import { Icon } from './icon';
import { Reveal } from './reveal';

@Component({
  selector: 'app-about',
  imports: [Icon, Counter, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t();
    <section id="about" class="section bg-page" aria-labelledby="about-title">
      <div class="container-x grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p class="eyebrow" reveal>{{ t.about.eyebrow }}</p>
          <h2 id="about-title" class="section-title" reveal>{{ t.about.title }}</h2>
          <div class="mt-6 space-y-4 text-muted" reveal="1">
            @for (para of i18n.l2(p.bio); track $index) { <p class="leading-7">{{ para }}</p> }
          </div>
          <ul class="mt-6 space-y-3" reveal="2">
            <li class="flex items-start gap-3"><span class="tile tile-sm"><app-icon name="map-pin" [size]="16" /></span><span><span class="sr-only">{{ t.about.location }}: </span>{{ i18n.l(p.location) }}</span></li>
            <li class="flex items-start gap-3"><span class="tile tile-sm"><app-icon name="graduation" [size]="16" /></span><span><span class="sr-only">{{ t.about.education }}: </span>{{ t.about.educationValue }}</span></li>
            <li class="flex items-start gap-3"><span class="tile tile-sm"><app-icon name="globe" [size]="16" /></span><span><span class="sr-only">{{ t.about.languages }}: </span>{{ langLine() }}</span></li>
          </ul>
          <ul class="mt-5 flex flex-wrap gap-2" reveal="3">
            @for (lg of p.languages; track lg.name.en) {
              <li class="lang-chip"><strong class="font-display text-accent">{{ i18n.l(lg.name) }}</strong><span class="font-mono text-xs text-muted">· {{ i18n.l(lg.level) }}</span></li>
            }
          </ul>
        </div>
        <div class="grid grid-cols-2 gap-4">
          @for (s of stats(); track s.label; let i = $index) {
            <div class="card flex flex-col items-center justify-center px-4 py-8 text-center" [reveal]="i + 1">
              <div class="font-display text-4xl font-extrabold sm:text-5xl" [class]="s.cls"><app-counter [to]="s.value" /></div>
              <div class="mt-2 text-sm text-muted">{{ s.label }}</div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class About {
  protected i18n = inject(I18nService);
  protected p = profile;
  protected langLine = computed(() => profile.languages.map((l) => `${this.i18n.l(l.name)}: ${this.i18n.l(l.level)}`).join(' | '));
  protected stats = computed(() => {
    const a = this.i18n.t().about;
    return [
      { label: a.statProjects, value: projects.length, cls: 'text-accent' },
      { label: a.statInternships, value: experience.filter((e) => e.type === 'work').length, cls: 'text-ok' },
      { label: a.statLanguages, value: profile.languages.length, cls: 'text-info' },
      { label: a.statTech, value: technologyCount, cls: 'text-warm' },
    ];
  });
}
