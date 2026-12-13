// Conversões entre o que a API devolve, o que o formulário edita e o que a API recebe.
import type {
  Address,
  AddressDto,
  CreateContactDto,
  Email,
  EmailDto,
  Phone,
  PhoneDto,
} from '@/types/contact'
import type { AddressForm, ContactMethodForm, NewContactForm } from '@/types/forms'
import { onlyDigits } from './formatters'

const nullIfBlank = (value: string) => value.trim() || null

// ---- Formulários vazios ----

export const emptyContactMethod = (isPrimary = false): ContactMethodForm => ({
  value: '',
  isPrimary,
  type: 'Personal',
})

export const emptyAddress = (): AddressForm => ({
  zipCode: '',
  country: 'Brasil',
  city: '',
  neighborhood: '',
  street: '',
  number: null,
})

export const emptyNewContact = (): NewContactForm => ({
  personalData: { name: '', cpf: '' },
  emails: [emptyContactMethod(true)],
  phones: [emptyContactMethod(true)],
  includeAddress: false,
  address: emptyAddress(),
})

// ---- API -> formulário ----

export const emailToForm = ({ address, isPrimary, type }: Email): ContactMethodForm => ({ value: address, isPrimary, type })

export const phoneToForm = ({ number, isPrimary, type }: Phone): ContactMethodForm => ({ value: number, isPrimary, type })

export const addressToForm = (address: Address | null): AddressForm =>
  address
    ? {
        zipCode: address.zipCode ?? '',
        country: address.country ?? '',
        city: address.city ?? '',
        neighborhood: address.neighborhood ?? '',
        street: address.street ?? '',
        number: address.number,
      }
    : emptyAddress()

// ---- Formulário / resposta -> payload ----

export const toEmailDto = ({ value, isPrimary, type }: ContactMethodForm): EmailDto => ({
  address: value.trim(),
  isPrimary,
  type,
})

export const toPhoneDto = ({ value, isPrimary, type }: ContactMethodForm): PhoneDto => ({
  number: onlyDigits(value),
  isPrimary,
  type,
})

export const toAddressDto = (form: AddressForm): AddressDto => ({
  zipCode: nullIfBlank(onlyDigits(form.zipCode)),
  country: nullIfBlank(form.country),
  city: nullIfBlank(form.city),
  neighborhood: nullIfBlank(form.neighborhood),
  street: nullIfBlank(form.street),
  number: form.number,
})

/** Remove o id do endereço devolvido pela API, para reenviá-lo sem alterações. */
export const addressResponseToDto = (address: Address | null): AddressDto | null => {
  if (!address) return null
  const { id: _id, ...dto } = address
  return dto
}

export const toCreateContactDto = (form: NewContactForm): CreateContactDto => ({
  name: form.personalData.name.trim(),
  cpf: onlyDigits(form.personalData.cpf),
  address: form.includeAddress ? toAddressDto(form.address) : null,
  // Linhas deixadas em branco são ignoradas: e-mail e telefone são opcionais no cadastro
  emails: form.emails.filter((e) => e.value.trim()).map(toEmailDto),
  phones: form.phones.filter((p) => p.value.trim()).map(toPhoneDto),
})
