'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { MessageSquare, Users, BookOpen, Bot, TrendingUp, Sparkles, Plus, ArrowUpRight, ShieldCheck } from 'lucide-react'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
const ORG_ID = '7e8cc284-18b7-483b-bac8-75a78b23089a'

export default function DashboardOverviewPage() {
  const [metrics, setMetrics] = useState({
    total_conversations: 0,
    active_conversations: 0,
    total_leads: 0,
    knowledge_documents: 0,
    total_tokens_used: 0,
    estimated_cost: '$0.0'
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchAnalytics() {
      try {
        const res = await fetch(`${API_URL}/api/v1/analytics/overview?organization_id=${ORG_ID}`)
        if (res.ok) {
          const data = await res.json()
          setMetrics(data)
        }
      } catch (err) {
        console.error('Failed to fetch analytics:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchAnalytics()
  }, [])

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-gradient-to-r from-indigo-900/40 via-purple-900/30 to-slate-900 border border-indigo-500/20 p-6 rounded-2xl">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Sparkles className="w-3.5 h-3.5" /> Workspace Overview
          </div>
          <h1 className="text-2xl font-extrabold text-white">Acme Corp Dashboard</h1>
          <p className="text-slate-400 text-sm mt-1">Manage AI Assistants, train Knowledge Base models, and review live customer chats.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/dashboard/assistants" className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all shadow-lg shadow-indigo-600/20 flex items-center gap-2">
            <Plus className="w-4 h-4" /> Create Assistant
          </Link>
          <Link href="/dashboard/knowledge" className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm border border-slate-700 transition-all flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-blue-400" /> Add Knowledge
          </Link>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Total Conversations</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white">{metrics.total_conversations}</div>
          <p className="text-xs text-slate-400 mt-2 flex items-center gap-1">
            <span className="text-emerald-400 font-medium">{metrics.active_conversations} active</span> sessions
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Captured Leads</span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white">{metrics.total_leads}</div>
          <p className="text-xs text-slate-400 mt-2">Qualified visitor contacts</p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Knowledge Base</span>
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white">{metrics.knowledge_documents}</div>
          <p className="text-xs text-slate-400 mt-2">Indexed vector sources</p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Tokens & Cost</span>
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white">{metrics.estimated_cost}</div>
          <p className="text-xs text-slate-400 mt-2">{metrics.total_tokens_used.toLocaleString()} total tokens</p>
        </div>
      </div>

      {/* Quick Setup & Embedding Guide */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Bot className="w-5 h-5 text-indigo-400" /> One-Click Chat Widget Embedding
          </h3>
          <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            Shadow DOM Encapsulated
          </span>
        </div>
        <p className="text-slate-400 text-sm">
          Copy and paste this lightweight script tag before the closing <code className="text-indigo-300 bg-slate-800 px-1.5 py-0.5 rounded">&lt;/body&gt;</code> tag on any website (Shopify, WordPress, Wix, Next.js, HTML).
        </p>
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-indigo-300 overflow-x-auto select-all">
          {`<script src="${API_URL}/static/widget.js" data-assistant-id="7addc4c4-7c99-4626-9a05-2e454755c47d" data-api-url="${API_URL}"></script>`}
        </div>
      </div>
    </div>
  )
}
