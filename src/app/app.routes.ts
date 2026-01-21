import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';  // ← Changé
import { EmployeeList } from './components/employee-list/employee-list';
import { EmployeeForm } from './components/employee-form/employee-form';
import { DepartmentList } from './components/department-list/department-list';
import { DepartmentForm } from './components/department-form/department-form';
import { NotFoundComponent } from './components/not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'employees', component: EmployeeList },
  { path: 'employees/new', component: EmployeeForm },
  { path: 'employees/edit/:id', component: EmployeeForm },
  { path: 'departments', component: DepartmentList },
  { path: 'departments/new', component: DepartmentForm },
  { path: 'departments/edit/:id', component: DepartmentForm },
  { path: '**', component: NotFoundComponent }
];
