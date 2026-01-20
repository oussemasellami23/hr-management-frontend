export interface Employee {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  hireDate?: string;
  salary?: number;
  position?: string;
  status?: EmployeeStatus;
  fullName?: string;
  departmentId?: number;
  departmentName?: string;
}

export enum EmployeeStatus {
  ACTIF = 'ACTIF',
  INACTIF = 'INACTIF',
  EN_CONGE = 'EN_CONGE',
  LICENCIE = 'LICENCIE'
}

export interface EmployeeCreate {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  hireDate?: string;
  salary?: number;
  position?: string;
  status?: EmployeeStatus;
}
