import { DepartmentService } from './../../services/department';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Department } from '../../models/department';

declare var bootstrap: any;

@Component({
  selector: 'app-department-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './department-list.html',
  styleUrl: './department-list.css'
})
export class DepartmentList implements OnInit {

  departments: Department[] = [];
  loading: boolean = true;
  error: string = '';

  departmentToDelete: Department | null = null;
  deleteModal: any;

  constructor(private departmentService: DepartmentService) {}

  ngOnInit(): void {
    this.loadDepartments();
  }

  loadDepartments(): void {
    this.loading = true;
    this.error = '';

    this.departmentService.getAll().subscribe({
      next: (data: Department[]) => {
        this.departments = data;
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Erreur:', err);
        this.error = 'Impossible de charger les départements. Vérifiez que le backend est lancé.';
        this.loading = false;
      }
    });
  }

  confirmDelete(department: Department): void {
    this.departmentToDelete = department;
    const modalElement = document.getElementById('deleteModal');
    if (modalElement) {
      this.deleteModal = new bootstrap.Modal(modalElement);
      this.deleteModal.show();
    }
  }

  deleteDepartment(): void {
    if (!this.departmentToDelete || !this.departmentToDelete.id) return;

    this.departmentService.delete(this.departmentToDelete.id).subscribe({
      next: () => {
        this.departments = this.departments.filter(d => d.id !== this.departmentToDelete?.id);
        this.deleteModal?.hide();
        this.departmentToDelete = null;
      },
      error: (err: any) => {
        console.error('Erreur suppression:', err);
        alert('Erreur lors de la suppression. Le département contient peut-être des employés.');
      }
    });
  }
}
