<script setup lang="ts">
import Button from 'primevue/button'
import Message from 'primevue/message'

defineProps<{ message: string }>()
const emit = defineEmits<{ retry: [] }>()
</script>

<template>
  <Message severity="error" icon="pi pi-exclamation-circle">
    <div class="error-state">
      <span>{{ message }}</span>
      <Button
        label="Tentar novamente"
        icon="pi pi-refresh"
        size="small"
        severity="danger"
        variant="outlined"
        @click="emit('retry')"
      />
    </div>
  </Message>
</template>

<style scoped>
.error-state {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  width: 100%;
}
</style>
