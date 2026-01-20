export interface Department {
  id?: number;
  name: string;
  description?: string;
  location?: string;
  employeeCount?: number;
}

export interface DepartmentCreate {
  name: string;
  description?: string;
  location?: string;
}
