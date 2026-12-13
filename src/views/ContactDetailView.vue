<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import Button from 'primevue/button'
import ErrorState from '@/components/common/ErrorState.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import InfoCard from '@/components/common/InfoCard.vue'
import ContactProfileCard from '@/components/contacts/ContactProfileCard.vue'
import ContactMethodList from '@/components/contacts/ContactMethodList.vue'
import AddressDetails from '@/components/contacts/AddressDetails.vue'
import ContactDetailSkeleton from '@/components/contacts/ContactDetailSkeleton.vue'
import PersonalDataDialog from '@/components/contacts/dialogs/PersonalDataDialog.vue'
import ContactMethodDialog from '@/components/contacts/dialogs/ContactMethodDialog.vue'
import AddressDialog from '@/components/contacts/dialogs/AddressDialog.vue'
import { useContact } from '@/composables/useContact'
import { useNotify } from '@/composables/useNotify'
import { useConfirmDelete } from '@/composables/useConfirmDelete'
import { contactService } from '@/services/contactService'
import { emailToContactMethod, hasAddress, phoneToContactMethod } from '@/utils/contact'
import type { Email, Phone } from '@/types/contact'
import type { ContactMethodKind } from '@/types/forms'
import type { ContactMethodItem } from '@/types/contactMethod'

const props = defineProps<{ id: string }>()

const { contact, loading, error, notFound, reload, refresh } = useContact(() => props.id)
const notify = useNotify()
const router = useRouter()
const confirmDelete = useConfirmDelete()

const emails = computed(() => contact.value?.emails.map(emailToContactMethod) ?? [])
const phones = computed(() => contact.value?.phones.map(phoneToContactMethod) ?? [])
const contactHasAddress = computed(() => hasAddress(contact.value?.address ?? null))

// ---- Diálogos ----

const personalDataDialog = ref(false)
const addressDialog = ref(false)
const methodDialog = reactive({
  visible: false,
  kind: 'email' as ContactMethodKind,
  item: null as Email | Phone | null,
})

function openMethodDialog(kind: ContactMethodKind, itemId?: string) {
  const list: (Email | Phone)[] =
    kind === 'email' ? (contact.value?.emails ?? []) : (contact.value?.phones ?? [])
  methodDialog.kind = kind
  methodDialog.item = list.find((i) => i.id === itemId) ?? null
  methodDialog.visible = true
}

const suggestPrimary = computed(() =>
  methodDialog.kind === 'email' ? emails.value.length === 0 : phones.value.length === 0,
)

async function onSaved(message: string) {
  await refresh()
  notify.success(message)
}

// ---- Exclusões ----

function removeContact() {
  const { id, name } = contact.value!
  confirmDelete({
    header: 'Excluir contato',
    message: `Excluir ${name}? E-mails, telefones e endereço também serão excluídos. Não é possível desfazer.`,
    action: () => contactService.remove(id),
    success: `${name} foi excluído.`,
    onDone: () => router.replace({ name: 'contacts' }),
  })
}

function removeMethod(kind: ContactMethodKind, item: ContactMethodItem) {
  const id = contact.value!.id
  const isEmail = kind === 'email'
  const warning = item.isPrimary ? ' Ele é o principal; outro será promovido a principal, se houver.' : ''
  confirmDelete({
    header: isEmail ? 'Excluir e-mail' : 'Excluir telefone',
    message: `Excluir ${item.value}?${warning}`,
    action: () =>
      isEmail ? contactService.removeEmail(id, item.id) : contactService.removePhone(id, item.id),
    success: isEmail ? 'E-mail excluído.' : 'Telefone excluído.',
    onDone: refresh,
  })
}
</script>

<template>
  <section class="detail-view">
    <RouterLink :to="{ name: 'contacts' }" custom v-slot="{ navigate }">
      <Button
        label="Voltar para contatos"
        icon="pi pi-arrow-left"
        variant="text"
        class="detail-view__back"
        @click="navigate"
      />
    </RouterLink>

    <ContactDetailSkeleton v-if="loading" />

    <EmptyState
      v-else-if="notFound"
      icon="pi pi-user-minus"
      title="Contato não encontrado"
      description="Ele pode ter sido excluído ou o link está incorreto."
    />

    <ErrorState v-else-if="error" :message="error" @retry="reload" />

    <template v-else-if="contact">
      <ContactProfileCard :contact="contact">
        <template #actions>
          <Button label="Editar dados" icon="pi pi-pencil" variant="outlined" @click="personalDataDialog = true" />
          <Button label="Excluir" icon="pi pi-trash" severity="danger" variant="outlined" @click="removeContact" />
        </template>
      </ContactProfileCard>

      <InfoCard title="E-mails" icon="pi pi-envelope" :count="emails.length">
        <template #actions>
          <Button label="Adicionar" icon="pi pi-plus" variant="text" size="small" @click="openMethodDialog('email')" />
        </template>
        <ContactMethodList
          :items="emails"
          icon="pi pi-envelope"
          empty-text="Nenhum e-mail cadastrado"
          @edit="openMethodDialog('email', $event)"
          @remove="removeMethod('email', $event)"
        />
      </InfoCard>

      <InfoCard title="Telefones" icon="pi pi-phone" :count="phones.length">
        <template #actions>
          <Button label="Adicionar" icon="pi pi-plus" variant="text" size="small" @click="openMethodDialog('phone')" />
        </template>
        <ContactMethodList
          :items="phones"
          icon="pi pi-phone"
          empty-text="Nenhum telefone cadastrado"
          @edit="openMethodDialog('phone', $event)"
          @remove="removeMethod('phone', $event)"
        />
      </InfoCard>

      <InfoCard title="Endereço" icon="pi pi-map-marker">
        <template #actions>
          <Button
            :label="contactHasAddress ? 'Editar' : 'Adicionar'"
            :icon="contactHasAddress ? 'pi pi-pencil' : 'pi pi-plus'"
            variant="text"
            size="small"
            @click="addressDialog = true"
          />
        </template>
        <AddressDetails :address="contact.address" />
      </InfoCard>

      <PersonalDataDialog v-model:visible="personalDataDialog" :contact="contact" @saved="onSaved('Dados atualizados.')" />

      <ContactMethodDialog
        v-model:visible="methodDialog.visible"
        :kind="methodDialog.kind"
        :item="methodDialog.item"
        :contact-id="contact.id"
        :suggest-primary="suggestPrimary"
        @saved="onSaved(methodDialog.kind === 'email' ? 'E-mail salvo.' : 'Telefone salvo.')"
      />

      <AddressDialog
        v-model:visible="addressDialog"
        :contact-id="contact.id"
        :address="contact.address"
        @saved="onSaved('Endereço salvo.')"
      />
    </template>
  </section>
</template>

<style scoped>
.detail-view {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  max-width: var(--app-content-width);
}

.detail-view__back {
  align-self: flex-start;
  margin-left: -0.75rem;
}
</style>
