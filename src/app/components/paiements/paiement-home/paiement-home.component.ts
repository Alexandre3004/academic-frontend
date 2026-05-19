import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpParams } from '@angular/common/http';

const API = 'http://localhost:8080/api';

interface Frais { id?: number; anneeAcademique: string; niveau: string; montantTotal: number; description?: string; }
interface Tranche { id?: number; fraisScolariteId: number; numero: number; montantDu: number; dateEcheance: string; description?: string; }
interface Paiement { id?: number; etudiantId: number; trancheId: number; montantPaye: number; modePaiement?: string; }
interface EtatFinancier { etudiantId: number; montantTotal: number; montantPaye: number; resteAPayer: number; statut: string; tranches: any[]; }

@Component({
  selector: 'app-paiement-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './paiement-home.component.html'
})
export class PaiementHomeComponent implements OnInit {

  frais: Frais[] = [];
  tranches: Tranche[] = [];
  etatFinancier: EtatFinancier | null = null;

  succes = ''; erreur = '';
  activeTab = 'frais';

  showFraisForm = false;
  showTrancheForm = false;
  showPaiementForm = false;

  fraisForm: Frais = { anneeAcademique: '', niveau: '', montantTotal: 0 };
  trancheForm: Tranche = { fraisScolariteId: 0, numero: 1, montantDu: 0, dateEcheance: '' };
  paiementForm: Paiement = { etudiantId: 0, trancheId: 0, montantPaye: 0, modePaiement: 'ESPECES' };

  searchEtudiantId: number | null = null;
  searchFraisId: number | null = null;

  constructor(private http: HttpClient) {}

  ngOnInit(): void { this.chargerTout(); }

  chargerTout(): void {
    this.http.get<Frais[]>(`${API}/frais`).subscribe({ next: d => this.frais = d, error: () => {} });
    this.http.get<Tranche[]>(`${API}/tranches`).subscribe({ next: d => this.tranches = d, error: () => {} });
  }

  // ── Frais ──
  saveFrais(): void {
    this.http.post<Frais>(`${API}/frais`, this.fraisForm).subscribe({
      next: () => { this.succes = 'Frais créés !'; this.showFraisForm = false; this.chargerTout(); },
      error: err => this.erreur = err.error?.message || 'Erreur'
    });
  }

  // ── Tranches ──
  saveTranche(): void {
    this.http.post<Tranche>(`${API}/tranches`, this.trancheForm).subscribe({
      next: () => { this.succes = 'Tranche créée !'; this.showTrancheForm = false; this.chargerTout(); },
      error: err => this.erreur = err.error?.message || 'Erreur'
    });
  }

  // ── Paiements ──
  savePaiement(): void {
    this.http.post<Paiement>(`${API}/paiements`, this.paiementForm).subscribe({
      next: () => { this.succes = 'Paiement enregistré !'; this.showPaiementForm = false; },
      error: err => this.erreur = err.error?.message || 'Erreur paiement'
    });
  }

  // ── État financier ──
  consulterEtat(): void {
    if (!this.searchEtudiantId || !this.searchFraisId) {
      this.erreur = 'Veuillez saisir l\'ID étudiant et l\'ID frais';
      return;
    }
    const params = new HttpParams().set('fraisId', this.searchFraisId);
    this.http.get<EtatFinancier>(`${API}/paiements/etat/${this.searchEtudiantId}`, { params }).subscribe({
      next: d => { this.etatFinancier = d; this.erreur = ''; },
      error: () => this.erreur = 'Étudiant ou frais introuvable'
    });
  }

  getFraisLabel(id: number): string {
    const f = this.frais.find(f => f.id === id);
    return f ? `${f.niveau} — ${f.anneeAcademique}` : '—';
  }

  tranchesParFrais(fraisId: number): Tranche[] {
    return this.tranches.filter(t => t.fraisScolariteId === fraisId);
  }
}