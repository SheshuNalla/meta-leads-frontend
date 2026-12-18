import type { Lead } from '../types/lead.types'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export async function getLeads(): Promise<Lead[]> {
  const response = await fetch(`${API_BASE_URL}/api/leads`)

  if (!response.ok) {
    throw new Error('Failed to fetch leads')
  }

  return response.json()
}