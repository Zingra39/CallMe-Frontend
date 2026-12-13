<script setup lang="ts">
import Tag from 'primevue/tag'
import { CONTACT_TYPE_LABELS, type ContactType } from '@/types/contact'

defineProps<{ type: ContactType }>()

const severities: Record<ContactType, string> = {
  Personal: 'info',
  Corporate: 'warn',
  Other: 'secondary',
}
</script>

<template>
  <Tag :value="CONTACT_TYPE_LABELS[type] ?? type" :severity="severities[type] ?? 'secondary'" />
</template>
