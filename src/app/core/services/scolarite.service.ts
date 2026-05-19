import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Etudiant, Inscription, Groupe } from '../../models/scolarite.model';

const API_URL = 'http://localhost:8080/api';

@Injectable({ providedIn: 'root' })
export class ScolariteService {

  private etuUrl    = `${API_URL}/etudiants`;
  private inscUrl   = `${API_URL}/inscriptions`;
  private groupeUrl = `${API_URL}/groupes`;

  constructor(private http: HttpClient) {}

  findAllEtudiants(): Observable<Etudiant[]> {
    return this.http.get<Etudiant[]>(this.etuUrl);
  }
  createEtudiant(e: Etudiant): Observable<Etudiant> {
    return this.http.post<Etudiant>(this.etuUrl, e);
  }
  updateEtudiant(id: number, e: Etudiant): Observable<Etudiant> {
    return this.http.put<Etudiant>(`${this.etuUrl}/${id}`, e);
  }
  deleteEtudiant(id: number): Observable<void> {
    return this.http.delete<void>(`${this.etuUrl}/${id}`);
  }
  findAllInscriptions(): Observable<Inscription[]> {
    return this.http.get<Inscription[]>(this.inscUrl);
  }
  createInscription(i: Inscription): Observable<Inscription> {
    return this.http.post<Inscription>(this.inscUrl, i);
  }
  findAllGroupes(): Observable<Groupe[]> {
    return this.http.get<Groupe[]>(this.groupeUrl);
  }
  createGroupe(g: Groupe): Observable<Groupe> {
    return this.http.post<Groupe>(this.groupeUrl, g);
  }
  ajouterEtudiantGroupe(groupeId: number, etudiantId: number): Observable<Groupe> {
    return this.http.post<Groupe>(
      `${this.groupeUrl}/${groupeId}/etudiants/${etudiantId}`, {});
  }
}