export const onlyDigits = (value: string) => value.replace(/\D/g, '')

export function formatPhone(value: string): string {
  const d = onlyDigits(value)
  if (d.length === 11) return d.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')
  if (d.length === 10) return d.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3')
  // Com código do país (55)
  if (d.length === 13 && d.startsWith('55')) return d.replace(/55(\d{2})(\d{5})(\d{4})/, '+55 ($1) $2-$3')
  if (d.length === 12 && d.startsWith('55')) return d.replace(/55(\d{2})(\d{4})(\d{4})/, '+55 ($1) $2-$3')
  return value
}

export function formatCpf(value: string): string {
  const d = onlyDigits(value)
  return d.length === 11 ? d.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4') : value
}

export function formatZipCode(value: string): string {
  const d = onlyDigits(value)
  return d.length === 8 ? d.replace(/(\d{5})(\d{3})/, '$1-$2') : value
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  const first = parts[0]!.charAt(0)
  const last = parts.length > 1 ? parts[parts.length - 1]!.charAt(0) : ''
  return (first + last).toUpperCase()
}
