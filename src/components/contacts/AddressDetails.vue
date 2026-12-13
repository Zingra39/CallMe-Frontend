<script setup lang="ts">
import { computed } from 'vue'
import EmptyState from '@/components/common/EmptyState.vue'
import { hasAddress } from '@/utils/contact'
import { formatZipCode } from '@/utils/formatters'
import type { Address } from '@/types/contact'

const props = defineProps<{ address: Address | null }>()

const fields = computed(() => {
  const a = props.address
  if (!hasAddress(a)) return []

  return [
    { label: 'Rua', value: a.street },
    { label: 'Número', value: a.number?.toString() },
    { label: 'Bairro', value: a.neighborhood },
    { label: 'Cidade', value: a.city },
    { label: 'País', value: a.country },
    { label: 'CEP', value: a.zipCode ? formatZipCode(a.zipCode) : null },
  ].filter((field): field is { label: string; value: string } => !!field.value)
})
</script>

<template>
  <dl v-if="fields.length" class="address">
    <div v-for="field in fields" :key="field.label" class="address__field">
      <dt>{{ field.label }}</dt>
      <dd>{{ field.value }}</dd>
    </div>
  </dl>
  <EmptyState v-else icon="pi pi-map-marker" title="Nenhum endereço cadastrado" />
</template>

<style scoped>
.address {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr));
  gap: 1rem 1.5rem;
  margin: 0;
}

.address__field dt {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--p-text-muted-color);
}

.address__field dd {
  margin: 0.25rem 0 0;
  overflow-wrap: anywhere;
}
</style>
