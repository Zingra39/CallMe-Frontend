import type { LocationQuery, LocationQueryRaw } from 'vue-router'
import type { SearchMode } from '@/services/contactService'

/** Estado da lista de contatos que fica na URL: `?q=&mode=&page=`. */
export interface ListQueryState {
  mode: SearchMode
  term: string
  page: number
}

const DEFAULTS: ListQueryState = { mode: 'name', term: '', page: 1 }

function first(value: LocationQuery[string]): string | undefined {
  const v = Array.isArray(value) ? value[0] : value
  return v ?? undefined
}

/** Lê a query string; valores ausentes ou inválidos viram o padrão. */
export function parseListQuery(query: LocationQuery): ListQueryState {
  const mode = first(query.mode)
  const page = Number.parseInt(first(query.page) ?? '', 10)
  return {
    mode: mode === 'contact' ? 'contact' : DEFAULTS.mode,
    term: (first(query.q) ?? '').slice(0, 150),
    page: Number.isFinite(page) && page > 1 ? page : DEFAULTS.page,
  }
}

/** Monta a query string omitindo os valores padrão, para a URL ficar limpa. */
export function toListQuery({ mode, term, page }: ListQueryState): LocationQueryRaw {
  const query: LocationQueryRaw = {}
  if (term.trim()) query.q = term
  if (mode !== DEFAULTS.mode) query.mode = mode
  if (page > 1) query.page = String(page)
  return query
}

/** True se a URL não traz nenhum parâmetro da lista. */
export function isEmptyListQuery(query: LocationQuery): boolean {
  return !('q' in query || 'mode' in query || 'page' in query)
}

export function sameListQuery(a: ListQueryState, b: ListQueryState): boolean {
  return a.mode === b.mode && a.term === b.term && a.page === b.page
}
