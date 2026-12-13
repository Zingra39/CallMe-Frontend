<script setup lang="ts">
import { RouterView } from 'vue-router'
import Toast from 'primevue/toast'
import ConfirmDialog from 'primevue/confirmdialog'
import AppHeader from '@/components/layout/AppHeader.vue'
</script>

<template>
  <AppHeader />
  <main class="app-main">
    <!-- A lista fica em cache para manter a busca e a página ao voltar dos detalhes -->
    <RouterView v-slot="{ Component }">
      <KeepAlive include="ContactListView">
        <component :is="Component" />
      </KeepAlive>
    </RouterView>
  </main>
  <Toast position="bottom-right" />
  <ConfirmDialog />
</template>

<style scoped>
.app-main {
  max-width: var(--app-max-width);
  margin: 0 auto;
  padding: 2rem 1.5rem 3rem;
}
</style>
