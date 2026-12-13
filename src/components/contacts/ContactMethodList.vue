<script setup lang="ts">
import Button from 'primevue/button'
import Tag from 'primevue/tag'
import ContactTypeTag from './ContactTypeTag.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import type { ContactMethodItem } from '@/types/contactMethod'

defineProps<{
  items: ContactMethodItem[]
  icon: string
  emptyText: string
}>()

const emit = defineEmits<{ edit: [id: string]; remove: [item: ContactMethodItem] }>()
</script>

<template>
  <ul v-if="items.length" class="method-list">
    <li v-for="item in items" :key="item.id" class="method-list__item">
      <i :class="[icon, 'method-list__icon']" aria-hidden="true" />
      <a :href="item.href" class="method-list__value">{{ item.value }}</a>
      <div class="method-list__tags">
        <Tag v-if="item.isPrimary" value="Principal" severity="success" icon="pi pi-star-fill" />
        <ContactTypeTag :type="item.type" />
      </div>
      <Button
        icon="pi pi-pencil"
        variant="text"
        severity="secondary"
        rounded
        size="small"
        :aria-label="`Editar ${item.value}`"
        @click="emit('edit', item.id)"
      />
      <Button
        icon="pi pi-trash"
        variant="text"
        severity="danger"
        rounded
        size="small"
        :aria-label="`Excluir ${item.value}`"
        @click="emit('remove', item)"
      />
    </li>
  </ul>
  <EmptyState v-else :icon="icon" :title="emptyText" />
</template>

<style scoped>
.method-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.method-list__item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--p-content-border-color);
}

.method-list__item:last-child {
  border-bottom: none;
}

.method-list__icon {
  color: var(--p-text-muted-color);
}

.method-list__value {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
  color: var(--p-text-color);
  text-decoration: none;
  font-variant-numeric: tabular-nums;
}

.method-list__value:hover {
  color: var(--p-primary-color);
  text-decoration: underline;
}

.method-list__tags {
  display: flex;
  gap: 0.375rem;
}
</style>
