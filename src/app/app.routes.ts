import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/home/home')
      .then(m => m.HomeComponent)
  },
  {
    path: 'departements',
    loadComponent: () =>
      import('./components/departements/departement-list/departement-list.component')
      .then(m => m.DepartementListComponent)
  },
  {
    path: 'enseignants',
    loadComponent: () =>
      import('./components/enseignants/enseignant-list/enseignant-list.component')
      .then(m => m.EnseignantListComponent)
  },
  {
    path: 'cours',
    loadComponent: () =>
      import('./components/cours/cours-list/cours-list.component')
      .then(m => m.CoursListComponent)
  },
  {
    path: 'infrastructure',
    loadComponent: () =>
      import('./components/infrastructure/infrastructure-home/infrastructure-home.component')
      .then(m => m.InfrastructureHomeComponent)
  },
  {
    path: 'planning',
    loadComponent: () =>
      import('./components/planning/planning-list/planning-list.component')
      .then(m => m.PlanningListComponent)
  },
  {
    path: 'etudiants',
    loadComponent: () =>
      import('./components/etudiants/etudiant-list/etudiant-list.component')
      .then(m => m.EtudiantListComponent)
  },
  {
    path: 'groupes',
    loadComponent: () =>
      import('./components/groupes/groupe-list/groupe-list.component')
      .then(m => m.GroupeListComponent)
  },
  {
    path: 'paiements',
    loadComponent: () =>
      import('./components/paiements/paiement-home/paiement-home.component')
      .then(m => m.PaiementHomeComponent)
  },
  { path: '**', redirectTo: '' }
];