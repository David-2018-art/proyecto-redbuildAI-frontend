import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-landingpagecomponent',
  imports: [RouterLink, MatIconModule],
  templateUrl: './landingpagecomponent.html',
  styleUrl: './landingpagecomponent.css',
})
export class Landingpagecomponent {

  readonly beneficios = [
    {
      icono: 'recycling',
      titulo: 'Sostenibilidad',
      descripcion:
        'Reduce los residuos de construcción y prolonga la vida útil de los materiales.',
    },
    {
      icono: 'handshake',
      titulo: 'Conexión',
      descripcion:
        'Conecta con personas y empresas interesadas en comprar, vender o donar materiales.',
    },
    {
      icono: 'psychology',
      titulo: 'Inteligencia artificial',
      descripcion:
        'Aprovecha herramientas inteligentes que facilitan la gestión de tus materiales.',
    },
  ];

  readonly pasos = [
    {
      numero: '01',
      icono: 'person_add',
      titulo: 'Crea tu cuenta',
      descripcion:
        'Regístrate como cliente o empresa y comienza a utilizar la plataforma.',
    },
    {
      numero: '02',
      icono: 'inventory_2',
      titulo: 'Publica o encuentra materiales',
      descripcion:
        'Explora publicaciones o registra materiales que puedan ser reutilizados.',
    },
    {
      numero: '03',
      icono: 'swap_horiz',
      titulo: 'Compra, vende o dona',
      descripcion:
        'Realiza transacciones y contribuye a una economía más circular.',
    },
  ];

  irASeccion(id: string): void {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches ? 'auto' : 'smooth',
      block: 'start',
    });
  }
}