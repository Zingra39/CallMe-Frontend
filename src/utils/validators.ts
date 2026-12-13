// Mesmas regras de CallMe.Application (validators do FluentValidation),
// para o usuário ver o erro antes de enviar. A API continua sendo a fonte da verdade.
import type { AddressForm, ContactMethodForm, ContactMethodKind, FormErrors, PersonalDataForm } from '@/types/forms'
import { onlyDigits } from './formatters'

// Mesmo formato de ContactFormat (backend): sem acento, ç, vírgula ou ? (casos 17 e 23 do TestCases.xlsx)
const EMAIL_REGEX = /^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/
const PHONE_CHARS_REGEX = /^[0-9\s()+.-]*$/

export function isValidCpf(value: string): boolean {
  const d = onlyDigits(value)
  if (d.length !== 11 || /^(\d)\1+$/.test(d)) return false

  const checkDigit = (base: string, weight: number) => {
    const sum = [...base].reduce((acc, n, i) => acc + Number(n) * (weight - i), 0)
    const rest = sum % 11
    return rest < 2 ? 0 : 11 - rest
  }

  return checkDigit(d.slice(0, 9), 10) === Number(d[9]) && checkDigit(d.slice(0, 10), 11) === Number(d[10])
}

/** Remove chaves sem erro, para `Object.keys(errors).length` indicar se é válido. */
function compact(errors: FormErrors): FormErrors {
  return Object.fromEntries(Object.entries(errors).filter(([, msg]) => !!msg))
}

export const hasErrors = (errors: FormErrors) => Object.keys(errors).length > 0

export function validatePersonalData({ name, cpf }: PersonalDataForm): FormErrors {
  return compact({
    name: !name.trim() ? 'Informe o nome.' : name.length > 255 ? 'Máximo de 255 caracteres.' : undefined,
    cpf: !onlyDigits(cpf) ? 'Informe o CPF.' : !isValidCpf(cpf) ? 'CPF inválido.' : undefined,
  })
}

export function validateContactMethod(kind: ContactMethodKind, { value }: ContactMethodForm): FormErrors {
  if (kind === 'email') {
    const v = value.trim().toLowerCase()
    return compact({
      value: !v ? 'Informe o e-mail.' : v.length > 150 || !EMAIL_REGEX.test(v) ? 'E-mail inválido.' : undefined,
    })
  }

  const digits = onlyDigits(value).length
  return compact({
    value: !PHONE_CHARS_REGEX.test(value)
      ? 'Telefone inválido: use apenas números (máscara com espaço, parênteses, hífen ou + é aceita).'
      : digits < 10 || digits > 13
        ? 'Telefone deve ter entre 10 e 13 dígitos (DDD incluso).'
        : undefined,
  })
}

export function validateAddress(address: AddressForm): FormErrors {
  const zipCode = onlyDigits(address.zipCode)
  const tooLong = (value: string, max: number) => (value.length > max ? `Máximo de ${max} caracteres.` : undefined)

  return compact({
    zipCode: zipCode && zipCode.length !== 8 ? 'CEP deve ter 8 dígitos.' : undefined,
    country: tooLong(address.country, 100),
    city: tooLong(address.city, 100),
    neighborhood: tooLong(address.neighborhood, 150),
    street: tooLong(address.street, 255),
  })
}

/**
 * Valida uma lista de meios de contato; as chaves ficam como `0.value`, `1.value`...
 * Linhas em branco são ignoradas (não são enviadas à API).
 */
export function validateContactMethodList(kind: ContactMethodKind, items: ContactMethodForm[]): FormErrors {
  return Object.fromEntries(
    items.flatMap((item, i) =>
      item.value.trim()
        ? Object.entries(validateContactMethod(kind, item)).map(([field, msg]) => [`${i}.${field}`, msg])
        : [],
    ),
  )
}
