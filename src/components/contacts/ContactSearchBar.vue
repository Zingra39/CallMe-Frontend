<script setup lang="ts">
import { computed } from 'vue'
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'
import InputText from 'primevue/inputtext'
import SelectButton from 'primevue/selectbutton'
import Button from 'primevue/button'
import type { SearchFilter } from '@/composables/useContactList'
import type { SearchMode } from '@/services/contactService'

const filter = defineModel<SearchFilter>({ required: true })

const modes: { label: string; value: SearchMode }[] = [
  { label: 'Nome', value: 'name' },
  { label: 'Contato', value: 'contact' },
]

const placeholder = computed(() =>
  filter.value.mode === 'name' ? 'Buscar por nome...' : 'Buscar por e-mail ou telefone...',
)
</script>

<template>
  <div class="search-bar" role="search">
    <SelectButton
      v-model="filter.mode"
      :options="modes"
      option-label="label"
      option-value="value"
      :allow-empty="false"
      aria-label="Buscar por"
    />
    <IconField class="search-bar__field">
      <InputIcon class="pi pi-search" />
      <InputText
        v-model="filter.term"
        :placeholder="placeholder"
        :aria-label="placeholder"
        maxlength="150"
        fluid
      />
    </IconField>
    <Button
      v-if="filter.term"
      icon="pi pi-times"
      variant="text"
      severity="secondary"
      rounded
      aria-label="Limpar busca"
      @click="filter.term = ''"
    />
  </div>
</template>

<style scoped>
.search-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.search-bar__field {
  flex: 1 1 18rem;
}
</style>
