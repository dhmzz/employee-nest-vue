<template>
  <div class="table-responsive">
    <table class="table table-hover">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Username</th>
          <th>Role</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="users.length === 0">
          <td colspan="5" class="text-center text-muted">
            No users found
          </td>
        </tr>
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.id }}</td>
          <td>{{ user.name }}</td>
          <td>{{ user.username }}</td>
          <td>
            <span class="badge" :class="getRoleBadgeClass(user.role)">
              {{ user.role }}
            </span>
          </td>
          <td>
            <button
              class="btn btn-sm btn-warning me-2"
              @click="$emit('edit', user)"
            >
              Edit
            </button>
            <button
              class="btn btn-sm btn-danger"
              @click="$emit('delete', user.id)"
            >
              Delete
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import type { UserEntity } from '../../domain/entity/UserEntity';

defineProps<{
  users: UserEntity[];
}>();

defineEmits<{
  (e: 'edit', user: UserEntity): void;
  (e: 'delete', id: number): void;
}>();

const getRoleBadgeClass = (role: string) => {
  return role === 'admin' ? 'bg-danger' : 'bg-primary';
};
</script>
