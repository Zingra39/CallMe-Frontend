import { ref } from 'vue'
import { errorMessages } from '@/services/http'

/**
 * Estado de envio de um formulário: controla o "carregando" e guarda
 * as mensagens de erro devolvidas pela API.
 */
export function useSubmit() {
  const submitting = ref(false)
  const serverErrors = ref<string[]>([])

  /** Executa a ação; retorna true se deu certo. */
  async function run(action: () => Promise<unknown>): Promise<boolean> {
    submitting.value = true
    serverErrors.value = []
    try {
      await action()
      return true
    } catch (e) {
      serverErrors.value = errorMessages(e, 'Não foi possível salvar.')
      return false
    } finally {
      submitting.value = false
    }
  }

  const reset = () => (serverErrors.value = [])

  return { submitting, serverErrors, run, reset }
}
