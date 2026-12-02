import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { About } from './components/about';
import { Contact } from './components/contact';
import { Experience } from './components/experience';
import { Floating } from './components/floating';
import { Footer } from './components/footer';
import { Hero } from './components/hero';
import { Navbar } from './components/navbar';
import { Projects } from './components/projects';
import { Skills } from './components/skills';
import { I18nService } from './services/i18n.service';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, About, Skills, Projects, Experience, Contact, Footer, Floating],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a href="#main" class="skip-link">{{ i18n.t().skip }}</a>
    <app-navbar />
    <main id="main">
      <app-hero />
      <app-about />
      <app-skills />
      <app-projects />
      <app-experience />
      <app-contact />
    </main>
    <app-footer />
    <app-floating />
  `,
})
export class App {
  protected i18n = inject(I18nService);
  // Instantiate so the saved/system theme is applied.
  private theme = inject(ThemeService);
}
