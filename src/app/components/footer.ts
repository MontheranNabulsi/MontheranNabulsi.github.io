import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '../services/i18n.service';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t();
    <footer class="border-t border-line bg-page py-8">
      <div class="container-x flex flex-col items-center justify-between gap-3 text-sm text-muted md:flex-row">
        <a href="#home" class="font-display text-xl font-extrabold text-accent" aria-label="MN. Monther Nabulsi">MN<span class="text-peach">.</span></a>
        <p>{{ t.footer.made }}</p>
        <p>{{ t.footer.rights }}</p>
      </div>
    </footer>
  `,
})
export class Footer {
  protected i18n = inject(I18nService);
}
