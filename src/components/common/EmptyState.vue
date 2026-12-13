<script setup lang="ts">
withDefaults(
  defineProps<{
    icon?: string
    title: string
    description?: string
  }>(),
  { icon: 'pi pi-inbox' },
)
</script>

<template>
  <div class="empty-state">
    <i :class="[icon, 'empty-state__icon']" aria-hidden="true" />
    <p class="empty-state__title">{{ title }}</p>
    <p v-if="description" class="empty-state__description">{{ description }}</p>
    <slot />
  </div>
</template>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.375rem;
  padding: 2rem 1rem;
  text-align: center;
  color: var(--p-text-muted-color);
}

.empty-state__icon {
  font-size: 1.75rem;
  margin-bottom: 0.25rem;
}

.empty-state__title {
  margin: 0;
  font-weight: 600;
  color: var(--p-text-color);
}

.empty-state__description {
  margin: 0;
  font-size: 0.875rem;
}
</style>
