import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FraisScolarite, Tranche, Paiement,
         EtatFinancier } from '../../models/paiement.model';

const API_URL = 'http://localhost:8080/api';

@Injectable({ providedIn: 'root' })
export class PaiementService {

  private fraisUrl    = `${API_URL}/frais`;
  private trancheUrl  = `${API_URL}/tranches`;
  private paiementUrl = `${API_URL}/paiements`;

  constructor(private http: HttpClient) {}

  findAllFrais(): Observable<FraisScolarite[]> {
    return this.http.get<FraisScolarite[]>(this.fraisUrl);
  }
  createFrais(f: FraisScolarite): Observable<FraisScolarite> {
    return this.http.post<FraisScolarite>(this.fraisUrl, f);
  }
  findTranchesParFrais(fraisId: number): Observable<Tranche[]> {
    return this.http.get<Tranche[]>(`${this.trancheUrl}/frais/${fraisId}`);
  }
  createTranche(t: Tranche): Observable<Tranche> {
    return this.http.post<Tranche>(this.trancheUrl, t);
  }
  enregistrer(p: Paiement): Observable<Paiement> {
    return this.http.post<Paiement>(this.paiementUrl, p);
  }
  findByEtudiant(etudiantId: number): Observable<Paiement[]> {
    return this.http.get<Paiement[]>(
      `${this.paiementUrl}/etudiant/${etudiantId}`);
  }
  getEtatFinancier(etudiantId: number, fraisId: number): Observable<EtatFinancier> {
    const params = new HttpParams().set('fraisId', fraisId);
    return this.http.get<EtatFinancier>(
      `${this.paiementUrl}/etat/${etudiantId}`, { params });
  }
}