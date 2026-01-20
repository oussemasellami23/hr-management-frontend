import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Department, DepartmentCreate } from '../models/department';

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {

  private apiUrl = 'http://localhost:8080/api/departments';

  constructor(private http: HttpClient) { }

  // GET - Obtenir tous les départements
  getAll(): Observable<Department[]> {
    return this.http.get<Department[]>(this.apiUrl);
  }

  // GET - Obtenir un département par ID
  getById(id: number): Observable<Department> {
    return this.http.get<Department>(`${this.apiUrl}/${id}`);
  }

  // POST - Créer un département
  create(department: DepartmentCreate): Observable<Department> {
    return this.http.post<Department>(this.apiUrl, department);
  }

  // PUT - Modifier un département
  update(id: number, department: DepartmentCreate): Observable<Department> {
    return this.http.put<Department>(`${this.apiUrl}/${id}`, department);
  }

  // DELETE - Supprimer un département
  delete(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' });
  }

  // GET - Compter les départements
  count(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/count`);
  }
}
