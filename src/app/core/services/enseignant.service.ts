import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Enseignant } from '../../models/enseignant.model';

const API_URL = 'http://localhost:8080/api';

@Injectable({ providedIn: 'root' })
export class EnseignantService {

  private url = `${API_URL}/enseignants`;

  constructor(private http: HttpClient) {}

  findAll(): Observable<Enseignant[]> {
    return this.http.get<Enseignant[]>(this.url);
  }
  findById(id: number): Observable<Enseignant> {
    return this.http.get<Enseignant>(`${this.url}/${id}`);
  }
  create(e: Enseignant): Observable<Enseignant> {
    return this.http.post<Enseignant>(this.url, e);
  }
  update(id: number, e: Enseignant): Observable<Enseignant> {
    return this.http.put<Enseignant>(`${this.url}/${id}`, e);
  }
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
  affecterDepartements(id: number, deptIds: number[]): Observable<Enseignant> {
    return this.http.post<Enseignant>(`${this.url}/${id}/departements`, deptIds);
  }
}