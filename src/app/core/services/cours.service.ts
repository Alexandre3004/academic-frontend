import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cours } from '../../models/cours.model';

const API_URL = 'http://localhost:8080/api';

@Injectable({ providedIn: 'root' })
export class CoursService {

  private url = `${API_URL}/cours`;

  constructor(private http: HttpClient) {}

  findAll(): Observable<Cours[]> {
    return this.http.get<Cours[]>(this.url);
  }
  findById(id: number): Observable<Cours> {
    return this.http.get<Cours>(`${this.url}/${id}`);
  }
  create(c: Cours): Observable<Cours> {
    return this.http.post<Cours>(this.url, c);
  }
  update(id: number, c: Cours): Observable<Cours> {
    return this.http.put<Cours>(`${this.url}/${id}`, c);
  }
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
  affecterEnseignant(coursId: number, enseignantId: number): Observable<Cours> {
    return this.http.post<Cours>(
      `${this.url}/${coursId}/enseignants/${enseignantId}`, {});
  }
}