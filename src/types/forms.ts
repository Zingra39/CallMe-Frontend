// Modelos de formulário: o que o usuário edita na tela, antes de virar payload da API.
import type { ContactType } from './contact'

export interface PersonalDataForm {
  name: string
  cpf: string
}

/** Usado tanto para e-mail quanto para telefone: só muda o significado de `value`. */
export interface ContactMethodForm {
  value: string
  isPrimary: boolean
  type: ContactType
}

export interface AddressForm {
  zipCode: string
  country: string
  city: string
  neighborhood: string
  street: string
  number: number | null
}

export interface NewContactForm {
  personalData: PersonalDataForm
  emails: ContactMethodForm[]
  phones: ContactMethodForm[]
  includeAddress: boolean
  address: AddressForm
}

export type ContactMethodKind = 'email' | 'phone'

/** Erros de validação por campo (chave = nome do campo). */
export type FormErrors = Partial<Record<string, string>>
