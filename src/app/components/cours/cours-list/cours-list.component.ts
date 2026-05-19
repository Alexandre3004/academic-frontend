import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CoursService } from '../../../core/services/cours.service';
import { Cours } from '../../../models/cours.model';

@Component({
  selector: 'app-cours-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cours-list.component.html'
})
export class CoursListComponent implements OnInit {

  cours: Cours[] = [];
  loading = false;
  erreur = '';
  succes = '';
  showForm = false;
  editMode = false;
  selectedId: number | null = null;

  form: Cours = { code: '', intitule: '' };

  constructor(private service: CoursService) {}

  ngOnInit(): void { this.charger(); }

  charger(): void {
    this.loading = true;
    this.service.findAll().subscribe({
      next: data => { this.cours = data; this.loading = false; },
      error: () => { this.erreur = 'Erreur de chargement'; this.loading = false; }
    });
  }

  nouveauForm(): void {
    this.form = { code: '', intitule: '' };
    this.editMode = false;
    this.selectedId = null;
    this.showForm = true;
    this.erreur = '';
    this.succes = '';
  }

  editerForm(c: Cours): void {
    this.form = { ...c };
    this.editMode = true;
    this.selectedId = c.id!;
    this.showForm = true;
  }

  sauvegarder(): void {
    if (this.editMode && this.selectedId) {
      this.service.update(this.selectedId, this.form).subscribe({
        next: () => { this.succes = 'Cours modifié !'; this.showForm = false; this.charger(); },
        error: err => { this.erreur = err.error?.message || 'Erreur modification'; }
      });
    } else {
      this.service.create(this.form).subscribe({
        next: () => { this.succes = 'Cours créé !'; this.showForm = false; this.charger(); },
        error: err => { this.erreur = err.error?.message || 'Erreur création'; }
      });
    }
  }

  supprimer(id: number): void {
    if (confirm('Supprimer ce cours ?')) {
      this.service.delete(id).subscribe({
        next: () => { this.succes = 'Cours supprimé !'; this.charger(); },
        error: () => { this.erreur = 'Erreur suppression'; }
      });
    }
  }

  annuler(): void { this.showForm = false; this.erreur = ''; }
}