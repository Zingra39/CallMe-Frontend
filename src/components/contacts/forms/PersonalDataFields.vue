<script setup lang="ts">
import { useId } from 'vue'
import InputText from 'primevue/inputtext'
import InputMask from 'primevue/inputmask'
import FormField from '@/components/common/FormField.vue'
import type { FormErrors, PersonalDataForm } from '@/types/forms'

defineProps<{ errors?: FormErrors }>()
const model = defineModel<PersonalDataForm>({ required: true })

const id = useId()
</script>

<template>
  <div class="form-grid">
    <FormField label="Nome" :input-id="`${id}-name`" :error="errors?.name" class="form-grid__full">
      <InputText
        :id="`${id}-name`"
        v-model="model.name"
        :invalid="!!errors?.name"
        maxlength="255"
        autocomplete="name"
        fluid
      />
    </FormField>

    <FormField label="CPF" :input-id="`${id}-cpf`" :error="errors?.cpf">
      <InputMask
        :id="`${id}-cpf`"
        v-model="model.cpf"
        mask="999.999.999-99"
        placeholder="000.000.000-00"
        unmask
        :auto-clear="false"
        :invalid="!!errors?.cpf"
        fluid
      />
    </FormField>
  </div>
</template>
