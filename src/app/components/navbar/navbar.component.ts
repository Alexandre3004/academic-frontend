import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
      <div class="container-fluid">
        <a class="navbar-brand fw-bold" routerLink="/">
          <i class="bi bi-mortarboard-fill me-2"></i>Système Académique
        </a>
        <button class="navbar-toggler" type="button"
                data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navMenu">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <a class="nav-link" routerLink="/departements" routerLinkActive="active">
                <i class="bi bi-building me-1"></i>Départements
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/enseignants" routerLinkActive="active">
                <i class="bi bi-person-workspace me-1"></i>Enseignants
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/cours" routerLinkActive="active">
                <i class="bi bi-journal-bookmark me-1"></i>Cours
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/infrastructure" routerLinkActive="active">
                <i class="bi bi-buildings me-1"></i>Infrastructure
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/planning" routerLinkActive="active">
                <i class="bi bi-calendar-week me-1"></i>Planning
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/etudiants" routerLinkActive="active">
                <i class="bi bi-people me-1"></i>Étudiants
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/groupes" routerLinkActive="active">
                <i class="bi bi-diagram-3 me-1"></i>Groupes
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/paiements" routerLinkActive="active">
                <i class="bi bi-cash-stack me-1"></i>Paiements
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent {}