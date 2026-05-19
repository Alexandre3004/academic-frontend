import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Departement } from '../../models/departement.model';

const API_URL = 'http://localhost:8080/api';

@Injectable({ providedIn: 'root' })
export class DepartementService {

  private url = `${API_URL}/departements`;

  constructor(private http: HttpClient) {}

  findAll(): Observable<Departement[]> {
    return this.http.get<Departement[]>(this.url);
  }
  findById(id: number): Observable<Departement> {
    return this.http.get<Departement>(`${this.url}/${id}`);
  }
  create(dept: Departement): Observable<Departement> {
    return this.http.post<Departement>(this.url, dept);
  }
  update(id: number, dept: Departement): Observable<Departement> {
    return this.http.put<Departement>(`${this.url}/${id}`, dept);
  }
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}