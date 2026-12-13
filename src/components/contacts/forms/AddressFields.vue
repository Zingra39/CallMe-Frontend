<script setup lang="ts">
import { useId } from 'vue'
import InputText from 'primevue/inputtext'
import InputMask from 'primevue/inputmask'
import InputNumber from 'primevue/inputnumber'
import FormField from '@/components/common/FormField.vue'
import type { AddressForm, FormErrors } from '@/types/forms'

defineProps<{ errors?: FormErrors }>()
const model = defineModel<AddressForm>({ required: true })

const id = useId()
</script>

<template>
  <div class="form-grid">
    <FormField label="CEP" :input-id="`${id}-zip-code`" :error="errors?.zipCode" optional>
      <InputMask
        :id="`${id}-zip-code`"
        v-model="model.zipCode"
        mask="99999-999"
        placeholder="00000-000"
        unmask
        :auto-clear="false"
        :invalid="!!errors?.zipCode"
        fluid
      />
    </FormField>

    <FormField label="País" :input-id="`${id}-country`" :error="errors?.country" optional>
      <InputText :id="`${id}-country`" v-model="model.country" maxlength="100" autocomplete="country-name" fluid />
    </FormField>

    <FormField label="Rua" :input-id="`${id}-street`" :error="errors?.street" optional class="form-grid__full">
      <InputText :id="`${id}-street`" v-model="model.street" maxlength="255" autocomplete="address-line1" fluid />
    </FormField>

    <FormField label="Número" :input-id="`${id}-number`" optional>
      <InputNumber
        v-model="model.number"
        :input-id="`${id}-number`"
        :use-grouping="false"
        :min="0"
        fluid
      />
    </FormField>

    <FormField label="Bairro" :input-id="`${id}-neighborhood`" :error="errors?.neighborhood" optional>
      <InputText :id="`${id}-neighborhood`" v-model="model.neighborhood" maxlength="150" fluid />
    </FormField>

    <FormField label="Cidade" :input-id="`${id}-city`" :error="errors?.city" optional>
      <InputText :id="`${id}-city`" v-model="model.city" maxlength="100" autocomplete="address-level2" fluid />
    </FormField>
  </div>
</template>
