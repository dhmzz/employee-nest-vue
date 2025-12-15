import { defineStore } from 'pinia';
import type { EmployeeEntity, EmployeeFilterEntity } from '../../domain/entity/EmployeeEntity';
import employeeContainer from '../../core/di/EmployeeContainer';

export const useEmployeeStore = defineStore('employee', {
  state: () => ({
    employees: [] as EmployeeEntity[],
    currentEmployee: null as EmployeeEntity | null,
    total: 0,
    page: 1,
    limit: 10,
    loading: false,
    error: null as string | null,
  }),

  actions: {
    async fetchEmployees(page: number = 1, limit: number = 10, filters?: EmployeeFilterEntity) {
      this.loading = true;
      this.error = null;
      try {
        const usecase = employeeContainer.provideUsecasePaging();
        const result = await usecase.execute(page, limit, filters);
        this.employees = result.data;
        this.total = result.total;
        this.page = result.page;
        this.limit = result.limit;
      } catch (error: any) {
        this.error = error.message || 'Failed to fetch employees';
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async fetchEmployeeById(noreg: string) {
      this.loading = true;
      this.error = null;
      try {
        const usecase = employeeContainer.provideUsecaseGetById();
        this.currentEmployee = await usecase.execute(noreg);
      } catch (error: any) {
        this.error = error.message || 'Failed to fetch employee';
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async createEmployee(data: Omit<EmployeeEntity, 'createdAt' | 'updatedAt'>) {
      this.loading = true;
      this.error = null;
      try {
        const usecase = employeeContainer.provideUsecaseAdd();
        const newEmployee = await usecase.execute(data);
        this.employees.unshift(newEmployee);
        return newEmployee;
      } catch (error: any) {
        this.error = error.message || 'Failed to create employee';
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async updateEmployee(noreg: string, data: Partial<EmployeeEntity>) {
      this.loading = true;
      this.error = null;
      try {
        const usecase = employeeContainer.provideUsecaseUpdate();
        const updatedEmployee = await usecase.execute(noreg, data);
        const index = this.employees.findIndex(emp => emp.noreg === noreg);
        if (index !== -1) {
          this.employees[index] = updatedEmployee;
        }
        return updatedEmployee;
      } catch (error: any) {
        this.error = error.message || 'Failed to update employee';
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async deleteEmployee(noreg: string) {
      this.loading = true;
      this.error = null;
      try {
        const usecase = employeeContainer.provideUsecaseDelete();
        await usecase.execute(noreg);
        this.employees = this.employees.filter(emp => emp.noreg !== noreg);
      } catch (error: any) {
        this.error = error.message || 'Failed to delete employee';
        throw error;
      } finally {
        this.loading = false;
      }
    },

    clearCurrentEmployee() {
      this.currentEmployee = null;
    },

    clearError() {
      this.error = null;
    },
  },
});
