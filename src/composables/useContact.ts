import { ref, toValue, watch, type MaybeRefOrGetter } from 'vue'
import { contactService } from '@/services/contactService'
import { HttpError } from '@/services/http'
import type { Contact } from '@/types/contact'

/** Carrega um contato pelo id e recarrega sempre que o id mudar. */
export function useContact(id: MaybeRefOrGetter<string>) {
  const contact = ref<Contact | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const notFound = ref(false)

  /** `silent`: atualiza os dados sem exibir o estado de carregamento (ex.: após salvar). */
  async function load({ silent = false } = {}): Promise<void> {
    if (!silent) loading.value = true
    error.value = null
    notFound.value = false
    try {
      contact.value = await contactService.getById(toValue(id))
    } catch (e) {
      contact.value = null
      notFound.value = e instanceof HttpError && e.status === 404
      error.value = e instanceof Error ? e.message : 'Erro ao carregar o contato.'
    } finally {
      loading.value = false
    }
  }

  watch(() => toValue(id), () => load(), { immediate: true })

  return {
    contact,
    loading,
    error,
    notFound,
    reload: () => load(),
    refresh: () => load({ silent: true }),
  }
}
