<template>
  <div class="user-view">
    <!-- Navbar -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
      <div class="container-fluid">
        <a class="navbar-brand" href="#">Employee Management</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav">
            <li class="nav-item">
              <router-link class="nav-link" :class="{ active: $route.name === 'employees' }" to="/employees">
                Employees
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" :class="{ active: $route.name === 'users' }" to="/users">
                Users
              </router-link>
            </li>
          </ul>
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <button class="btn btn-outline-light btn-sm" @click="handleLogout">
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <div class="container-fluid mt-4">
      <div class="row mb-3">
        <div class="col">
          <h2>Users</h2>
        </div>
        <div class="col text-end">
          <button class="btn btn-primary" @click="showCreateModal">
            <i class="bi bi-plus-circle"></i> Add User
          </button>
        </div>
      </div>

      <!-- Filter -->
      <div class="card mb-3">
        <div class="card-body">
          <div class="row g-3">
            <div class="col-md-6">
              <input
                v-model="filters.search"
                type="text"
                class="form-control"
                placeholder="Search by name or username..."
                @input="handleSearch"
              />
            </div>
            <div class="col-md-3">
              <select
                v-model="filters.role"
                class="form-select"
                @change="handleSearch"
              >
                <option value="">All Roles</option>
                <option value="admin">Admin</option>
                <option value="user">User</option>
              </select>
            </div>
            <div class="col-md-3">
              <button class="btn btn-secondary" @click="handleClearFilters">
                Clear Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="store.loading" class="text-center py-5">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
      </div>

      <!-- Error State -->
      <div v-else-if="store.error" class="alert alert-danger">
        {{ store.error }}
      </div>

      <!-- Table -->
      <div v-else class="card">
        <div class="card-body">
          <UserTable
            :users="store.users"
            @edit="handleEdit"
            @delete="handleDelete"
          />

          <!-- Pagination -->
          <nav class="mt-3">
            <ul class="pagination justify-content-center">
              <li class="page-item" :class="{ disabled: store.page === 1 }">
                <a class="page-link" href="#" @click.prevent="goToPage(store.page - 1)">
                  Previous
                </a>
              </li>
              <li
                v-for="page in totalPages"
                :key="page"
                class="page-item"
                :class="{ active: store.page === page }"
              >
                <a class="page-link" href="#" @click.prevent="goToPage(page)">
                  {{ page }}
                </a>
              </li>
              <li class="page-item" :class="{ disabled: store.page === totalPages }">
                <a class="page-link" href="#" @click.prevent="goToPage(store.page + 1)">
                  Next
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <UserFormModal
      :show="showModal"
      :user="selectedUser"
      @close="handleCloseModal"
      @success="handleSuccess"
    />

    <!-- Delete Confirmation Modal -->
    <div
      class="modal fade"
      :class="{ show: showDeleteModal, 'd-block': showDeleteModal }"
      tabindex="-1"
      style="background-color: rgba(0,0,0,0.5)"
    >
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Confirm Delete</h5>
            <button type="button" class="btn-close" @click="showDeleteModal = false"></button>
          </div>
          <div class="modal-body">
            Are you sure you want to delete this user?
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="showDeleteModal = false">
              Cancel
            </button>
            <button type="button" class="btn btn-danger" @click="confirmDelete">
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '../stores/userStore';
import UserTable from '../components/UserTable.vue';
import UserFormModal from '../components/UserFormModal.vue';
import type { UserEntity } from '../../domain/entity/UserEntity';

const router = useRouter();
const store = useUserStore();

const showModal = ref(false);
const showDeleteModal = ref(false);
const selectedUser = ref<UserEntity | null>(null);
const userToDelete = ref<number | null>(null);

const filters = ref({
  search: '',
  role: '',
});

const totalPages = computed(() => Math.ceil(store.total / store.limit));

onMounted(() => {
  loadUsers();
});

const loadUsers = () => {
  store.fetchUsers(store.page, store.limit, filters.value);
};

const handleSearch = () => {
  store.fetchUsers(1, store.limit, filters.value);
};

const handleClearFilters = () => {
  filters.value = { search: '', role: '' };
  handleSearch();
};

const goToPage = (page: number) => {
  if (page >= 1 && page <= totalPages.value) {
    store.fetchUsers(page, store.limit, filters.value);
  }
};

const showCreateModal = () => {
  selectedUser.value = null;
  showModal.value = true;
};

const handleEdit = (user: UserEntity) => {
  selectedUser.value = user;
  showModal.value = true;
};

const handleDelete = (id: number) => {
  userToDelete.value = id;
  showDeleteModal.value = true;
};

const confirmDelete = async () => {
  if (userToDelete.value) {
    try {
      await store.deleteUser(userToDelete.value);
      showDeleteModal.value = false;
      userToDelete.value = null;
      loadUsers();
    } catch (error) {
      console.error('Failed to delete user:', error);
    }
  }
};

const handleCloseModal = () => {
  showModal.value = false;
  selectedUser.value = null;
};

const handleSuccess = () => {
  handleCloseModal();
  loadUsers();
};

const handleLogout = () => {
  localStorage.removeItem('access_token');
  localStorage.removeItem('user');
  router.push({ name: 'login' });
};
</script>

<style scoped>
.user-view {
  min-height: 100vh;
  background-color: #f8f9fa;
}
</style>
