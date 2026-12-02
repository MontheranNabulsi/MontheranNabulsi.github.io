import { ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';
import { I18nService } from '../services/i18n.service';
import { Icon } from './icon';

/** Scroll-progress bar on the right edge plus a back-to-top button. */
@Component({
  selector: 'app-floating',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t();
    <div class="progress" role="progressbar" [attr.aria-label]="t.progress" aria-valuemin="0" aria-valuemax="100" [attr.aria-valuenow]="pct()">
      <span class="progress-bar" [style.height.%]="pct()"></span>
    </div>
    @if (show()) {
      <a href="#home" class="to-top icon-btn" [attr.aria-label]="t.footer.top"><app-icon name="arrow-up" [size]="20" /></a>
    }
  `,
})
export class Floating {
  protected i18n = inject(I18nService);
  protected pct = signal(0);
  protected show = signal(false);
  private ticking = false;

  @HostListener('window:scroll')
  protected onScroll(): void {
    if (this.ticking) return;
    this.ticking = true;
    requestAnimationFrame(() => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      this.pct.set(max > 0 ? Math.round((doc.scrollTop / max) * 100) : 0);
      this.show.set(doc.scrollTop > 600);
      this.ticking = false;
    });
  }
}
