const BASE_URL = import.meta.env.VITE_API_URL ?? '/api'

export class HttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    /** Mensagens detalhadas devolvidas pela API (validação ou conflito). */
    public readonly messages: string[] = [message],
  ) {
    super(message)
    this.name = 'HttpError'
  }
}

type QueryParams = Record<string, string | number | undefined>
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE'

interface RequestOptions {
  params?: QueryParams
  body?: unknown
}

function buildUrl(path: string, params?: QueryParams): string {
  const query = new URLSearchParams()
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value !== undefined) query.append(key, String(value))
  })
  const qs = query.toString()
  return `${BASE_URL}${path}${qs ? `?${qs}` : ''}`
}

/**
 * Converte o ProblemDetails da API em HttpError.
 * - 400 (validação): { title, errors: { campo: [mensagens] } }
 * - 409 (conflito):  { title, errors: [mensagens] }
 * - 404:             { title, detail }
 */
async function toHttpError(response: Response): Promise<HttpError> {
  try {
    const problem = await response.json()
    const errors: unknown = problem.errors
    const messages: string[] = Array.isArray(errors)
      ? errors.map(String)
      : Object.values((errors ?? {}) as Record<string, string[] | string>).flat().map(String)
    const message = problem.detail ?? problem.title ?? response.statusText
    return new HttpError(response.status, message, messages.length ? messages : [message])
  } catch {
    return new HttpError(response.status, response.statusText || 'Erro inesperado ao comunicar com o servidor.')
  }
}

async function request<T>(method: HttpMethod, path: string, { params, body }: RequestOptions = {}): Promise<T> {
  let response: Response
  try {
    response = await fetch(buildUrl(path, params), {
      method,
      headers: {
        Accept: 'application/json',
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new HttpError(0, 'Não foi possível conectar à API. Verifique se o backend está em execução.')
  }

  if (!response.ok) throw await toHttpError(response)
  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}

export const http = {
  get: <T>(path: string, params?: QueryParams) => request<T>('GET', path, { params }),
  post: <T>(path: string, body: unknown) => request<T>('POST', path, { body }),
  put: <T = void>(path: string, body: unknown) => request<T>('PUT', path, { body }),
  delete: <T = void>(path: string) => request<T>('DELETE', path),
}

/** Extrai as mensagens de qualquer erro, para exibir em formulários. */
export function errorMessages(error: unknown, fallback = 'Erro inesperado.'): string[] {
  if (error instanceof HttpError) return error.messages
  if (error instanceof Error) return [error.message]
  return [fallback]
}
