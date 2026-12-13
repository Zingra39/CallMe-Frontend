<script setup lang="ts">
import { computed } from 'vue'
import Avatar from 'primevue/avatar'
import { getInitials } from '@/utils/formatters'

const props = withDefaults(
  defineProps<{
    name: string
    size?: 'normal' | 'large' | 'xlarge'
  }>(),
  { size: 'normal' },
)

const initials = computed(() => getInitials(props.name))
</script>

<template>
  <Avatar :label="initials" :size="size" shape="circle" class="contact-avatar" :aria-label="name" />
</template>

<style scoped>
.contact-avatar {
  flex-shrink: 0;
  font-weight: 600;
  background: var(--p-primary-100);
  color: var(--p-primary-700);
}
</style>
