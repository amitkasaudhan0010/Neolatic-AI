'use client'

import { useEffect, useState } from 'react'
import { Bot, Plus, Copy, Check, Sparkles, Sliders, MessageSquare } from 'lucide-react'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
const ORG_ID = '7e8cc284-18b7-483b-bac8-75a78b23089a'

interface Assistant {
  id: str
  name: str
  description: str
  model_name: str
  system_prompt: str
  welcome_message: str
  personality_preset: str
  temperature: number
  is_active: boolean
}

export default function AssistantsPage() {
  const [assistants, setAssistants] = useState<Assistant[]>([])
  const [loading, setLoading] = useState(true)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  // Form State
  const [showModal, setShowModal] = useState(false)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [systemPrompt, setSystemPrompt] = useState('You are a helpful customer support AI assistant.')
  const [welcomeMessage, setWelcomeMessage] = useState('Hello! How can I help you today?')

  async function fetchAssistants() {
    try {
      const res = await fetch(`${API_URL}/api/v1/assistants?organization_id=${ORG_ID}`)
      if (res.ok) {
        const data = await res.json()
        setAssistants(data)
      }
    } catch (err) {
      console.error('Failed to fetch assistants:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAssistants()
  }, [])

  async function handleCreateAssistant(e: React.FormEvent) {
    e.preventDefault()
    try {
      const res = await fetch(`${API_URL}/api/v1/assistants?organization_id=${ORG_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          description,
          model_name: 'gpt-4o',
          system_prompt: systemPrompt,
          welcome_message: welcomeMessage
        })
      })

      if (res.ok) {
        setShowModal(false)
        setName('')
        setDescription('')
        fetchAssistants()
      }
    } catch (err) {
      console.error('Failed to create assistant:', err)
    }
  }

  function copyEmbedCode(id: string) {
    const code = `<script src="${API_URL}/static/widget.js" data-assistant-id="${id}" data-api-url="${API_URL}"></script>`
    navigator.clipboard.writeText(code)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Bot className="w-6 h-6 text-purple-400" /> AI Assistant Builder
          </h1>
          <p className="text-slate-400 text-sm mt-1">Configure system prompts, personalities, model parameters, and generate embed scripts.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-sm transition-all shadow-lg shadow-purple-600/20 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Build New Assistant
        </button>
      </div>

      {/* Assistants List */}
      <div className="grid md:grid-cols-2 gap-6">
        {assistants.map((bot) => (
          <div key={bot.id} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 hover:border-purple-500/30 transition-all">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white font-bold text-lg flex items-center justify-center shadow-md">
                  {bot.name.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{bot.name}</h3>
                  <p className="text-xs text-slate-400">{bot.description || 'Customer Support Bot'}</p>
                </div>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                GPT-4o
              </span>
            </div>

            <div className="space-y-2 text-xs text-slate-300">
              <p><strong className="text-slate-400">System Prompt:</strong> {bot.system_prompt}</p>
              <p><strong className="text-slate-400">Welcome Message:</strong> "{bot.welcome_message}"</p>
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-3">
              <span className="text-xs font-mono text-slate-500 truncate max-w-[180px]">ID: {bot.id}</span>
              <button
                onClick={() => copyEmbedCode(bot.id)}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-purple-300 border border-slate-700 transition-all flex items-center gap-1.5"
              >
                {copiedId === bot.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedId === bot.id ? 'Copied Embed Code' : 'Copy Widget Script'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl max-w-lg w-full space-y-4">
            <h2 className="text-xl font-bold text-white">Build AI Assistant</h2>
            <form onSubmit={handleCreateAssistant} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Assistant Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Sales Expert Bot"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Description</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. Friendly assistant for website visitors"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">System Instructions Prompt</label>
                <textarea
                  rows={3}
                  value={systemPrompt}
                  onChange={(e) => setSystemPrompt(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Greeting Welcome Message</label>
                <input
                  type="text"
                  value={welcomeMessage}
                  onChange={(e) => setWelcomeMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-purple-500"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:text-white text-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold shadow-lg shadow-purple-600/20"
                >
                  Save Assistant
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
