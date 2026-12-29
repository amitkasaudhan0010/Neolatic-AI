'use client'

import { useEffect, useState } from 'react'
import { Users, Mail, Phone, Calendar, Download, Sparkles, UserCheck } from 'lucide-react'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
const ORG_ID = '7e8cc284-18b7-483b-bac8-75a78b23089a'

interface Lead {
  id: string
  email: string
  name: string
  phone: string
  created_at: string
}

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)

  async function fetchLeads() {
    try {
      const res = await fetch(`${API_URL}/api/v1/leads?organization_id=${ORG_ID}`)
      if (res.ok) {
        const data = await res.json()
        setLeads(data)
      }
    } catch (err) {
      console.error('Failed to fetch leads:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLeads()
  }, [])

  function exportCSV() {
    const headers = ['ID', 'Name', 'Email', 'Phone', 'Date Captured']
    const rows = leads.map(l => [l.id, l.name || '', l.email, l.phone || '', l.created_at])
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n')
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement('a')
    link.setAttribute('href', encodedUri)
    link.setAttribute('download', `neolattic_leads_${ORG_ID}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-amber-400" /> Captured Visitor Leads
          </h1>
          <p className="text-slate-400 text-sm mt-1">High-intent contacts captured automatically during AI chat conversations.</p>
        </div>
        <button
          onClick={exportCSV}
          disabled={leads.length === 0}
          className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-sm transition-all flex items-center gap-2 disabled:opacity-50"
        >
          <Download className="w-4 h-4 text-amber-400" /> Export CSV
        </button>
      </div>

      {/* Leads Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-950/50">
              <th className="p-4">Contact Name</th>
              <th className="p-4">Email Address</th>
              <th className="p-4">Phone Number</th>
              <th className="p-4">Date Captured</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-sm">
            {leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-slate-800/40 transition-colors">
                <td className="p-4 font-semibold text-white flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-emerald-400" /> {lead.name || 'Anonymous Visitor'}
                </td>
                <td className="p-4 text-indigo-300">
                  <a href={`mailto:${lead.email}`} className="hover:underline flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-slate-500" /> {lead.email}
                  </a>
                </td>
                <td className="p-4 text-slate-300">
                  {lead.phone ? (
                    <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-slate-500" /> {lead.phone}</span>
                  ) : (
                    <span className="text-slate-500 text-xs">—</span>
                  )}
                </td>
                <td className="p-4 text-slate-400 text-xs">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" /> {new Date(lead.created_at).toLocaleDateString()}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
