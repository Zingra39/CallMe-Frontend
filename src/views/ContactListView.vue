<script setup lang="ts">
import { computed, onActivated, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import Button from 'primevue/button'
import Card from 'primevue/card'
import PageHeader from '@/components/common/PageHeader.vue'
import ErrorState from '@/components/common/ErrorState.vue'
import SimplePaginator from '@/components/common/SimplePaginator.vue'
import ContactTable from '@/components/contacts/ContactTable.vue'
import ContactSearchBar from '@/components/contacts/ContactSearchBar.vue'
import { useContactList, type SearchFilter } from '@/composables/useContactList'
import type { Contact } from '@/types/contact'
import {
  isEmptyListQuery,
  parseListQuery,
  sameListQuery,
  toListQuery,
  type ListQueryState,
} from '@/utils/listQuery'

defineOptions({ name: 'ContactListView' })

const router = useRouter()
const route = useRoute()

// Busca, modo e página ficam na URL (?q=&mode=&page=): o link pode ser compartilhado
// e o estado sobrevive a um recarregamento da página
const initial = parseListQuery(route.query)
const filter = ref<SearchFilter>({ mode: initial.mode, term: initial.term })
const { items, page, hasNext, loading, error, reload, goToPage, nextPage, previousPage } =
  useContactList(filter, 10, initial.page)

const currentState = (): ListQueryState => ({ mode: filter.value.mode, term: filter.value.term, page: page.value })
const isListRoute = () => route.name === 'contacts'

function syncUrl(state: ListQueryState) {
  if (!isListRoute() || sameListQuery(state, parseListQuery(route.query))) return
  router.replace({ query: toListQuery(state) })
}

// Estado -> URL. `replace` para não criar uma entrada no histórico a cada tecla
watch(currentState, syncUrl, { immediate: true })

// URL -> estado: quando a rota muda com a lista já montada (links internos, voltar dos detalhes)
watch(
  () => route.query,
  (query) => {
    if (!isListRoute()) return
    // Sem parâmetros (ex.: "Voltar para contatos" ou o logo): mantém a busca atual e a devolve à URL
    if (isEmptyListQuery(query)) return syncUrl(currentState())

    const target = parseListQuery(query)
    if (sameListQuery(target, currentState())) return
    if (target.mode !== filter.value.mode || target.term !== filter.value.term) {
      filter.value = { mode: target.mode, term: target.term } // volta para a página 1 após o debounce
    } else {
      goToPage(target.page)
    }
  },
)

const emptyDescription = computed(() =>
  filter.value.term.trim()
    ? 'Nenhum resultado para a busca. Tente outro termo.'
    : 'Cadastre o primeiro contato no botão "Novo contato".',
)

function openDetails(contact: Contact) {
  router.push({ name: 'contact-details', params: { id: contact.id } })
}

// A view fica em KeepAlive: recarrega ao voltar, para refletir cadastros e edições
onActivated(reload)
</script>

<template>
  <section>
    <PageHeader title="Contatos" subtitle="Clique em um contato para ver os detalhes.">
      <template #actions>
        <RouterLink :to="{ name: 'contact-new' }" custom v-slot="{ navigate }">
          <Button label="Novo contato" icon="pi pi-plus" @click="navigate" />
        </RouterLink>
      </template>
    </PageHeader>

    <ErrorState v-if="error" :message="error" class="list-view__error" @retry="reload" />

    <Card>
      <template #header>
        <ContactSearchBar v-model="filter" class="list-view__search" />
      </template>
      <template #content>
        <ContactTable
          :contacts="items"
          :loading="loading"
          :empty-description="emptyDescription"
          @select="openDetails"
        />
      </template>
      <template #footer>
        <SimplePaginator
          :page="page"
          :has-next="hasNext"
          :disabled="loading"
          @previous="previousPage"
          @next="nextPage"
        />
      </template>
    </Card>
  </section>
</template>

<style scoped>
.list-view__error {
  margin-bottom: 1rem;
}

.list-view__search {
  padding: 1.25rem 1.25rem 0;
}
</style>
