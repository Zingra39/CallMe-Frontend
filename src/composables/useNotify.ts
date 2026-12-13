import { useToast } from 'primevue/usetoast'

/** Atalho para as notificações exibidas após salvar ou excluir. */
export function useNotify() {
  const toast = useToast()

  return {
    success: (detail: string) => toast.add({ severity: 'success', summary: 'Pronto', detail, life: 3000 }),
    error: (detail: string) => toast.add({ severity: 'error', summary: 'Erro', detail, life: 5000 }),
  }
}
