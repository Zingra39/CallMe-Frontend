<script setup lang="ts">
import { ref, watch } from 'vue'
import FormDialog from '@/components/common/FormDialog.vue'
import PersonalDataFields from '../forms/PersonalDataFields.vue'
import { useSubmit } from '@/composables/useSubmit'
import { contactService } from '@/services/contactService'
import { addressResponseToDto } from '@/utils/formMappers'
import { onlyDigits } from '@/utils/formatters'
import { hasErrors, validatePersonalData } from '@/utils/validators'
import type { Contact } from '@/types/contact'
import type { FormErrors, PersonalDataForm } from '@/types/forms'

const props = defineProps<{ contact: Contact }>()
const visible = defineModel<boolean>('visible', { required: true })
const emit = defineEmits<{ saved: [] }>()

const form = ref<PersonalDataForm>({ name: '', cpf: '' })
const errors = ref<FormErrors>({})
const { submitting, serverErrors, run, reset } = useSubmit()

watch(visible, (open) => {
  if (!open) return
  form.value = { name: props.contact.name, cpf: props.contact.cpf }
  errors.value = {}
  reset()
})

async function submit() {
  errors.value = validatePersonalData(form.value)
  if (hasErrors(errors.value)) return

  const ok = await run(() =>
    contactService.update(props.contact.id, {
      name: form.value.name.trim(),
      cpf: onlyDigits(form.value.cpf),
      // A API apaga o endereço se ele não for reenviado
      address: addressResponseToDto(props.contact.address),
    }),
  )
  if (ok) {
    visible.value = false
    emit('saved')
  }
}
</script>

<template>
  <FormDialog
    v-model:visible="visible"
    header="Editar dados"
    :submitting="submitting"
    :server-errors="serverErrors"
    @submit="submit"
  >
    <PersonalDataFields v-model="form" :errors="errors" />
  </FormDialog>
</template>
