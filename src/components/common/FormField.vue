<script setup lang="ts">
defineProps<{
  label: string
  /** id do input, para o <label for>. */
  inputId: string
  error?: string
  hint?: string
  optional?: boolean
}>()
</script>

<template>
  <div class="form-field">
    <label :for="inputId" class="form-field__label">
      {{ label }}
      <span v-if="optional" class="form-field__optional">(opcional)</span>
    </label>
    <slot />
    <small v-if="error" :id="`${inputId}-error`" class="form-field__error">{{ error }}</small>
    <small v-else-if="hint" class="form-field__hint">{{ hint }}</small>
  </div>
</template>

<style scoped>
.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  min-width: 0;
}

.form-field__label {
  font-size: 0.875rem;
  font-weight: 500;
}

.form-field__optional {
  font-weight: 400;
  color: var(--p-text-muted-color);
}

.form-field__error {
  color: var(--p-red-500);
}

.form-field__hint {
  color: var(--p-text-muted-color);
}
</style>
