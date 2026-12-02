import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { profile } from '../data/profile';
import { I18nService } from '../services/i18n.service';
import { Icon } from './icon';
import { Reveal } from './reveal';

@Component({
  selector: 'app-contact',
  imports: [Icon, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t();
    <section id="contact" class="section bg-page" aria-labelledby="contact-title">
      <div class="container-x">
        <div class="text-center">
          <div class="divider" aria-hidden="true"></div>
          <p class="eyebrow" reveal>{{ t.contact.eyebrow }}</p>
          <h2 id="contact-title" class="section-title" reveal>{{ t.contact.title }}</h2>
          <p class="mx-auto mt-4 max-w-xl text-muted" reveal="1">{{ t.contact.intro }}</p>
        </div>
        <div class="mx-auto mt-12 grid max-w-4xl gap-8 md:grid-cols-2">
          <ul class="space-y-6" reveal="1">
            <li class="flex items-center gap-4">
              <span class="tile"><app-icon name="mail" [size]="20" /></span>
              <div class="min-w-0"><p class="font-mono text-xs tracking-widest text-muted uppercase">{{ t.contact.email }}</p><a class="break-all hover:text-accent" [href]="'mailto:' + p.email">{{ p.email }}</a></div>
            </li>
            @if (p.showPhone) {
              <li class="flex items-center gap-4">
                <span class="tile"><app-icon name="phone" [size]="20" /></span>
                <div><p class="font-mono text-xs tracking-widest text-muted uppercase">{{ t.contact.phone }}</p><a class="hover:text-accent" [href]="'tel:' + phoneHref">{{ p.phone }}</a></div>
              </li>
            }
            <li class="flex items-center gap-4">
              <span class="tile"><app-icon name="map-pin" [size]="20" /></span>
              <div><p class="font-mono text-xs tracking-widest text-muted uppercase">{{ t.contact.location }}</p><p>{{ i18n.l(p.location) }}</p></div>
            </li>
          </ul>
          <div class="card find-card p-6 text-center" reveal="2">
            <h3 class="font-display text-xl font-bold">{{ t.contact.findMe }}</h3>
            <p class="mt-2 text-sm text-muted">{{ t.contact.findMeText }}</p>
            <div class="mt-5 space-y-3 text-start">
              <a class="link-row" [href]="p.github" target="_blank" rel="noopener noreferrer"><app-icon name="github" [size]="20" />GitHub</a>
              <a class="link-row" [href]="p.linkedin" target="_blank" rel="noopener noreferrer"><app-icon name="linkedin" [size]="20" />LinkedIn</a>
              <a class="link-row" [href]="'mailto:' + p.email"><app-icon name="mail" [size]="20" />{{ t.contact.email }}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Contact {
  protected i18n = inject(I18nService);
  protected p = profile;
  protected phoneHref = profile.phone.replace(/\s/g, '');
}
