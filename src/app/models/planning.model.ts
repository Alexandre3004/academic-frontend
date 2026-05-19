// ── planning.model.ts ─────────────────────────────────────
export interface Creneau {
  id?: number;
  coursId: number;
  salleId: number;
  enseignantId: number;
  groupeId: number;
  jourSemaine: string;
  heureDebut: string;
  heureFin: string;
  typeSeance?: string;
  semestre?: string;
}