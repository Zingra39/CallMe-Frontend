<script setup lang="ts">
import { useId } from 'vue'
import Dialog from 'primevue/dialog'
import Button from 'primevue/button'
import ServerErrors from './ServerErrors.vue'

withDefaults(
  defineProps<{
    header: string
    submitting?: boolean
    serverErrors?: string[]
    submitLabel?: string
  }>(),
  { serverErrors: () => [], submitLabel: 'Salvar' },
)

const visible = defineModel<boolean>('visible', { required: true })
const emit = defineEmits<{ submit: [] }>()

const formId = useId()
</script>

<template>
  <Dialog
    v-model:visible="visible"
    :header="header"
    modal
    :draggable="false"
    :closable="!submitting"
    :style="{ width: '36rem' }"
    :breakpoints="{ '640px': '95vw' }"
  >
    <form :id="formId" class="form-dialog" novalidate @submit.prevent="emit('submit')">
      <ServerErrors :messages="serverErrors" />
      <slot />
    </form>

    <template #footer>
      <Button label="Cancelar" variant="text" severity="secondary" :disabled="submitting" @click="visible = false" />
      <Button type="submit" :form="formId" :label="submitLabel" icon="pi pi-check" :loading="submitting" />
    </template>
  </Dialog>
</template>

<style scoped>
.form-dialog {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
</style>
