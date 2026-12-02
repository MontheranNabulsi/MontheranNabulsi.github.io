import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { projects } from '../data/projects';
import { I18nService } from '../services/i18n.service';
import { Icon } from './icon';
import { Reveal } from './reveal';

@Component({
  selector: 'app-projects',
  imports: [Icon, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t();
    <section id="projects" class="section bg-page" aria-labelledby="projects-title">
      <div class="container-x">
        <div class="text-center">
          <div class="divider" aria-hidden="true"></div>
          <p class="eyebrow" reveal>{{ t.projects.eyebrow }}</p>
          <h2 id="projects-title" class="section-title" reveal>{{ t.projects.title }}</h2>
        </div>
        <div class="mt-12 grid gap-6 md:grid-cols-2">
          @for (p of items; track p.id; let i = $index) {
            <article class="card card-hover flex flex-col p-6" [reveal]="i % 2">
              <div class="flex items-start justify-between">
                <span class="tile"><app-icon [name]="p.icon" [size]="22" /></span>
                <div class="flex gap-2">
                  @if (p.demo) {
                    <a class="icon-btn square" [href]="p.demo" target="_blank" rel="noopener noreferrer" [attr.aria-label]="t.projects.demo + ': ' + i18n.l(p.title)"><app-icon name="external" [size]="16" /></a>
                  }
                  <a class="icon-btn square" [href]="p.repo" target="_blank" rel="noopener noreferrer" [attr.aria-label]="t.projects.repo + ': ' + i18n.l(p.title)"><app-icon name="github" [size]="16" /></a>
                </div>
              </div>
              @if (p.highlight) { <p class="badge-amber mt-4 self-start">✦ {{ i18n.l(p.highlight) }}</p> }
              <h3 class="mt-4 font-display text-xl font-bold">{{ i18n.l(p.title) }}</h3>
              <p class="mt-2 flex-1 leading-7 text-muted">{{ i18n.l(p.description) }}</p>
              <ul class="mt-5 flex flex-wrap gap-2">
                @for (tag of p.tags; track tag) { <li class="pill">{{ tag }}</li> }
              </ul>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class Projects {
  protected i18n = inject(I18nService);
  protected items = projects;
}
