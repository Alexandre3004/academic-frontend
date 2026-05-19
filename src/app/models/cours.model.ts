// ── cours.model.ts ────────────────────────────────────────
export interface Cours {
  id?: number;
  code: string;
  intitule: string;
  volumeHoraire?: number;
  niveau?: string;
  semestre?: string;
  departementId?: number;
  enseignantIds?: number[];
  createdAt?: string;
}