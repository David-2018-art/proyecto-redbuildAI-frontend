import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';

import { Menucomponent } from './components/menucomponent/menucomponent';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Menucomponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {

  protected readonly title = signal('rebuild-ai-frontend');

  private readonly router = inject(Router);

  readonly esLogin = signal(
    this.esRutaLogin(this.router.url)
  );

  readonly esLanding = signal(
    this.esRutaLanding(this.router.url)
  );

  constructor() {

    this.router.events
      .pipe(
        filter(
          (evento): evento is NavigationEnd =>
            evento instanceof NavigationEnd,
        ),
        takeUntilDestroyed(),
      )
      .subscribe((evento) => {

        this.esLogin.set(
          this.esRutaLogin(evento.urlAfterRedirects)
        );

        this.esLanding.set(
          this.esRutaLanding(evento.urlAfterRedirects)
        );

      });

  }

  private normalizarRuta(url: string): string {

    return url
      .split(/[?#;]/)[0]
      .replace(/\/+$/, '');

  }

  private esRutaLogin(url: string): boolean {

    const ruta = this.normalizarRuta(url);

    return ruta === '/login' || ruta === '/registro';

  }

  private esRutaLanding(url: string): boolean {

    return this.normalizarRuta(url) === '';

  }

}