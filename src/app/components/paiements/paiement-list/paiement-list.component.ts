import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaiementService } from '../../../core/services/paiement.service';
import { Paiement, EtatFinancier } from '../../../models/paiement.model';

@Component({
  selector: 'app-paiement-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './paiement-list.component.html'
})
export class PaiementListComponent implements OnInit {

  etatFinancier: EtatFinancier | null = null;
  erreur = '';
  succes = '';
  showForm = false;
  showEtat = false;

  searchEtudiantId: number | null = null;
  searchFraisId: number | null = null;

  form: Paiement = {
    etudiantId: 0, trancheId: 0, montantPaye: 0, modePaiement: 'ESPECES'
  };

  constructor(private service: PaiementService) {}

  ngOnInit(): void {}

  nouveauForm(): void {
    this.form = { etudiantId: 0, trancheId: 0, montantPaye: 0, modePaiement: 'ESPECES' };
    this.showForm = true;
    this.erreur = '';
    this.succes = '';
  }

  sauvegarder(): void {
    this.service.enregistrer(this.form).subscribe({
      next: () => { this.succes = 'Paiement enregistré !'; this.showForm = false; },
      error: err => { this.erreur = err.error?.message || 'Erreur paiement'; }
    });
  }

  consulterEtat(): void {
    if (!this.searchEtudiantId || !this.searchFraisId) {
      this.erreur = 'Veuillez saisir l\'ID étudiant et l\'ID frais';
      return;
    }
    this.service.getEtatFinancier(this.searchEtudiantId, this.searchFraisId).subscribe({
      next: data => { this.etatFinancier = data; this.showEtat = true; this.erreur = ''; },
      error: () => { this.erreur = 'Étudiant ou frais introuvable'; }
    });
  }

  annuler(): void { this.showForm = false; this.erreur = ''; }
}