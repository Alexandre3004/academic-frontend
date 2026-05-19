import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { Creneau } from '../../../models/planning.model';

@Component({
  selector: 'app-planning-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './planning-list.component.html'
})
export class PlanningListComponent implements OnInit {

  creneaux: Creneau[] = [];
  loading = false;
  erreur = '';
  succes = '';
  showForm = false;

  jours = ['LUNDI','MARDI','MERCREDI','JEUDI','VENDREDI','SAMEDI'];

  form: Creneau = {
    coursId: 0, salleId: 0, enseignantId: 0,
    groupeId: 0, jourSemaine: '', heureDebut: '', heureFin: ''
  };

  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  ngOnInit(): void { this.charger(); }

  charger(): void {
    this.loading = true;
    this.http.get<Creneau[]>(`${this.apiUrl}/plannings`).subscribe({
      next: data => { this.creneaux = data; this.loading = false; },
      error: () => { this.erreur = 'Erreur chargement'; this.loading = false; }
    });
  }

  nouveauForm(): void {
    this.form = {
      coursId: 0, salleId: 0, enseignantId: 0,
      groupeId: 0, jourSemaine: '', heureDebut: '', heureFin: ''
    };
    this.showForm = true;
    this.erreur = '';
    this.succes = '';
  }

  sauvegarder(): void {
    this.http.post<Creneau>(`${this.apiUrl}/plannings`, this.form).subscribe({
      next: () => { this.succes = 'Créneau créé !'; this.showForm = false; this.charger(); },
      error: err => { this.erreur = err.error?.message || 'Erreur : conflit horaire'; }
    });
  }

  supprimer(id: number): void {
    if (confirm('Supprimer ce créneau ?')) {
      this.http.delete(`${this.apiUrl}/plannings/${id}`).subscribe({
        next: () => { this.succes = 'Créneau supprimé !'; this.charger(); },
        error: () => { this.erreur = 'Erreur suppression'; }
      });
    }
  }

  annuler(): void { this.showForm = false; this.erreur = ''; }
}