import { useEffect, useState } from 'react'
import { getLeads } from '@/features/leads/services/leads.service'
import type { Lead } from '@/features/leads/types/lead.types'

function LeadsDashboard() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchLeads() {
      try {
        const data = await getLeads()
        setLeads(data)
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Something went wrong',
        )
      } finally {
        setLoading(false)
      }
    }

    fetchLeads()
  }, [])

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Meta Leads Dashboard
          </h1>
          <p className="mt-2 text-gray-600">
            View leads received from your Meta Instant Form.
          </p>
        </div>

        <div className="mb-6 rounded-lg border bg-white p-5">
          <p className="text-sm text-gray-500">Total Leads</p>
          <p className="mt-1 text-3xl font-semibold">{leads.length}</p>
        </div>

        {loading ? (
          <p className="text-gray-600">Loading leads...</p>
        ) : error ? (
          <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </p>
        ) : leads.length === 0 ? (
          <p className="rounded-lg border bg-white p-6 text-gray-600">
            No leads found.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-lg border bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-gray-100 text-gray-600">
                <tr>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Phone</th>
                  <th className="px-6 py-4">Source</th>
                  <th className="px-6 py-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {leads.map((lead) => (
                  <tr key={lead.id}>
                    <td className="px-6 py-4 font-medium">{lead.name}</td>
                    <td className="px-6 py-4">{lead.email}</td>
                    <td className="px-6 py-4">{lead.phone}</td>
                    <td className="px-6 py-4">
                      {lead.source === 'linkedin' ? 'LinkedIn' : 'Meta'}
                    </td>
                    <td className="px-6 py-4">{lead.createdAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  )
}

export default LeadsDashboard