import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DepartementService } from '../../../core/services/departement.service';
import { Departement } from '../../../models/departement.model';

@Component({
  selector: 'app-departement-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './departement-list.component.html'
})
export class DepartementListComponent implements OnInit {

  departements: Departement[] = [];
  loading = false;
  erreur = '';
  succes = '';

  // Formulaire
  showForm = false;
  editMode = false;
  selectedId: number | null = null;

  form: Departement = { code: '', nom: '', description: '' };

  constructor(private service: DepartementService) {}

  ngOnInit(): void {
    this.charger();
  }

  charger(): void {
    this.loading = true;
    this.service.findAll().subscribe({
      next: data => { this.departements = data; this.loading = false; },
      error: () => { this.erreur = 'Erreur de chargement'; this.loading = false; }
    });
  }

  nouveauForm(): void {
    this.form = { code: '', nom: '', description: '' };
    this.editMode = false;
    this.selectedId = null;
    this.showForm = true;
    this.erreur = '';
    this.succes = '';
  }

  editerForm(d: Departement): void {
    this.form = { ...d };
    this.editMode = true;
    this.selectedId = d.id!;
    this.showForm = true;
    this.erreur = '';
    this.succes = '';
  }

  sauvegarder(): void {
    if (this.editMode && this.selectedId) {
      this.service.update(this.selectedId, this.form).subscribe({
        next: () => {
          this.succes = 'Département modifié avec succès !';
          this.showForm = false;
          this.charger();
        },
        error: err => {
          this.erreur = err.error?.message || 'Erreur lors de la modification';
        }
      });
    } else {
      this.service.create(this.form).subscribe({
        next: () => {
          this.succes = 'Département créé avec succès !';
          this.showForm = false;
          this.charger();
        },
        error: err => {
          this.erreur = err.error?.message || 'Erreur lors de la création';
        }
      });
    }
  }

  supprimer(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer ce département ?')) {
      this.service.delete(id).subscribe({
        next: () => {
          this.succes = 'Département supprimé !';
          this.charger();
        },
        error: () => { this.erreur = 'Erreur lors de la suppression'; }
      });
    }
  }

  annuler(): void {
    this.showForm = false;
    this.erreur = '';
  }
}