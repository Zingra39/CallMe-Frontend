import { http } from './http'
import type {
  AddressDto,
  Contact,
  ContactDataDto,
  CreateContactDto,
  EmailDto,
  PhoneDto,
} from '@/types/contact'

const RESOURCE = '/contacts'

export type SearchMode = 'name' | 'contact'

export const contactService = {
  list(page: number, length: number): Promise<Contact[]> {
    return http.get<Contact[]>(RESOURCE, { page, length })
  },

  search(mode: SearchMode, term: string, page: number, length: number): Promise<Contact[]> {
    return mode === 'name'
      ? http.get<Contact[]>(`${RESOURCE}/GetByName`, { name: term, page, length })
      : http.get<Contact[]>(`${RESOURCE}/GetByContact`, { value: term, page, length })
  },

  getById(id: string): Promise<Contact> {
    return http.get<Contact>(`${RESOURCE}/${id}`)
  },

  async create(dto: CreateContactDto): Promise<string> {
    const { id } = await http.post<{ id: string }>(RESOURCE, dto)
    return id
  },

  /** Atenção: a API remove o endereço se `address` vier nulo. */
  update(id: string, dto: ContactDataDto): Promise<void> {
    return http.put(`${RESOURCE}/${id}`, dto)
  },

  remove(id: string): Promise<void> {
    return http.delete(`${RESOURCE}/${id}`)
  },

  setAddress(id: string, dto: AddressDto): Promise<void> {
    return http.put(`${RESOURCE}/${id}/address`, dto)
  },

  addEmail(id: string, dto: EmailDto): Promise<{ id: string }> {
    return http.post(`${RESOURCE}/${id}/emails`, dto)
  },

  updateEmail(id: string, emailId: string, dto: EmailDto): Promise<void> {
    return http.put(`${RESOURCE}/${id}/emails/${emailId}`, dto)
  },

  /** Se o e-mail era o principal, a API promove outro e-mail a principal. */
  removeEmail(id: string, emailId: string): Promise<void> {
    return http.delete(`${RESOURCE}/${id}/emails/${emailId}`)
  },

  addPhone(id: string, dto: PhoneDto): Promise<{ id: string }> {
    return http.post(`${RESOURCE}/${id}/phones`, dto)
  },

  updatePhone(id: string, phoneId: string, dto: PhoneDto): Promise<void> {
    return http.put(`${RESOURCE}/${id}/phones/${phoneId}`, dto)
  },

  /** Se o telefone era o principal, a API promove outro telefone a principal. */
  removePhone(id: string, phoneId: string): Promise<void> {
    return http.delete(`${RESOURCE}/${id}/phones/${phoneId}`)
  },
}
