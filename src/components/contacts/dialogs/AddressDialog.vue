<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import FormDialog from '@/components/common/FormDialog.vue'
import AddressFields from '../forms/AddressFields.vue'
import { useSubmit } from '@/composables/useSubmit'
import { contactService } from '@/services/contactService'
import { addressToForm, emptyAddress, toAddressDto } from '@/utils/formMappers'
import { hasAddress } from '@/utils/contact'
import { hasErrors, validateAddress } from '@/utils/validators'
import type { Address } from '@/types/contact'
import type { AddressForm, FormErrors } from '@/types/forms'

const props = defineProps<{
  contactId: string
  address: Address | null
}>()

const visible = defineModel<boolean>('visible', { required: true })
const emit = defineEmits<{ saved: [] }>()

const form = ref<AddressForm>(emptyAddress())
const errors = ref<FormErrors>({})
const { submitting, serverErrors, run, reset } = useSubmit()

const isEditing = computed(() => hasAddress(props.address))

watch(visible, (open) => {
  if (!open) return
  form.value = isEditing.value ? addressToForm(props.address) : emptyAddress()
  errors.value = {}
  reset()
})

async function submit() {
  errors.value = validateAddress(form.value)
  if (hasErrors(errors.value)) return

  if (await run(() => contactService.setAddress(props.contactId, toAddressDto(form.value)))) {
    visible.value = false
    emit('saved')
  }
}
</script>

<template>
  <FormDialog
    v-model:visible="visible"
    :header="isEditing ? 'Editar endereço' : 'Adicionar endereço'"
    :submit-label="isEditing ? 'Salvar' : 'Adicionar'"
    :submitting="submitting"
    :server-errors="serverErrors"
    @submit="submit"
  >
    <AddressFields v-model="form" :errors="errors" />
  </FormDialog>
</template>
