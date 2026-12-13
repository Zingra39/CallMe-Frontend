<script setup lang="ts">
import Card from 'primevue/card'
import Skeleton from 'primevue/skeleton'
</script>

<template>
  <div class="detail-skeleton" aria-busy="true" aria-label="Carregando contato">
    <Card>
      <template #content>
        <div class="detail-skeleton__profile">
          <Skeleton shape="circle" size="4rem" />
          <div class="detail-skeleton__lines">
            <Skeleton width="14rem" height="1.5rem" />
            <Skeleton width="9rem" />
          </div>
        </div>
      </template>
    </Card>
    <Card v-for="n in 3" :key="n">
      <template #content>
        <div class="detail-skeleton__lines">
          <Skeleton width="8rem" height="1.25rem" />
          <Skeleton v-for="i in 2" :key="i" height="2rem" />
        </div>
      </template>
    </Card>
  </div>
</template>

<style scoped>
.detail-skeleton {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  max-width: var(--app-content-width);
}

.detail-skeleton__profile {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.detail-skeleton__lines {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
}
</style>
