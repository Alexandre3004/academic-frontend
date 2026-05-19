// ── infrastructure.model.ts ───────────────────────────────
export interface Batiment {
  id?: number;
  nom: string;
  adresse?: string;
  description?: string;
}

export interface Etage {
  id?: number;
  numero: number;
  description?: string;
  batimentId: number;
}

export interface Salle {
  id?: number;
  code: string;
  capacite: number;
  type: string;
  disponible?: boolean;
  etageId: number;
}