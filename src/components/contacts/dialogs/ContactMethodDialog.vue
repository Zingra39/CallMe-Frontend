<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import FormDialog from '@/components/common/FormDialog.vue'
import ContactMethodFields from '../forms/ContactMethodFields.vue'
import { useSubmit } from '@/composables/useSubmit'
import { contactService } from '@/services/contactService'
import { emailToForm, emptyContactMethod, phoneToForm, toEmailDto, toPhoneDto } from '@/utils/formMappers'
import { hasErrors, validateContactMethod } from '@/utils/validators'
import type { Email, Phone } from '@/types/contact'
import type { ContactMethodForm, ContactMethodKind, FormErrors } from '@/types/forms'

/** Adiciona (item nulo) ou edita um e-mail ou telefone do contato. */
const props = defineProps<{
  kind: ContactMethodKind
  contactId: string
  item: Email | Phone | null
  /** Se for o primeiro do tipo, já sugere marcar como principal. */
  suggestPrimary?: boolean
}>()

const visible = defineModel<boolean>('visible', { required: true })
const emit = defineEmits<{ saved: [] }>()

const form = ref<ContactMethodForm>(emptyContactMethod())
const errors = ref<FormErrors>({})
const { submitting, serverErrors, run, reset } = useSubmit()

const isEmail = computed(() => props.kind === 'email')
const header = computed(() => {
  const label = isEmail.value ? 'e-mail' : 'telefone'
  return props.item ? `Editar ${label}` : `Adicionar ${label}`
})

watch(visible, (open) => {
  if (!open) return
  form.value = props.item
    ? isEmail.value
      ? emailToForm(props.item as Email)
      : phoneToForm(props.item as Phone)
    : emptyContactMethod(props.suggestPrimary)
  errors.value = {}
  reset()
})

function save(): Promise<unknown> {
  const { contactId, item } = props
  if (isEmail.value) {
    const dto = toEmailDto(form.value)
    return item ? contactService.updateEmail(contactId, item.id, dto) : contactService.addEmail(contactId, dto)
  }
  const dto = toPhoneDto(form.value)
  return item ? contactService.updatePhone(contactId, item.id, dto) : contactService.addPhone(contactId, dto)
}

async function submit() {
  errors.value = validateContactMethod(props.kind, form.value)
  if (hasErrors(errors.value)) return

  if (await run(save)) {
    visible.value = false
    emit('saved')
  }
}
</script>

<template>
  <FormDialog
    v-model:visible="visible"
    :header="header"
    :submit-label="item ? 'Salvar' : 'Adicionar'"
    :submitting="submitting"
    :server-errors="serverErrors"
    @submit="submit"
  >
    <ContactMethodFields v-model="form" :kind="kind" :errors="errors" />
  </FormDialog>
</template>
