import { useConfirm } from 'primevue/useconfirm'
import { errorMessages } from '@/services/http'
import { useNotify } from './useNotify'

interface ConfirmDeleteOptions {
  /** Título do diálogo, ex.: "Excluir e-mail". */
  header: string
  /** Pergunta exibida no corpo do diálogo. */
  message: string
  /** Chamada à API; só roda se o usuário confirmar. */
  action: () => Promise<unknown>
  /** Mensagem do toast de sucesso. */
  success: string
  /** Executado depois que a exclusão deu certo (ex.: recarregar ou navegar). */
  onDone?: () => unknown
}

/**
 * Pede confirmação antes de excluir algo e trata o resultado:
 * toast de sucesso, ou toast de erro com a mensagem da API.
 */
export function useConfirmDelete() {
  const confirm = useConfirm()
  const notify = useNotify()

  return function confirmDelete({ header, message, action, success, onDone }: ConfirmDeleteOptions): void {
    confirm.require({
      header,
      message,
      icon: 'pi pi-exclamation-triangle',
      rejectProps: { label: 'Cancelar', severity: 'secondary', variant: 'outlined' },
      acceptProps: { label: 'Excluir', severity: 'danger', icon: 'pi pi-trash' },
      defaultFocus: 'reject',
      accept: async () => {
        try {
          await action()
        } catch (e) {
          notify.error(errorMessages(e, 'Não foi possível excluir.').join(' '))
          return
        }
        await onDone?.()
        notify.success(success)
      },
    })
  }
}
