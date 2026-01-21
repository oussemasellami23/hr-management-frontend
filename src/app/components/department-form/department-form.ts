import { DepartmentService } from './../../services/department';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { Department, DepartmentCreate } from '../../models/department';

@Component({
  selector: 'app-department-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './department-form.html',
  styleUrl: './department-form.css'
})
export class DepartmentForm implements OnInit {

  department: DepartmentCreate = {
    name: '',
    description: '',
    location: ''
  };

  isEditMode: boolean = false;
  departmentId: number | null = null;

  loading: boolean = false;
  submitting: boolean = false;
  error: string = '';
  success: string = '';

  constructor(
    private departmentService: DepartmentService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.departmentId = +id;
      this.loadDepartment(this.departmentId);
    }
  }

  loadDepartment(id: number): void {
    this.loading = true;
    this.departmentService.getById(id).subscribe({
      next: (data: Department) => {
        this.department = {
          name: data.name,
          description: data.description || '',
          location: data.location || ''
        };
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Erreur chargement département:', err);
        this.error = 'Impossible de charger le département';
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    this.submitting = true;
    this.error = '';
    this.success = '';

    if (this.isEditMode && this.departmentId) {
      this.departmentService.update(this.departmentId, this.department).subscribe({
        next: () => {
          this.success = 'Département modifié avec succès!';
          this.submitting = false;
          setTimeout(() => this.router.navigate(['/departments']), 1500);
        },
        error: (err: any) => {
          console.error('Erreur modification:', err);
          this.error = err.error?.message || 'Erreur lors de la modification';
          this.submitting = false;
        }
      });
    } else {
      this.departmentService.create(this.department).subscribe({
        next: () => {
          this.success = 'Département créé avec succès!';
          this.submitting = false;
          setTimeout(() => this.router.navigate(['/departments']), 1500);
        },
        error: (err: any) => {
          console.error('Erreur création:', err);
          this.error = err.error?.message || 'Erreur lors de la création';
          this.submitting = false;
        }
      });
    }
  }

  resetForm(): void {
    if (this.isEditMode && this.departmentId) {
      this.loadDepartment(this.departmentId);
    } else {
      this.department = {
        name: '',
        description: '',
        location: ''
      };
    }
    this.error = '';
    this.success = '';
  }
}
