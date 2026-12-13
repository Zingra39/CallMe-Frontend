<script setup lang="ts">
import Button from 'primevue/button'

defineProps<{
  page: number
  hasNext: boolean
  disabled?: boolean
}>()

const emit = defineEmits<{ previous: []; next: [] }>()
</script>

<template>
  <nav class="paginator" aria-label="Paginação">
    <Button
      icon="pi pi-chevron-left"
      variant="text"
      rounded
      aria-label="Página anterior"
      :disabled="disabled || page <= 1"
      @click="emit('previous')"
    />
    <span class="paginator__label">Página {{ page }}</span>
    <Button
      icon="pi pi-chevron-right"
      variant="text"
      rounded
      aria-label="Próxima página"
      :disabled="disabled || !hasNext"
      @click="emit('next')"
    />
  </nav>
</template>

<style scoped>
.paginator {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.25rem;
}

.paginator__label {
  min-width: 5.5rem;
  text-align: center;
  font-size: 0.875rem;
  color: var(--p-text-muted-color);
}
</style>
