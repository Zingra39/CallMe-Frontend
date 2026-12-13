import type { ContactType } from './contact'

/** Meio de contato (e-mail ou telefone) já preparado para exibição. */
export interface ContactMethodItem {
  id: string
  value: string
  href: string
  isPrimary: boolean
  type: ContactType
}
