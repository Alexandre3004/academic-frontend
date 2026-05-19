import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

const API = 'http://localhost:8080/api';

interface Groupe { id?: number; nom: string; type: string; capaciteMax: number; coursId?: number; anneeAcademique?: string; etudiantIds?: number[]; nombreEtudiants?: number; }
interface Etudiant { id?: number; matricule: string; nom: string; prenom: string; }
interface Cours { id?: number; code: string; intitule: string; }

@Component({
  selector: 'app-groupe-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './groupe-list.component.html'
})
export class GroupeListComponent implements OnInit {

  groupes: Groupe[] = [];
  etudiants: Etudiant[] = [];
  cours: Cours[] = [];
  succes = ''; erreur = '';
  showForm = false;
  showAjoutEtu = false;
  selectedGroupeId: number | null = null;
  selectedEtudiantId: number | null = null;

  form: Groupe = { nom: '', type: 'TD', capaciteMax: 25 };

  constructor(private http: HttpClient) {}

  ngOnInit(): void { this.chargerTout(); }

  chargerTout(): void {
    this.http.get<Groupe[]>(`${API}/groupes`).subscribe({ next: d => this.groupes = d, error: () => {} });
    this.http.get<Etudiant[]>(`${API}/etudiants`).subscribe({ next: d => this.etudiants = d, error: () => {} });
    this.http.get<Cours[]>(`${API}/cours`).subscribe({ next: d => this.cours = d, error: () => {} });
  }

  saveGroupe(): void {
    this.http.post<Groupe>(`${API}/groupes`, this.form).subscribe({
      next: () => { this.succes = 'Groupe créé !'; this.showForm = false; this.chargerTout(); },
      error: err => this.erreur = err.error?.message || 'Erreur création'
    });
  }

  ouvrirAjoutEtu(groupeId: number): void {
    this.selectedGroupeId = groupeId;
    this.selectedEtudiantId = null;
    this.showAjoutEtu = true;
  }

  ajouterEtudiant(): void {
    if (!this.selectedGroupeId || !this.selectedEtudiantId) return;
    this.http.post(`${API}/groupes/${this.selectedGroupeId}/etudiants/${this.selectedEtudiantId}`, {}).subscribe({
      next: () => { this.succes = 'Étudiant ajouté au groupe !'; this.showAjoutEtu = false; this.chargerTout(); },
      error: err => this.erreur = err.error?.message || 'Erreur ajout'
    });
  }

  retirerEtudiant(groupeId: number, etudiantId: number): void {
    if (confirm('Retirer cet étudiant du groupe ?'))
      this.http.delete(`${API}/groupes/${groupeId}/etudiants/${etudiantId}`).subscribe({
        next: () => { this.succes = 'Étudiant retiré !'; this.chargerTout(); }
      });
  }

  deleteGroupe(id: number): void {
    if (confirm('Supprimer ce groupe ?'))
      this.http.delete(`${API}/groupes/${id}`).subscribe({
        next: () => { this.succes = 'Groupe supprimé !'; this.chargerTout(); }
      });
  }

  getCoursNom(id?: number): string {
    if (!id) return '—';
    const c = this.cours.find(c => c.id === id);
    return c ? `${c.code} — ${c.intitule}` : '—';
  }

  getEtudiantNom(id: number): string {
    const e = this.etudiants.find(e => e.id === id);
    return e ? `${e.nom} ${e.prenom}` : `ID: ${id}`;
  }
}