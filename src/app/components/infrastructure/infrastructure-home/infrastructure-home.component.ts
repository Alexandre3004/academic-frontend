import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

const API = 'http://localhost:8080/api';

interface Batiment { id?: number; nom: string; adresse?: string; description?: string; }
interface Etage { id?: number; numero: number; description?: string; batimentId: number; }
interface Salle { id?: number; code: string; capacite: number; type: string; etageId: number; disponible?: boolean; }

@Component({
  selector: 'app-infrastructure-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './infrastructure-home.component.html'
})
export class InfrastructureHomeComponent implements OnInit {

  // Données
  batiments: Batiment[] = [];
  etages: Etage[] = [];
  salles: Salle[] = [];

  // Messages
  succes = ''; erreur = '';

  // Formulaires
  showBatForm = false;
  showEtForm = false;
  showSalForm = false;

  batForm: Batiment = { nom: '', adresse: '', description: '' };
  etForm: Etage = { numero: 0, description: '', batimentId: 0 };
  salForm: Salle = { code: '', capacite: 0, type: 'COURS', etageId: 0 };

  constructor(private http: HttpClient) {}

  ngOnInit(): void { this.chargerTout(); }

  chargerTout(): void {
    this.http.get<Batiment[]>(`${API}/batiments`).subscribe({ next: d => this.batiments = d, error: () => {} });
    this.http.get<Etage[]>(`${API}/etages`).subscribe({ next: d => this.etages = d, error: () => {} });
    this.http.get<Salle[]>(`${API}/salles`).subscribe({ next: d => this.salles = d, error: () => {} });
  }

  // ── Bâtiments ──
  saveBatiment(): void {
    this.http.post<Batiment>(`${API}/batiments`, this.batForm).subscribe({
      next: () => { this.succes = 'Bâtiment créé !'; this.showBatForm = false; this.chargerTout(); },
      error: err => this.erreur = err.error?.message || 'Erreur création bâtiment'
    });
  }
  deleteBatiment(id: number): void {
    if (confirm('Supprimer ce bâtiment ?'))
      this.http.delete(`${API}/batiments/${id}`).subscribe({ next: () => { this.succes = 'Bâtiment supprimé !'; this.chargerTout(); } });
  }

  // ── Étages ──
  saveEtage(): void {
    this.http.post<Etage>(`${API}/etages`, this.etForm).subscribe({
      next: () => { this.succes = 'Étage créé !'; this.showEtForm = false; this.chargerTout(); },
      error: err => this.erreur = err.error?.message || 'Erreur création étage'
    });
  }
  deleteEtage(id: number): void {
    if (confirm('Supprimer cet étage ?'))
      this.http.delete(`${API}/etages/${id}`).subscribe({ next: () => { this.succes = 'Étage supprimé !'; this.chargerTout(); } });
  }

  // ── Salles ──
  saveSalle(): void {
    this.http.post<Salle>(`${API}/salles`, this.salForm).subscribe({
      next: () => { this.succes = 'Salle créée !'; this.showSalForm = false; this.chargerTout(); },
      error: err => this.erreur = err.error?.message || 'Erreur création salle'
    });
  }
  deleteSalle(id: number): void {
    if (confirm('Supprimer cette salle ?'))
      this.http.delete(`${API}/salles/${id}`).subscribe({ next: () => { this.succes = 'Salle supprimée !'; this.chargerTout(); } });
  }

  getBatimentNom(id: number): string {
    return this.batiments.find(b => b.id === id)?.nom || '—';
  }
  getEtageNum(id: number): string {
    const e = this.etages.find(e => e.id === id);
    return e ? `Étage ${e.numero}` : '—';
  }
}