import { ref, toValue, watch, type MaybeRefOrGetter } from 'vue'
import { contactService, type SearchMode } from '@/services/contactService'
import type { Contact } from '@/types/contact'

export interface SearchFilter {
  mode: SearchMode
  term: string
}

const SEARCH_DEBOUNCE_MS = 350

/**
 * Lista paginada de contatos, com busca opcional por nome ou contato.
 * A API não informa o total de registros, então só dá para saber se existe
 * uma próxima página olhando se a página atual veio cheia.
 */
export function useContactList(filter: MaybeRefOrGetter<SearchFilter>, pageSize = 10, initialPage = 1) {
  const items = ref<Contact[]>([])
  const page = ref(Math.max(1, initialPage))
  const hasNext = ref(false)
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Descarta respostas antigas quando o usuário digita rápido
  let requestId = 0

  function fetchPage(target: number): Promise<Contact[]> {
    const { mode, term } = toValue(filter)
    const search = term.trim()
    return search
      ? contactService.search(mode, search, target, pageSize)
      : contactService.list(target, pageSize)
  }

  async function load(target: number): Promise<void> {
    const current = ++requestId
    loading.value = true
    error.value = null
    try {
      const result = await fetchPage(target)
      if (current !== requestId) return

      if (result.length === 0 && target > 1) {
        // Página da URL além do fim (ex.: link antigo) e nada exibido ainda: volta para a primeira
        if (items.value.length === 0) return load(1)
        // A página anterior veio cheia, mas não havia mais registros: fica onde estava
        hasNext.value = false
        return
      }

      items.value = result
      page.value = target
      hasNext.value = result.length === pageSize
    } catch (e) {
      if (current !== requestId) return
      error.value = e instanceof Error ? e.message : 'Erro ao carregar os contatos.'
    } finally {
      if (current === requestId) loading.value = false
    }
  }

  // Ao mudar a busca, volta para a primeira página (com debounce para não chamar a cada tecla)
  watch(
    () => ({ ...toValue(filter) }),
    (_newValue, _oldValue, onCleanup) => {
      const timer = setTimeout(() => load(1), SEARCH_DEBOUNCE_MS)
      onCleanup(() => clearTimeout(timer))
    },
    { deep: true },
  )

  return {
    items,
    page,
    pageSize,
    hasNext,
    loading,
    error,
    reload: () => load(page.value),
    goToPage: (target: number) => load(Math.max(1, target)),
    nextPage: () => load(page.value + 1),
    previousPage: () => load(Math.max(1, page.value - 1)),
  }
}
