<script setup lang="ts">
import { useRouter } from 'vue-router'
import PageHeader from '@/components/common/PageHeader.vue'
import NewContactForm from '@/components/contacts/forms/NewContactForm.vue'
import { useSubmit } from '@/composables/useSubmit'
import { useNotify } from '@/composables/useNotify'
import { contactService } from '@/services/contactService'
import type { CreateContactDto } from '@/types/contact'

const router = useRouter()
const notify = useNotify()
const { submitting, serverErrors, run } = useSubmit()

async function create(dto: CreateContactDto) {
  let id = ''
  const ok = await run(async () => (id = await contactService.create(dto)))
  if (!ok) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  notify.success(`${dto.name} foi cadastrado.`)
  router.replace({ name: 'contact-details', params: { id } })
}
</script>

<template>
  <section class="create-view">
    <PageHeader title="Novo contato" subtitle="E-mails, telefones e endereço são opcionais." />
    <NewContactForm
      :submitting="submitting"
      :server-errors="serverErrors"
      @submit="create"
      @cancel="router.push({ name: 'contacts' })"
    />
  </section>
</template>

<style scoped>
.create-view {
  max-width: var(--app-content-width);
}
</style>
