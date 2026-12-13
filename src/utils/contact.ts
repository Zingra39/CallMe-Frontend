import type { Address, Email, Phone } from '@/types/contact'
import type { ContactMethodItem } from '@/types/contactMethod'
import { formatPhone } from './formatters'

/** Retorna o item marcado como principal; se nenhum estiver, o primeiro da lista. */
export function findPrimary<T extends { isPrimary: boolean }>(items: T[]): T | undefined {
  return items.find((item) => item.isPrimary) ?? items[0]
}

/** Um endereço pode vir com todos os campos nulos: nesse caso, tratamos como inexistente. */
export function hasAddress(address: Address | null): address is Address {
  if (!address) return false
  const { id: _id, ...fields } = address
  return Object.values(fields).some((value) => value !== null && value !== '')
}

export const emailToContactMethod = ({ id, address, isPrimary, type }: Email): ContactMethodItem => ({
  id,
  value: address,
  href: `mailto:${address}`,
  isPrimary,
  type,
})

export const phoneToContactMethod = ({ id, number, isPrimary, type }: Phone): ContactMethodItem => ({
  id,
  value: formatPhone(number),
  href: `tel:${number.replace(/\D/g, '')}`,
  isPrimary,
  type,
})
