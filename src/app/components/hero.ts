import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { experience } from '../data/experience';
import { technologyCount } from '../data/skills';
import { I18nService } from '../services/i18n.service';
import { prefersReducedMotion } from '../services/motion';
import { Counter } from './counter';
import { Icon } from './icon';
import { Reveal } from './reveal';

@Component({
  selector: 'app-hero',
  imports: [Icon, Counter, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t();
    <section id="home" class="hero relative flex min-h-screen items-center overflow-hidden pt-24 pb-16" aria-labelledby="hero-title">
      <div class="container-x grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <p class="mono-pill" reveal="0">
            <span class="pulse-dot" aria-hidden="true"></span>{{ t.hero.open }}
          </p>
          <p class="mt-6 text-lg text-muted" reveal="1">{{ t.hero.hi }}</p>
          <h1 id="hero-title" class="font-display text-5xl leading-[1.02] font-extrabold tracking-tight sm:text-6xl lg:text-7xl" reveal="1">
            <span class="grad-text block">{{ p.firstName }}</span>
            <span class="grad-text block">{{ p.lastName }}</span>
          </h1>
          <p class="mt-5 h-9 font-display text-2xl font-semibold sm:text-3xl" reveal="2">
            <span class="sr-only">{{ allRoles() }}</span>
            <span aria-hidden="true">{{ typed() }}<span class="caret"></span></span>
          </p>
          <p class="mt-4 max-w-xl text-lg text-muted" reveal="2">{{ i18n.l(p.tagline) }}</p>

          <dl class="mt-8 flex flex-wrap gap-x-10 gap-y-4" reveal="3">
            @for (s of stats(); track s.label) {
              <div class="flex flex-col">
                <dt class="order-2 font-mono text-xs text-muted">{{ s.label }}</dt>
                <dd class="font-display text-3xl font-extrabold text-accent"><app-counter [to]="s.value" /></dd>
              </div>
            }
          </dl>

          <div class="mt-8 flex flex-wrap gap-3" reveal="4">
            <a href="#projects" class="btn btn-primary">{{ t.hero.viewProjects }}</a>
            <a href="#contact" class="btn btn-outline">{{ t.hero.contactMe }}</a>
            @if (p.hasCv) {
              <a href="cv.pdf" download class="btn btn-ghost"><app-icon name="file" [size]="16" />{{ t.hero.downloadCv }}</a>
            }
          </div>

          <div class="mt-6 flex gap-3" reveal="5">
            <a class="icon-btn square" [href]="p.github" target="_blank" rel="noopener noreferrer" [attr.aria-label]="t.hero.github"><app-icon name="github" [size]="18" /></a>
            <a class="icon-btn square" [href]="p.linkedin" target="_blank" rel="noopener noreferrer" [attr.aria-label]="t.hero.linkedin"><app-icon name="linkedin" [size]="18" /></a>
            <a class="icon-btn square" [href]="'mailto:' + p.email" [attr.aria-label]="t.hero.email"><app-icon name="mail" [size]="18" /></a>
          </div>
        </div>

        <div class="flex flex-col items-center gap-10" reveal="2">
          <div class="portrait" aria-hidden="false">
            <span class="portrait-dash" aria-hidden="true"></span>
            <img src="profile-360.webp" srcset="profile-360.webp 360w, profile.webp 640w" sizes="(min-width: 640px) 272px, 240px" width="640" height="640" [alt]="t.hero.portraitAlt" fetchpriority="high" decoding="async" />
          </div>

          <div class="code-card w-full max-w-md" role="img" [attr.aria-label]="'monther.ts'">
            <div class="flex items-center gap-2 border-b border-line px-4 py-3" aria-hidden="true">
              <span class="h-3 w-3 rounded-full bg-[#ff5f57]"></span><span class="h-3 w-3 rounded-full bg-[#febc2e]"></span><span class="h-3 w-3 rounded-full bg-[#28c840]"></span>
              <span class="ms-3 font-mono text-xs text-muted">monther.ts</span>
            </div>
            <pre class="whitespace-pre-wrap break-words px-4 py-4 font-mono text-[12.5px] leading-6 sm:text-[13px]" aria-hidden="true"><code><span class="tk-k">const</span> <span class="tk-v">dev</span>: <span class="tk-t">Developer</span> = {{ '{' }}
  <span class="tk-p">name</span>: <span class="tk-s">"{{ c.name }}"</span>,
  <span class="tk-p">role</span>: <span class="tk-s">"{{ c.role }}"</span>,
  <span class="tk-p">education</span>: <span class="tk-s">"{{ c.education }}"</span>,
  <span class="tk-p">stack</span>: [{{ stackText }}],
{{ '};' }}</code></pre>
            <div class="flex items-center gap-2 border-t border-line px-4 py-3 font-mono text-xs text-ok">
              <span class="h-2 w-2 rounded-full bg-ok" aria-hidden="true"></span>{{ t.hero.build }} ✓
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Hero implements OnInit, OnDestroy {
  protected i18n = inject(I18nService);
  protected p = profile;
  protected c = profile.codeSnippet;
  protected stackText = profile.codeSnippet.stack.map((s) => `"${s}"`).join(', ');
  protected typed = signal(profile.roles[0].en);
  protected allRoles = computed(() => profile.roles.map((r) => this.i18n.l(r)).join(', '));
  protected stats = computed(() => {
    const t = this.i18n.t().hero;
    return [
      { label: t.statProjects, value: projects.length },
      { label: t.statInternships, value: experience.filter((e) => e.type === 'work').length },
      { label: t.statTech, value: technologyCount },
    ];
  });
  private timer?: ReturnType<typeof setTimeout>;
  private roleIdx = 0;
  private charIdx = 0;
  private deleting = false;

  ngOnInit(): void {
    this.typed.set(this.i18n.l(profile.roles[0]));
    if (prefersReducedMotion()) return;
    this.charIdx = this.typed().length;
    this.timer = setTimeout(() => this.tick(), 1800);
  }

  private tick(): void {
    const full = this.i18n.l(profile.roles[this.roleIdx]);
    if (!this.deleting) {
      this.charIdx = Math.min(full.length, this.charIdx + 1);
      this.typed.set(full.slice(0, this.charIdx));
      if (this.charIdx === full.length) {
        this.deleting = true;
        this.timer = setTimeout(() => this.tick(), 1800);
        return;
      }
      this.timer = setTimeout(() => this.tick(), 70);
    } else {
      this.charIdx = Math.max(0, this.charIdx - 1);
      this.typed.set(full.slice(0, this.charIdx));
      if (this.charIdx === 0) {
        this.deleting = false;
        this.roleIdx = (this.roleIdx + 1) % profile.roles.length;
      }
      this.timer = setTimeout(() => this.tick(), 35);
    }
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
  }
}
