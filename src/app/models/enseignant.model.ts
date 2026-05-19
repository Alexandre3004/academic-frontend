// ── enseignant.model.ts ───────────────────────────────────
export interface Enseignant {
  id?: number;
  nom: string;
  prenom: string;
  email: string;
  telephone?: string;
  specialite?: string;
  grade?: string;
  departementIds?: number[];
  createdAt?: string;
}