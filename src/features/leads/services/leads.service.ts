import type { Lead } from '../types/lead.types'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export async function getLeads(): Promise<Lead[]> {
  const response = await fetch(`${API_BASE_URL}/leads`, {
    headers: {
      'ngrok-skip-browser-warning': 'true',
    },
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch leads: ${response.status}`)
  }

  return response.json()
}