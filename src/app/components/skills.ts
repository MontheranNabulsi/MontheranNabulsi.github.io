import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { skillGroups } from '../data/skills';
import { I18nService } from '../services/i18n.service';
import { Icon } from './icon';
import { Reveal } from './reveal';

@Component({
  selector: 'app-skills',
  imports: [Icon, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t();
    <section id="skills" class="section bg-alt" aria-labelledby="skills-title">
      <div class="container-x">
        <div class="text-center">
          <div class="divider" aria-hidden="true"></div>
          <p class="eyebrow" reveal>{{ t.skills.eyebrow }}</p>
          <h2 id="skills-title" class="section-title" reveal>{{ t.skills.title }}</h2>
        </div>
        <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          @for (g of groups; track g.id; let i = $index) {
            <article class="card card-hover p-6" [reveal]="i % 3">
              <span class="tile"><app-icon [name]="g.icon" [size]="22" /></span>
              <h3 class="mt-4 font-display text-lg font-bold">{{ i18n.l(g.title) }}</h3>
              <ul class="mt-4 flex flex-wrap gap-2">
                @for (item of g.items; track item) { <li class="pill">{{ item }}</li> }
                @for (item of g.localized ?? []; track item.en) { <li class="pill">{{ i18n.l(item) }}</li> }
              </ul>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class Skills {
  protected i18n = inject(I18nService);
  protected groups = skillGroups;
}
