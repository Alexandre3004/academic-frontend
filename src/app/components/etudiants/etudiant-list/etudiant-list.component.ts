import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ScolariteService } from '../../../core/services/scolarite.service';
import { Etudiant } from '../../../models/scolarite.model';

@Component({
  selector: 'app-etudiant-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './etudiant-list.component.html'
})
export class EtudiantListComponent implements OnInit {

  etudiants: Etudiant[] = [];
  loading = false;
  erreur = '';
  succes = '';
  showForm = false;
  editMode = false;
  selectedId: number | null = null;

  form: Etudiant = {
    matricule: '', nom: '', prenom: '', email: ''
  };

  constructor(private service: ScolariteService) {}

  ngOnInit(): void { this.charger(); }

  charger(): void {
    this.loading = true;
    this.service.findAllEtudiants().subscribe({
      next: data => { this.etudiants = data; this.loading = false; },
      error: () => { this.erreur = 'Erreur chargement'; this.loading = false; }
    });
  }

  nouveauForm(): void {
    this.form = { matricule: '', nom: '', prenom: '', email: '' };
    this.editMode = false;
    this.selectedId = null;
    this.showForm = true;
    this.erreur = '';
    this.succes = '';
  }

  editerForm(e: Etudiant): void {
    this.form = { ...e };
    this.editMode = true;
    this.selectedId = e.id!;
    this.showForm = true;
  }

  sauvegarder(): void {
    if (this.editMode && this.selectedId) {
      this.service.updateEtudiant(this.selectedId, this.form).subscribe({
        next: () => { this.succes = 'Étudiant modifié !'; this.showForm = false; this.charger(); },
        error: err => { this.erreur = err.error?.message || 'Erreur modification'; }
      });
    } else {
      this.service.createEtudiant(this.form).subscribe({
        next: () => { this.succes = 'Étudiant créé !'; this.showForm = false; this.charger(); },
        error: err => { this.erreur = err.error?.message || 'Erreur création'; }
      });
    }
  }

  supprimer(id: number): void {
    if (confirm('Supprimer cet étudiant ?')) {
      this.service.deleteEtudiant(id).subscribe({
        next: () => { this.succes = 'Étudiant supprimé !'; this.charger(); },
        error: () => { this.erreur = 'Erreur suppression'; }
      });
    }
  }

  annuler(): void { this.showForm = false; this.erreur = ''; }
}