import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EnseignantService } from '../../../core/services/enseignant.service';
import { Enseignant } from '../../../models/enseignant.model';

@Component({
  selector: 'app-enseignant-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './enseignant-list.component.html'
})
export class EnseignantListComponent implements OnInit {

  enseignants: Enseignant[] = [];
  loading = false;
  erreur = '';
  succes = '';
  showForm = false;
  editMode = false;
  selectedId: number | null = null;

  form: Enseignant = {
    nom: '', prenom: '', email: ''
  };

  constructor(private service: EnseignantService) {}

  ngOnInit(): void { this.charger(); }

  charger(): void {
    this.loading = true;
    this.service.findAll().subscribe({
      next: data => { this.enseignants = data; this.loading = false; },
      error: () => { this.erreur = 'Erreur chargement'; this.loading = false; }
    });
  }

  nouveauForm(): void {
    this.form = { nom: '', prenom: '', email: '' };
    this.editMode = false;
    this.selectedId = null;
    this.showForm = true;
    this.erreur = '';
    this.succes = '';
  }

  editerForm(e: Enseignant): void {
    this.form = { ...e };
    this.editMode = true;
    this.selectedId = e.id!;
    this.showForm = true;
  }

  sauvegarder(): void {
    if (this.editMode && this.selectedId) {
      this.service.update(this.selectedId, this.form).subscribe({
        next: () => {
          this.succes = 'Enseignant modifié !';
          this.showForm = false;
          this.charger();
        },
        error: err => { this.erreur = err.error?.message || 'Erreur modification'; }
      });
    } else {
      this.service.create(this.form).subscribe({
        next: () => {
          this.succes = 'Enseignant créé !';
          this.showForm = false;
          this.charger();
        },
        error: err => { this.erreur = err.error?.message || 'Erreur création'; }
      });
    }
  }

  supprimer(id: number): void {
    if (confirm('Supprimer cet enseignant ?')) {
      this.service.delete(id).subscribe({
        next: () => { this.succes = 'Enseignant supprimé !'; this.charger(); },
        error: () => { this.erreur = 'Erreur suppression'; }
      });
    }
  }

  annuler(): void { this.showForm = false; this.erreur = ''; }
}