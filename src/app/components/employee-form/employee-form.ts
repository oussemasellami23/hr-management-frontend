import { DepartmentService } from './../../services/department';
import { EmployeeService } from './../../services/employee';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { Employee, EmployeeCreate, EmployeeStatus } from '../../models/employee';
import { Department } from '../../models/department';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css'
})
export class EmployeeForm implements OnInit {

  employee: EmployeeCreate = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    hireDate: '',
    salary: undefined,
    position: '',
    status: EmployeeStatus.ACTIF
  };

  departments: Department[] = [];
  selectedDepartmentId: number | null = null;

  isEditMode: boolean = false;
  employeeId: number | null = null;

  loading: boolean = false;
  submitting: boolean = false;
  error: string = '';
  success: string = '';

  constructor(
    private employeeService: EmployeeService,
    private departmentService: DepartmentService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadDepartments();

    // Vérifier si on est en mode édition
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.employeeId = +id;
      this.loadEmployee(this.employeeId);
    }
  }

  loadDepartments(): void {
    this.departmentService.getAll().subscribe({
      next: (data: Department[]) => {
        this.departments = data;
      },
      error: (err: any) => {
        console.error('Erreur chargement départements:', err);
      }
    });
  }

  loadEmployee(id: number): void {
    this.loading = true;
    this.employeeService.getById(id).subscribe({
      next: (data: Employee) => {
        this.employee = {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone || '',
          hireDate: data.hireDate || '',
          salary: data.salary,
          position: data.position || '',
          status: data.status || EmployeeStatus.ACTIF
        };
        this.selectedDepartmentId = data.departmentId || null;
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Erreur chargement employé:', err);
        this.error = 'Impossible de charger l\'employé';
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    this.submitting = true;
    this.error = '';
    this.success = '';

    if (this.isEditMode && this.employeeId) {
      // Mode modification
      this.employeeService.update(this.employeeId, this.employee).subscribe({
        next: (result: Employee) => {
          // Affecter le département si sélectionné
          if (this.selectedDepartmentId) {
            this.employeeService.assignDepartment(result.id!, this.selectedDepartmentId).subscribe({
              next: () => {
                this.success = 'Employé modifié avec succès!';
                this.submitting = false;
                setTimeout(() => this.router.navigate(['/employees']), 1500);
              },
              error: (err: any) => {
                console.error('Erreur affectation département:', err);
                this.success = 'Employé modifié (département non affecté)';
                this.submitting = false;
              }
            });
          } else {
            this.success = 'Employé modifié avec succès!';
            this.submitting = false;
            setTimeout(() => this.router.navigate(['/employees']), 1500);
          }
        },
        error: (err: any) => {
          console.error('Erreur modification:', err);
          this.error = err.error?.message || 'Erreur lors de la modification';
          this.submitting = false;
        }
      });
    } else {
      // Mode création
      this.employeeService.create(this.employee).subscribe({
        next: (result: Employee) => {
          // Affecter le département si sélectionné
          if (this.selectedDepartmentId && result.id) {
            this.employeeService.assignDepartment(result.id, this.selectedDepartmentId).subscribe({
              next: () => {
                this.success = 'Employé créé avec succès!';
                this.submitting = false;
                setTimeout(() => this.router.navigate(['/employees']), 1500);
              },
              error: (err: any) => {
                console.error('Erreur affectation département:', err);
                this.success = 'Employé créé (département non affecté)';
                this.submitting = false;
              }
            });
          } else {
            this.success = 'Employé créé avec succès!';
            this.submitting = false;
            setTimeout(() => this.router.navigate(['/employees']), 1500);
          }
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
    if (this.isEditMode && this.employeeId) {
      this.loadEmployee(this.employeeId);
    } else {
      this.employee = {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        hireDate: '',
        salary: undefined,
        position: '',
        status: EmployeeStatus.ACTIF
      };
      this.selectedDepartmentId = null;
    }
    this.error = '';
    this.success = '';
  }
}
