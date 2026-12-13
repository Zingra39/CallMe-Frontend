<script setup lang="ts">
import { toRaw } from 'vue'
import Button from 'primevue/button'
import ContactMethodFields from './ContactMethodFields.vue'
import { emptyContactMethod } from '@/utils/formMappers'
import type { ContactMethodForm, ContactMethodKind, FormErrors } from '@/types/forms'

const props = defineProps<{
  kind: ContactMethodKind
  /** Erros indexados como `0.value`, `1.value`... */
  errors?: FormErrors
}>()

const items = defineModel<ContactMethodForm[]>({ required: true })

const addLabel = props.kind === 'email' ? 'Adicionar e-mail' : 'Adicionar telefone'

// Chave estável por linha. Com o índice como `key`, remover uma linha do meio fazia o Vue
// reaproveitar o componente da linha seguinte (estado interno e foco iam para a linha errada).
// O objeto de cada linha nunca é trocado (os campos são alterados nele mesmo), então a
// identidade do objeto serve de base para a chave, sem precisar de um campo extra no formulário.
const rowKeys = new WeakMap<ContactMethodForm, number>()
let nextRowKey = 0

function rowKey(item: ContactMethodForm): number {
  const raw = toRaw(item)
  let key = rowKeys.get(raw)
  if (key === undefined) {
    key = nextRowKey++
    rowKeys.set(raw, key)
  }
  return key
}

function add() {
  items.value.push(emptyContactMethod(items.value.length === 0))
}

function remove(index: number) {
  items.value.splice(index, 1)
}

// A API aceita só um principal por lista
function onPrimaryChange(index: number, isPrimary: boolean) {
  if (!isPrimary) return
  items.value.forEach((item, i) => (item.isPrimary = i === index))
}

const rowErrors = (index: number): FormErrors => ({ value: props.errors?.[`${index}.value`] })
</script>

<template>
  <div class="method-list-fields">
    <div v-for="(item, index) in items" :key="rowKey(item)" class="method-list-fields__row">
      <ContactMethodFields
        v-model="items[index]!"
        :kind="kind"
        :errors="rowErrors(index)"
        compact
        class="method-list-fields__fields"
        @update:is-primary="onPrimaryChange(index, $event)"
      />
      <Button
        icon="pi pi-trash"
        severity="secondary"
        variant="text"
        rounded
        :aria-label="`Remover ${kind === 'email' ? 'e-mail' : 'telefone'} ${index + 1}`"
        @click="remove(index)"
      />
    </div>

    <Button :label="addLabel" icon="pi pi-plus" variant="text" size="small" class="method-list-fields__add" @click="add" />
  </div>
</template>

<style scoped>
.method-list-fields {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.method-list-fields__row {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px dashed var(--p-content-border-color);
}

.method-list-fields__fields {
  flex: 1;
}

.method-list-fields__add {
  align-self: flex-start;
}
</style>
