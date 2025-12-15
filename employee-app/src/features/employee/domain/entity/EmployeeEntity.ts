export interface EmployeeEntity {
  noreg: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  photo?: string;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface EmployeeFilterEntity {
  position?: string;
  search?: string;
}

export interface EmployeePaginationEntity {
  data: EmployeeEntity[];
  total: number;
  page: number;
  limit: number;
}
