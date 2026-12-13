<script setup lang="ts">
import Message from 'primevue/message'

defineProps<{ messages: string[] }>()
</script>

<template>
  <Message v-if="messages.length" severity="error" icon="pi pi-exclamation-circle" class="server-errors">
    <p v-if="messages.length === 1" class="server-errors__single">{{ messages[0] }}</p>
    <ul v-else class="server-errors__list">
      <li v-for="message in messages" :key="message">{{ message }}</li>
    </ul>
  </Message>
</template>

<style scoped>
.server-errors__single {
  margin: 0;
}

.server-errors__list {
  margin: 0;
  padding-left: 1.125rem;
}
</style>
