<template>
  <div
    class="modal fade"
    :class="{ show: show, 'd-block': show }"
    tabindex="-1"
    style="background-color: rgba(0,0,0,0.5)"
  >
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">
            {{ isEdit ? 'Edit User' : 'Add New User' }}
          </h5>
          <button type="button" class="btn-close" @click="handleClose"></button>
        </div>
        <form @submit.prevent="handleSubmit">
          <div class="modal-body">
            <div class="mb-3">
              <label for="name" class="form-label">Name *</label>
              <input
                v-model="form.name"
                type="text"
                class="form-control"
                id="name"
                required
              />
            </div>

            <div class="mb-3">
              <label for="username" class="form-label">Username *</label>
              <input
                v-model="form.username"
                type="text"
                class="form-control"
                id="username"
                :disabled="isEdit"
                required
              />
            </div>

            <div class="mb-3">
              <label for="password" class="form-label">
                Password {{ isEdit ? '(leave blank to keep current)' : '*' }}
              </label>
              <input
                v-model="form.password"
                type="password"
                class="form-control"
                id="password"
                :required="!isEdit"
              />
            </div>

            <div class="mb-3">
              <label for="role" class="form-label">Role *</label>
              <select
                v-model="form.role"
                class="form-select"
                id="role"
                required
              >
                <option value="">Select Role</option>
                <option value="admin">Admin</option>
                <option value="user">User</option>
              </select>
            </div>

            <div v-if="error" class="alert alert-danger" role="alert">
              {{ error }}
            </div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="handleClose">
              Cancel
            </button>
            <button type="submit" class="btn btn-primary" :disabled="loading">
              {{ loading ? 'Saving...' : 'Save' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { useUserStore } from '../stores/userStore';
import type { UserEntity } from '../../domain/entity/UserEntity';

const props = defineProps<{
  show: boolean;
  user: UserEntity | null;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'success'): void;
}>();

const store = useUserStore();

const form = ref({
  name: '',
  username: '',
  password: '',
  role: '',
});

const loading = ref(false);
const error = ref('');

const isEdit = computed(() => !!props.user);

watch(
  () => props.show,
  (newVal) => {
    if (newVal) {
      if (props.user) {
        form.value = {
          name: props.user.name,
          username: props.user.username,
          password: '',
          role: props.user.role,
        };
      } else {
        resetForm();
      }
      error.value = '';
    }
  }
);

const resetForm = () => {
  form.value = {
    name: '',
    username: '',
    password: '',
    role: '',
  };
};

const handleSubmit = async () => {
  loading.value = true;
  error.value = '';

  try {
    const payload: any = { ...form.value };
    
    // Remove password if empty on edit
    if (isEdit.value && !payload.password) {
      delete payload.password;
    }

    if (isEdit.value && props.user) {
      await store.updateUser(props.user.id, payload);
    } else {
      await store.createUser(payload);
    }
    emit('success');
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Operation failed';
  } finally {
    loading.value = false;
  }
};

const handleClose = () => {
  emit('close');
};
</script>
