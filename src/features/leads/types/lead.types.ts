export type Lead = {
  id: string
  name: string
  email: string
  phone: string
  source: 'meta' | 'linkedin'
  createdAt: string
}