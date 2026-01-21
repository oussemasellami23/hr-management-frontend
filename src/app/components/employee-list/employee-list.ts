import { EmployeeService } from './../../services/employee';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Employee, EmployeeStatus } from '../../models/employee';

declare var bootstrap: any;

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList implements OnInit {

  employees: Employee[] = [];
  filteredEmployees: Employee[] = [];
  loading: boolean = true;
  error: string = '';

  searchTerm: string = '';
  filterStatus: string = '';

  employeeToDelete: Employee | null = null;
  deleteModal: any;

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.loading = true;
    this.error = '';

    this.employeeService.getAll().subscribe({
      next: (data: Employee[]) => {
        this.employees = data;
        this.applyFilters();
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Erreur:', err);
        this.error = 'Impossible de charger les employés. Vérifiez que le backend est lancé.';
        this.loading = false;
      }
    });
  }

  onSearch(): void {
    this.applyFilters();
  }

  onFilterChange(): void {
    this.applyFilters();
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.applyFilters();
  }

  applyFilters(): void {
    let result = [...this.employees];

    // Filtre par recherche
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      result = result.filter(emp =>
        emp.firstName?.toLowerCase().includes(term) ||
        emp.lastName?.toLowerCase().includes(term) ||
        emp.email?.toLowerCase().includes(term) ||
        emp.position?.toLowerCase().includes(term) ||
        emp.departmentName?.toLowerCase().includes(term)
      );
    }

    // Filtre par statut
    if (this.filterStatus) {
      result = result.filter(emp => emp.status === this.filterStatus);
    }

    this.filteredEmployees = result;
  }

  getStatusBadgeClass(status: string | undefined): string {
    const classes: { [key: string]: string } = {
      'ACTIF': 'badge bg-success',
      'INACTIF': 'badge bg-secondary',
      'EN_CONGE': 'badge bg-warning text-dark',
      'LICENCIE': 'badge bg-danger'
    };
    return classes[status || ''] || 'badge bg-secondary';
  }

  getStatusLabel(status: string | undefined): string {
    const labels: { [key: string]: string } = {
      'ACTIF': 'Actif',
      'INACTIF': 'Inactif',
      'EN_CONGE': 'En congé',
      'LICENCIE': 'Licencié'
    };
    return labels[status || ''] || status || 'Inconnu';
  }

  confirmDelete(employee: Employee): void {
    this.employeeToDelete = employee;
    const modalElement = document.getElementById('deleteModal');
    if (modalElement) {
      this.deleteModal = new bootstrap.Modal(modalElement);
      this.deleteModal.show();
    }
  }

  deleteEmployee(): void {
    if (!this.employeeToDelete || !this.employeeToDelete.id) return;

    this.employeeService.delete(this.employeeToDelete.id).subscribe({
      next: () => {
        this.employees = this.employees.filter(e => e.id !== this.employeeToDelete?.id);
        this.applyFilters();
        this.deleteModal?.hide();
        this.employeeToDelete = null;
      },
      error: (err: any) => {
        console.error('Erreur suppression:', err);
        alert('Erreur lors de la suppression');
      }
    });
  }
}
