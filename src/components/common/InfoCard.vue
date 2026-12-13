<script setup lang="ts">
import Card from 'primevue/card'

defineProps<{
  title: string
  icon: string
  count?: number
}>()
</script>

<template>
  <Card class="info-card">
    <template #title>
      <div class="info-card__header">
        <h2 class="info-card__title">
          <i :class="icon" aria-hidden="true" />
          <span>{{ title }}</span>
          <span v-if="count !== undefined" class="info-card__count">{{ count }}</span>
        </h2>
        <div v-if="$slots.actions" class="info-card__actions">
          <slot name="actions" />
        </div>
      </div>
    </template>
    <template #content>
      <slot />
    </template>
  </Card>
</template>

<style scoped>
.info-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.info-card__title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
}

.info-card__title .pi {
  color: var(--p-primary-color);
}

.info-card__count {
  display: inline-grid;
  place-items: center;
  min-width: 1.5rem;
  height: 1.5rem;
  padding: 0 0.375rem;
  border-radius: 999px;
  background: var(--p-content-hover-background);
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--p-text-muted-color);
}

.info-card__actions {
  display: flex;
  gap: 0.25rem;
}
</style>
