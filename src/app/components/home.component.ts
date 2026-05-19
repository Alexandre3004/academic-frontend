import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html'
})
export class HomeComponent {

  modules = [
    { icon: 'bi-building', label: 'Départements', route: '/departements', color: 'primary', desc: 'Gérer les départements de l\'école' },
    { icon: 'bi-person-workspace', label: 'Enseignants', route: '/enseignants', color: 'info', desc: 'Gérer les enseignants et leurs affectations' },
    { icon: 'bi-journal-bookmark', label: 'Cours', route: '/cours', color: 'success', desc: 'Gérer les cours et les programmes' },
    { icon: 'bi-buildings', label: 'Infrastructure', route: '/infrastructure', color: 'secondary', desc: 'Bâtiments, étages et salles' },
    { icon: 'bi-calendar-week', label: 'Planning', route: '/planning', color: 'warning', desc: 'Emplois du temps et créneaux' },
    { icon: 'bi-people', label: 'Étudiants', route: '/etudiants', color: 'danger', desc: 'Gérer les étudiants et inscriptions' },
    { icon: 'bi-diagram-3', label: 'Groupes', route: '/groupes', color: 'dark', desc: 'Groupes TD/TP et affectations' },
    { icon: 'bi-cash-stack', label: 'Paiements', route: '/paiements', color: 'success', desc: 'Frais, tranches et état financier' },
  ];

  stats = [
    { icon: 'bi-building', label: 'Départements', color: 'primary' },
    { icon: 'bi-person-workspace', label: 'Enseignants', color: 'info' },
    { icon: 'bi-people', label: 'Étudiants', color: 'danger' },
    { icon: 'bi-journal-bookmark', label: 'Cours', color: 'success' },
  ];

  constructor(private router: Router) {}

  naviguer(route: string): void {
    this.router.navigate([route]);
  }
}