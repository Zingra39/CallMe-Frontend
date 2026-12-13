<script setup lang="ts">
import Card from 'primevue/card'
import ContactAvatar from './ContactAvatar.vue'
import { formatCpf } from '@/utils/formatters'
import type { Contact } from '@/types/contact'

defineProps<{ contact: Contact }>()
</script>

<template>
  <Card>
    <template #content>
      <div class="profile">
        <ContactAvatar :name="contact.name" size="xlarge" />
        <div class="profile__info">
          <h1 class="profile__name">{{ contact.name }}</h1>
          <p class="profile__cpf">
            <span class="profile__label">CPF</span>
            {{ formatCpf(contact.cpf) }}
          </p>
        </div>
        <div v-if="$slots.actions" class="profile__actions">
          <slot name="actions" />
        </div>
      </div>
    </template>
  </Card>
</template>

<style scoped>
.profile {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.25rem;
}

.profile__info {
  flex: 1;
  min-width: 12rem;
}

.profile__name {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}

.profile__cpf {
  margin: 0.25rem 0 0;
  color: var(--p-text-muted-color);
  font-variant-numeric: tabular-nums;
}

.profile__label {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  margin-right: 0.25rem;
}

.profile__actions {
  display: flex;
  gap: 0.5rem;
}
</style>
