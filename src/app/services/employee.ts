import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee, EmployeeCreate } from '../models/employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private apiUrl = 'http://localhost:8080/api/employees';

  constructor(private http: HttpClient) { }

  // GET - Obtenir tous les employés
  getAll(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.apiUrl);
  }

  // GET - Obtenir un employé par ID
  getById(id: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.apiUrl}/${id}`);
  }

  // POST - Créer un employé
  create(employee: EmployeeCreate): Observable<Employee> {
    return this.http.post<Employee>(this.apiUrl, employee);
  }

  // PUT - Modifier un employé
  update(id: number, employee: EmployeeCreate): Observable<Employee> {
    return this.http.put<Employee>(`${this.apiUrl}/${id}`, employee);
  }

  // DELETE - Supprimer un employé
  delete(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' });
  }

  // GET - Compter les employés
  count(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/count`);
  }

  // PUT - Affecter un département
  assignDepartment(employeeId: number, departmentId: number): Observable<Employee> {
    return this.http.put<Employee>(`${this.apiUrl}/${employeeId}/department/${departmentId}`, {});
  }

  // GET - Employés par département
  getByDepartment(departmentId: number): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.apiUrl}/department/${departmentId}`);
  }
}
