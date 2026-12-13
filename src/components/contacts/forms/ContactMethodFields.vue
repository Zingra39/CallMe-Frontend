<script setup lang="ts">
import { computed, useId } from 'vue'
import InputText from 'primevue/inputtext'
import SelectButton from 'primevue/selectbutton'
import Checkbox from 'primevue/checkbox'
import FormField from '@/components/common/FormField.vue'
import { CONTACT_TYPE_LABELS, CONTACT_TYPES } from '@/types/contact'
import type { ContactMethodForm, ContactMethodKind, FormErrors } from '@/types/forms'

const props = defineProps<{
  kind: ContactMethodKind
  errors?: FormErrors
  /** Esconde os rótulos (usado nas linhas da lista do cadastro). */
  compact?: boolean
}>()

const model = defineModel<ContactMethodForm>({ required: true })
const emit = defineEmits<{ 'update:isPrimary': [value: boolean] }>()

const id = useId()

const CONFIG = {
  email: { label: 'E-mail', type: 'email', inputmode: 'email', placeholder: 'nome@exemplo.com', autocomplete: 'email' },
  phone: { label: 'Telefone', type: 'tel', inputmode: 'tel', placeholder: '(11) 98765-4321', autocomplete: 'tel' },
} as const

const TYPE_OPTIONS = CONTACT_TYPES.map((value) => ({ label: CONTACT_TYPE_LABELS[value], value }))

const config = computed(() => CONFIG[props.kind])

function setPrimary(value: boolean) {
  model.value.isPrimary = value
  emit('update:isPrimary', value)
}
</script>

<template>
  <div class="method-fields" :class="{ 'method-fields--compact': compact }">
    <FormField
      :label="config.label"
      :input-id="`${id}-value`"
      :error="errors?.value"
      class="method-fields__value"
      :class="{ 'sr-only-label': compact }"
    >
      <InputText
        :id="`${id}-value`"
        v-model="model.value"
        :type="config.type"
        :inputmode="config.inputmode"
        :placeholder="config.placeholder"
        :autocomplete="config.autocomplete"
        :invalid="!!errors?.value"
        maxlength="150"
        fluid
      />
    </FormField>

    <FormField label="Tipo" :input-id="`${id}-type`" :class="{ 'sr-only-label': compact }">
      <SelectButton
        :id="`${id}-type`"
        v-model="model.type"
        :options="TYPE_OPTIONS"
        option-label="label"
        option-value="value"
        :allow-empty="false"
        size="small"
      />
    </FormField>

    <div class="method-fields__primary">
      <Checkbox
        :input-id="`${id}-primary`"
        :model-value="model.isPrimary"
        binary
        @update:model-value="setPrimary"
      />
      <label :for="`${id}-primary`">Principal</label>
    </div>
  </div>
</template>

<style scoped>
.method-fields {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.method-fields--compact {
  flex-direction: row;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 0.75rem;
}

.method-fields--compact .method-fields__value {
  flex: 1 1 16rem;
}

.method-fields__primary {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
}

.method-fields--compact .method-fields__primary {
  min-height: 2.5rem;
}
</style>
