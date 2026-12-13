<script setup lang="ts">
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import ContactAvatar from './ContactAvatar.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import { findPrimary } from '@/utils/contact'
import { formatPhone } from '@/utils/formatters'
import type { Contact } from '@/types/contact'

withDefaults(
  defineProps<{
    contacts: Contact[]
    loading?: boolean
    emptyDescription?: string
  }>(),
  { emptyDescription: 'Os contatos cadastrados aparecerão aqui.' },
)

const emit = defineEmits<{ select: [contact: Contact] }>()

const primaryEmail = (contact: Contact) => findPrimary(contact.emails)?.address
const primaryPhone = (contact: Contact) => {
  const phone = findPrimary(contact.phones)
  return phone ? formatPhone(phone.number) : undefined
}
</script>

<template>
  <DataTable
    :value="contacts"
    :loading="loading"
    data-key="id"
    selection-mode="single"
    :meta-key-selection="false"
    row-hover
    class="contact-table"
    @row-select="emit('select', $event.data)"
  >
    <Column header="Nome">
      <template #body="{ data }">
        <div class="contact-table__name">
          <ContactAvatar :name="data.name" />
          <span>{{ data.name }}</span>
        </div>
      </template>
    </Column>

    <Column header="E-mail principal">
      <template #body="{ data }">
        <span v-if="primaryEmail(data)">{{ primaryEmail(data) }}</span>
        <span v-else class="contact-table__empty">—</span>
      </template>
    </Column>

    <Column header="Telefone principal">
      <template #body="{ data }">
        <span v-if="primaryPhone(data)" class="contact-table__phone">
          {{ primaryPhone(data) }}
        </span>
        <span v-else class="contact-table__empty">—</span>
      </template>
    </Column>

    <Column class="contact-table__arrow" header-class="contact-table__arrow">
      <template #body>
        <i class="pi pi-chevron-right" aria-hidden="true" />
      </template>
    </Column>

    <template #empty>
      <EmptyState
        icon="pi pi-users"
        title="Nenhum contato encontrado"
        :description="emptyDescription"
      />
    </template>
  </DataTable>
</template>

<style scoped>
.contact-table :deep(tbody tr) {
  cursor: pointer;
}

.contact-table__name {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 500;
}

.contact-table__phone {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.contact-table__empty {
  color: var(--p-text-muted-color);
}

.contact-table :deep(.contact-table__arrow) {
  width: 3rem;
  text-align: right;
  color: var(--p-text-muted-color);
}
</style>
