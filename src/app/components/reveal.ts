import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';
import { prefersReducedMotion } from '../services/motion';

/** Fades and lifts an element in when it scrolls into view. `reveal` = stagger index. */
@Directive({ selector: '[reveal]', host: { class: 'reveal' } })
export class Reveal implements OnInit, OnDestroy {
  private el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  readonly reveal = input<number | string>(0);
  private io?: IntersectionObserver;

  ngOnInit(): void {
    const n = Number(this.reveal()) || 0;
    this.el.style.setProperty('--d', `${Math.min(n, 8) * 70}ms`);
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      this.el.classList.add('in');
      return;
    }
    this.io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          this.el.classList.add('in');
          this.io?.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );
    this.io.observe(this.el);
  }

  ngOnDestroy(): void {
    this.io?.disconnect();
  }
}
