// ── paiement.model.ts ─────────────────────────────────────
export interface FraisScolarite {
  id?: number;
  anneeAcademique: string;
  niveau: string;
  montantTotal: number;
  description?: string;
}

export interface Tranche {
  id?: number;
  fraisScolariteId: number;
  numero: number;
  montantDu: number;
  dateEcheance: string;
  description?: string;
}

export interface Paiement {
  id?: number;
  etudiantId: number;
  trancheId: number;
  montantPaye: number;
  modePaiement?: string;
}

export interface EtatFinancier {
  etudiantId: number;
  montantTotal: number;
  montantPaye: number;
  resteAPayer: number;
  statut: string;
  tranches: TrancheDetail[];
}

export interface TrancheDetail {
  trancheId: number;
  numero: number;
  montantDu: number;
  montantPaye: number;
  resteATrancher: number;
  dateEcheance: string;
  statutTranche: string;
}