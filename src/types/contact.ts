// Espelha os records de CallMe.Application/Contacts/Dtos

export type ContactType = 'Personal' | 'Corporate' | 'Other'

export const CONTACT_TYPES: ContactType[] = ['Personal', 'Corporate', 'Other']

/** Rótulos exibidos ao usuário para cada tipo. */
export const CONTACT_TYPE_LABELS: Record<ContactType, string> = {
  Personal: 'Pessoal',
  Corporate: 'Corporativo',
  Other: 'Outro',
}

// ---- Respostas ----

export interface Address {
  id: string
  zipCode: string | null
  country: string | null
  city: string | null
  neighborhood: string | null
  street: string | null
  number: number | null
}

export interface Email {
  id: string
  address: string
  isPrimary: boolean
  type: ContactType
}

export interface Phone {
  id: string
  number: string
  isPrimary: boolean
  type: ContactType
}

export interface Contact {
  id: string
  cpf: string
  name: string
  address: Address | null
  emails: Email[]
  phones: Phone[]
}

// ---- Payloads ----

export type AddressDto = Omit<Address, 'id'>
export type EmailDto = Omit<Email, 'id'>
export type PhoneDto = Omit<Phone, 'id'>

export interface ContactDataDto {
  name: string
  cpf: string
  address: AddressDto | null
}

export interface CreateContactDto extends ContactDataDto {
  emails: EmailDto[]
  phones: PhoneDto[]
}
