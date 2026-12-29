'use client'

import { useEffect, useState } from 'react'
import { BookOpen, Plus, FileText, CheckCircle2, Cpu, Database } from 'lucide-react'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
const ORG_ID = '7e8cc284-18b7-483b-bac8-75a78b23089a'
const DEFAULT_ASSISTANT_ID = '7addc4c4-7c99-4626-9a05-2e454755c47d'

interface KnowledgeSource {
  id: string
  assistant_id: string
  source_type: string
  title: string
  status: string
  chunk_count: number
}

export default function KnowledgePage() {
  const [sources, setSources] = useState<KnowledgeSource[]>([])
  const [loading, setLoading] = useState(true)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [sourceType, setSourceType] = useState('faq')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function fetchKnowledgeSources() {
    try {
      const res = await fetch(`${API_URL}/api/v1/knowledge/sources?assistant_id=${DEFAULT_ASSISTANT_ID}`)
      if (res.ok) {
        const data = await res.json()
        setSources(data)
      }
    } catch (err) {
      console.error('Failed to fetch knowledge sources:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchKnowledgeSources()
  }, [])

  async function handleAddSource(e: React.FormEvent) {
    e.preventDefault()
    if (!title || !content) return

    setIsSubmitting(true)
    try {
      const res = await fetch(`${API_URL}/api/v1/knowledge/sources?organization_id=${ORG_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          assistant_id: DEFAULT_ASSISTANT_ID,
          source_type: sourceType,
          title,
          content
        })
      })

      if (res.ok) {
        setTitle('')
        setContent('')
        fetchKnowledgeSources()
      }
    } catch (err) {
      console.error('Failed to ingest knowledge:', err)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-blue-400" /> Knowledge Ingestion & RAG
        </h1>
        <p className="text-slate-400 text-sm mt-1">Train your AI models with company documentation, FAQs, or policies. Text is automatically chunked and embedded in PostgreSQL pgvector.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Form Card */}
        <div className="lg:col-span-1 p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Plus className="w-5 h-5 text-blue-400" /> Add Knowledge Source
          </h2>
          <form onSubmit={handleAddSource} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Source Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Return Policy 2026"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Source Type</label>
              <select
                value={sourceType}
                onChange={(e) => setSourceType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500"
              >
                <option value="faq">FAQ / Q&A</option>
                <option value="policy">Policy Document</option>
                <option value="product">Product Catalog</option>
                <option value="text">Raw Text</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Text Content to Index</label>
              <textarea
                required
                rows={6}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Paste the documentation text or FAQ content here..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Database className="w-4 h-4" />
              {isSubmitting ? 'Embedding in pgvector...' : 'Ingest into Knowledge Base'}
            </button>
          </form>
        </div>

        {/* Sources List */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-emerald-400" /> Active Vector Indices ({sources.length})
          </h2>

          <div className="space-y-3">
            {sources.map((src) => (
              <div key={src.id} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-sm">{src.title}</h3>
                    <p className="text-xs text-slate-400 uppercase font-mono">{src.source_type} • {src.chunk_count} Vector Chunks</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {src.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
