// ── scolarite.model.ts ────────────────────────────────────
export interface Etudiant {
  id?: number;
  matricule: string;
  nom: string;
  prenom: string;
  email: string;
  telephone?: string;
  promotion?: string;
  niveau?: string;
  departementId?: number;
}

export interface Inscription {
  id?: number;
  etudiantId: number;
  coursId: number;
  anneeAcademique?: string;
  statut?: string;
}

export interface Groupe {
  id?: number;
  nom: string;
  type: string;
  capaciteMax: number;
  coursId?: number;
  anneeAcademique?: string;
  etudiantIds?: number[];
  nombreEtudiants?: number;
}