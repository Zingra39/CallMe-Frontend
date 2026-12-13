<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import Button from 'primevue/button'
import ToggleSwitch from 'primevue/toggleswitch'
import InfoCard from '@/components/common/InfoCard.vue'
import ServerErrors from '@/components/common/ServerErrors.vue'
import PersonalDataFields from './PersonalDataFields.vue'
import ContactMethodListFields from './ContactMethodListFields.vue'
import AddressFields from './AddressFields.vue'
import { emptyNewContact, toCreateContactDto } from '@/utils/formMappers'
import {
  hasErrors,
  validateAddress,
  validateContactMethodList,
  validatePersonalData,
} from '@/utils/validators'
import type { CreateContactDto } from '@/types/contact'
import type { FormErrors } from '@/types/forms'

withDefaults(
  defineProps<{
    submitting?: boolean
    serverErrors?: string[]
  }>(),
  { serverErrors: () => [] },
)

const emit = defineEmits<{ submit: [dto: CreateContactDto]; cancel: [] }>()

const form = ref(emptyNewContact())
const errors = ref({
  personalData: {} as FormErrors,
  emails: {} as FormErrors,
  phones: {} as FormErrors,
  address: {} as FormErrors,
})

const addressSwitchId = useId()
const hasAnyErrors = computed(() => Object.values(errors.value).some(hasErrors))

function submit() {
  const f = form.value
  errors.value = {
    personalData: validatePersonalData(f.personalData),
    emails: validateContactMethodList('email', f.emails),
    phones: validateContactMethodList('phone', f.phones),
    address: f.includeAddress ? validateAddress(f.address) : {},
  }
  if (hasAnyErrors.value) return

  emit('submit', toCreateContactDto(f))
}
</script>

<template>
  <form class="new-contact" novalidate @submit.prevent="submit">
    <ServerErrors :messages="serverErrors" />

    <InfoCard title="Dados pessoais" icon="pi pi-user">
      <PersonalDataFields v-model="form.personalData" :errors="errors.personalData" />
    </InfoCard>

    <InfoCard title="E-mails" icon="pi pi-envelope">
      <ContactMethodListFields v-model="form.emails" kind="email" :errors="errors.emails" />
    </InfoCard>

    <InfoCard title="Telefones" icon="pi pi-phone">
      <ContactMethodListFields v-model="form.phones" kind="phone" :errors="errors.phones" />
    </InfoCard>

    <InfoCard title="Endereço" icon="pi pi-map-marker">
      <template #actions>
        <label :for="addressSwitchId" class="new-contact__switch">
          Incluir endereço
          <ToggleSwitch v-model="form.includeAddress" :input-id="addressSwitchId" />
        </label>
      </template>
      <AddressFields v-if="form.includeAddress" v-model="form.address" :errors="errors.address" />
      <p v-else class="new-contact__hint">O endereço é opcional e pode ser adicionado depois.</p>
    </InfoCard>

    <div class="new-contact__footer">
      <small v-if="hasAnyErrors" class="new-contact__error">Corrija os campos destacados.</small>
      <Button label="Cancelar" variant="text" severity="secondary" :disabled="submitting" @click="emit('cancel')" />
      <Button type="submit" label="Cadastrar contato" icon="pi pi-check" :loading="submitting" />
    </div>
  </form>
</template>

<style scoped>
.new-contact {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.new-contact__switch {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  font-weight: 400;
  cursor: pointer;
}

.new-contact__hint {
  margin: 0;
  color: var(--p-text-muted-color);
  font-size: 0.875rem;
}

.new-contact__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 0.75rem;
}

.new-contact__error {
  margin-right: auto;
  color: var(--p-red-500);
}
</style>
