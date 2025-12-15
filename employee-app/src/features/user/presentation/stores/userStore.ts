import { defineStore } from 'pinia';
import type { UserEntity, UserFilterEntity } from '../../domain/entity/UserEntity';
import userContainer from '../../core/di/UserContainer';

export const useUserStore = defineStore('user', {
  state: () => ({
    users: [] as UserEntity[],
    currentUser: null as UserEntity | null,
    total: 0,
    page: 1,
    limit: 10,
    loading: false,
    error: null as string | null,
  }),

  actions: {
    async fetchUsers(page: number = 1, limit: number = 10, filters?: UserFilterEntity) {
      this.loading = true;
      this.error = null;
      try {
        const usecase = userContainer.provideUsecasePaging();
        const result = await usecase.execute(page, limit, filters);
        this.users = result.data;
        this.total = result.total;
        this.page = result.page;
        this.limit = result.limit;
      } catch (error: any) {
        this.error = error.message || 'Failed to fetch users';
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async fetchUserById(id: number) {
      this.loading = true;
      this.error = null;
      try {
        const usecase = userContainer.provideUsecaseGetById();
        this.currentUser = await usecase.execute(id);
      } catch (error: any) {
        this.error = error.message || 'Failed to fetch user';
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async createUser(data: Omit<UserEntity, 'id' | 'createdAt' | 'updatedAt'>) {
      this.loading = true;
      this.error = null;
      try {
        const usecase = userContainer.provideUsecaseAdd();
        const newUser = await usecase.execute(data);
        this.users.unshift(newUser);
        return newUser;
      } catch (error: any) {
        this.error = error.message || 'Failed to create user';
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async updateUser(id: number, data: Partial<UserEntity>) {
      this.loading = true;
      this.error = null;
      try {
        const usecase = userContainer.provideUsecaseUpdate();
        const updatedUser = await usecase.execute(id, data);
        const index = this.users.findIndex(user => user.id === id);
        if (index !== -1) {
          this.users[index] = updatedUser;
        }
        return updatedUser;
      } catch (error: any) {
        this.error = error.message || 'Failed to update user';
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async deleteUser(id: number) {
      this.loading = true;
      this.error = null;
      try {
        const usecase = userContainer.provideUsecaseDelete();
        await usecase.execute(id);
        this.users = this.users.filter(user => user.id !== id);
      } catch (error: any) {
        this.error = error.message || 'Failed to delete user';
        throw error;
      } finally {
        this.loading = false;
      }
    },

    clearCurrentUser() {
      this.currentUser = null;
    },

    clearError() {
      this.error = null;
    },
  },
});
