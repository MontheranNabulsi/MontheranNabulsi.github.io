import { ChangeDetectionStrategy, Component, ElementRef, OnDestroy, OnInit, inject, input, signal } from '@angular/core';
import { prefersReducedMotion } from '../services/motion';

/** Counts up to `to` when scrolled into view. Shows the final value at once under reduced motion. */
@Component({
  selector: 'app-counter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `{{ value() }}{{ suffix() }}`,
})
export class Counter implements OnInit, OnDestroy {
  private el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  readonly to = input.required<number>();
  readonly suffix = input('');
  protected value = signal(0);
  private io?: IntersectionObserver;
  private raf = 0;

  ngOnInit(): void {
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      this.value.set(this.to());
      return;
    }
    this.io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        this.io?.disconnect();
        this.run();
      }
    });
    this.io.observe(this.el);
  }

  private run(): void {
    const to = this.to();
    const start = performance.now();
    const dur = 900;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      this.value.set(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }

  ngOnDestroy(): void {
    this.io?.disconnect();
    cancelAnimationFrame(this.raf);
  }
}
