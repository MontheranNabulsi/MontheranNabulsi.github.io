import { ChangeDetectionStrategy, Component, HostListener, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { I18nService } from '../services/i18n.service';
import { ThemeService } from '../services/theme.service';
import { Icon } from './icon';

const IDS = ['home', 'about', 'skills', 'projects', 'experience', 'contact'] as const;

@Component({
  selector: 'app-navbar',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t();
    <header class="fixed inset-x-0 top-0 z-50 border-b border-line bg-page/80 backdrop-blur-md">
      <div class="container-x flex h-16 items-center justify-between">
        <a href="#home" class="font-display text-2xl font-extrabold tracking-tight text-accent" aria-label="MN. Monther Nabulsi">MN<span class="text-peach">.</span></a>

        <nav class="hidden md:block" [attr.aria-label]="t.nav.main">
          <ul class="flex items-center gap-1 lg:gap-3">
            @for (id of ids; track id) {
              <li>
                <a [href]="'#' + id" class="nav-link" [class.active]="active() === id" [attr.aria-current]="active() === id ? 'true' : null">{{ t.nav[id] }}</a>
              </li>
            }
          </ul>
        </nav>

        <div class="flex items-center gap-2">
          <button type="button" class="icon-btn" (click)="theme.toggle()" [attr.aria-label]="theme.theme() === 'dark' ? t.toggles.toLight : t.toggles.toDark">
            <app-icon [name]="theme.theme() === 'dark' ? 'sun' : 'moon'" [size]="18" />
          </button>
          <button type="button" class="icon-btn w-auto px-3 font-mono text-xs font-medium" (click)="i18n.toggle()" [attr.aria-label]="t.toggles.langLabel" [attr.lang]="i18n.lang() === 'en' ? 'tr' : 'en'">{{ t.toggles.langShort }}</button>
          <button type="button" class="icon-btn md:hidden" (click)="open.set(!open())" [attr.aria-expanded]="open()" aria-controls="mobile-menu" [attr.aria-label]="open() ? t.nav.close : t.nav.menu">
            <app-icon [name]="open() ? 'x' : 'menu'" [size]="20" />
          </button>
        </div>
      </div>

      @if (open()) {
        <nav id="mobile-menu" class="drawer border-t border-line bg-page md:hidden" [attr.aria-label]="t.nav.main">
          <ul class="container-x flex flex-col py-3">
            @for (id of ids; track id) {
              <li>
                <a [href]="'#' + id" (click)="open.set(false)" class="block rounded-lg px-3 py-3 text-base" [class.text-accent]="active() === id" [class.font-semibold]="active() === id">{{ t.nav[id] }}</a>
              </li>
            }
          </ul>
        </nav>
      }
    </header>
  `,
})
export class Navbar implements OnInit, OnDestroy {
  protected i18n = inject(I18nService);
  protected theme = inject(ThemeService);
  protected ids = IDS;
  protected open = signal(false);
  protected active = signal<string>('home');
  private io?: IntersectionObserver;

  ngOnInit(): void {
    if (typeof IntersectionObserver === 'undefined') return;
    this.io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) this.active.set(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    for (const id of IDS) {
      const el = document.getElementById(id);
      if (el) this.io.observe(el);
    }
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.open.set(false);
  }

  @HostListener('window:resize')
  protected onResize(): void {
    if (window.innerWidth >= 768) this.open.set(false);
  }

  ngOnDestroy(): void {
    this.io?.disconnect();
  }
}
