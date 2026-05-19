import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { Salle, Batiment } from '../../../models/infrastructure.model';

@Component({
  selector: 'app-salle-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './salle-list.component.html'
})
export class SalleListComponent implements OnInit {

  salles: Salle[] = [];
  batiments: Batiment[] = [];
  loading = false;
  erreur = '';
  succes = '';
  showForm = false;

  form: Salle = { code: '', capacite: 0, type: '', etageId: 0 };

  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  ngOnInit(): void { this.charger(); }

  charger(): void {
    this.loading = true;
    this.http.get<Salle[]>(`${this.apiUrl}/salles`).subscribe({
      next: data => { this.salles = data; this.loading = false; },
      error: () => { this.erreur = 'Erreur chargement salles'; this.loading = false; }
    });
    this.http.get<Batiment[]>(`${this.apiUrl}/batiments`).subscribe({
      next: data => this.batiments = data
    });
  }

  nouveauForm(): void {
    this.form = { code: '', capacite: 0, type: '', etageId: 0 };
    this.showForm = true;
    this.erreur = '';
    this.succes = '';
  }

  sauvegarder(): void {
    this.http.post<Salle>(`${this.apiUrl}/salles`, this.form).subscribe({
      next: () => { this.succes = 'Salle créée !'; this.showForm = false; this.charger(); },
      error: err => { this.erreur = err.error?.message || 'Erreur création'; }
    });
  }

  supprimer(id: number): void {
    if (confirm('Supprimer cette salle ?')) {
      this.http.delete(`${this.apiUrl}/salles/${id}`).subscribe({
        next: () => { this.succes = 'Salle supprimée !'; this.charger(); },
        error: () => { this.erreur = 'Erreur suppression'; }
      });
    }
  }

  annuler(): void { this.showForm = false; this.erreur = ''; }
}