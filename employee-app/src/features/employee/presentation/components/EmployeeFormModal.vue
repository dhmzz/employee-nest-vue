<template>
  <div
    class="modal fade"
    :class="{ show: show, 'd-block': show }"
    tabindex="-1"
    style="background-color: rgba(0,0,0,0.5)"
  >
    <div class="modal-dialog modal-lg">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">
            {{ isEdit ? 'Edit Employee' : 'Add New Employee' }}
          </h5>
          <button type="button" class="btn-close" @click="handleClose"></button>
        </div>
        <form @submit.prevent="handleSubmit">
          <div class="modal-body">
            <div class="row g-3">
              <div class="col-md-6">
                <label for="noreg" class="form-label">No. Reg *</label>
                <input
                  v-model="form.noreg"
                  type="text"
                  class="form-control"
                  id="noreg"
                  :disabled="isEdit"
                  required
                />
              </div>

              <div class="col-md-6">
                <label for="name" class="form-label">Name *</label>
                <input
                  v-model="form.name"
                  type="text"
                  class="form-control"
                  id="name"
                  required
                />
              </div>

              <div class="col-md-6">
                <label for="email" class="form-label">Email *</label>
                <input
                  v-model="form.email"
                  type="email"
                  class="form-control"
                  id="email"
                  required
                />
              </div>

              <div class="col-md-6">
                <label for="phone" class="form-label">Phone *</label>
                <input
                  v-model="form.phone"
                  type="tel"
                  class="form-control"
                  id="phone"
                  required
                />
              </div>

              <div class="col-md-6">
                <label for="position" class="form-label">Position *</label>
                <input
                  v-model="form.position"
                  type="text"
                  class="form-control"
                  id="position"
                  required
                />
              </div>

              <div class="col-md-6">
                <label for="photo" class="form-label">Photo URL</label>
                <input
                  v-model="form.photo"
                  type="text"
                  class="form-control"
                  id="photo"
                />
              </div>
            </div>

            <div v-if="error" class="alert alert-danger mt-3" role="alert">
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
import { useEmployeeStore } from '../stores/employeeStore';
import type { EmployeeEntity } from '../../domain/entity/EmployeeEntity';

const props = defineProps<{
  show: boolean;
  employee: EmployeeEntity | null;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'success'): void;
}>();

const store = useEmployeeStore();

const form = ref({
  noreg: '',
  name: '',
  email: '',
  phone: '',
  position: '',
  photo: '',
});

const loading = ref(false);
const error = ref('');

const isEdit = computed(() => !!props.employee);

watch(
  () => props.show,
  (newVal) => {
    if (newVal) {
      if (props.employee) {
        form.value = { ...props.employee };
      } else {
        resetForm();
      }
      error.value = '';
    }
  }
);

const resetForm = () => {
  form.value = {
    noreg: '',
    name: '',
    email: '',
    phone: '',
    position: '',
    photo: '',
  };
};

const handleSubmit = async () => {
  loading.value = true;
  error.value = '';

  try {
    if (isEdit.value) {
      await store.updateEmployee(form.value.noreg, form.value);
    } else {
      await store.createEmployee(form.value);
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
