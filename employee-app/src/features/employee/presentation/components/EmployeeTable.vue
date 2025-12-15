<template>
  <div class="table-responsive">
    <table class="table table-hover">
      <thead>
        <tr>
          <th>No. Reg</th>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Position</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="employees.length === 0">
          <td colspan="6" class="text-center text-muted">
            No employees found
          </td>
        </tr>
        <tr v-for="employee in employees" :key="employee.noreg">
          <td>{{ employee.noreg }}</td>
          <td>{{ employee.name }}</td>
          <td>{{ employee.email }}</td>
          <td>{{ employee.phone }}</td>
          <td>{{ employee.position }}</td>
          <td>
            <button
              class="btn btn-sm btn-warning me-2"
              @click="$emit('edit', employee)"
            >
              Edit
            </button>
            <button
              class="btn btn-sm btn-danger"
              @click="$emit('delete', employee.noreg)"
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
import type { EmployeeEntity } from '../../domain/entity/EmployeeEntity';

defineProps<{
  employees: EmployeeEntity[];
}>();

defineEmits<{
  (e: 'edit', employee: EmployeeEntity): void;
  (e: 'delete', noreg: string): void;
}>();
</script>
