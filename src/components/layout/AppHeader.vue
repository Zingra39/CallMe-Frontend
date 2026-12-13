<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <header class="app-header">
    <div class="app-header__inner">
      <RouterLink :to="{ name: 'contacts' }" class="app-header__brand">
        <span class="app-header__logo"><i class="pi pi-phone" aria-hidden="true" /></span>
        <span class="app-header__title">CallMe</span>
      </RouterLink>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  background: var(--p-content-background);
  border-bottom: 1px solid var(--p-content-border-color);
}

.app-header__inner {
  max-width: var(--app-max-width);
  margin: 0 auto;
  padding: 0.875rem 1.5rem;
}

.app-header__brand {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  color: var(--p-text-color);
  text-decoration: none;
}

.app-header__logo {
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border-radius: var(--p-border-radius-md);
  background: var(--p-primary-color);
  color: var(--p-primary-contrast-color);
}

.app-header__title {
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}
</style>
