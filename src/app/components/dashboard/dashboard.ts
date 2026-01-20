import { DepartmentService } from './../../services/department';
import { EmployeeService } from './../../services/employee';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Employee, EmployeeStatus } from '../../models/employee';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  employeeCount: number = 0;
  departmentCount: number = 0;
  activeEmployees: number = 0;
  onLeaveEmployees: number = 0;
  loading: boolean = true;
  error: string = '';

  constructor(
    private employeeService: EmployeeService,
    private departmentService: DepartmentService
  ) {}

  ngOnInit(): void {
    this.loadStatistics();
  }

  loadStatistics(): void {
    this.loading = true;
    this.error = '';

    // Charger le nombre total d'employés
    this.employeeService.count().subscribe({
      next: (count) => {
        this.employeeCount = count;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des employés:', err);
        this.error = 'Impossible de charger les statistiques des employés';
      }
    });

    // Charger le nombre de départements
    this.departmentService.count().subscribe({
      next: (count) => {
        this.departmentCount = count;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des départements:', err);
      }
    });

    // Charger tous les employés pour calculer les statistiques
    this.employeeService.getAll().subscribe({
      next: (employees: Employee[]) => {
        this.activeEmployees = employees.filter(e => e.status === EmployeeStatus.ACTIF).length;
        this.onLeaveEmployees = employees.filter(e => e.status === EmployeeStatus.EN_CONGE).length;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des employés:', err);
        this.error = 'Impossible de charger les données';
        this.loading = false;
      }
    });
  }
}
