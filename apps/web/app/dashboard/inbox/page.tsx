'use client'

import { useEffect, useState } from 'react'
import { MessageSquare, User, Bot, CheckCircle, AlertCircle, Clock, Send } from 'lucide-react'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
const ORG_ID = '7e8cc284-18b7-483b-bac8-75a78b23089a'

interface Conversation {
  id: string
  assistant_id: string
  visitor_id: string
  status: string
  updated_at: string
}

interface Message {
  id: string
  role: string
  content: string
  created_at: string
}

export default function InboxPage() {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)

  async function fetchConversations() {
    try {
      const res = await fetch(`${API_URL}/api/v1/conversations?organization_id=${ORG_ID}`)
      if (res.ok) {
        const data = await res.json()
        setConversations(data)
        if (data.length > 0 && !selectedId) {
          setSelectedId(data[0].id)
        }
      }
    } catch (err) {
      console.error('Failed to fetch conversations:', err)
    } finally {
      setLoading(false)
    }
  }

  async function fetchThread(convId: string) {
    try {
      const res = await fetch(`${API_URL}/api/v1/conversations/${convId}`)
      if (res.ok) {
        const data = await res.json()
        setMessages(data.messages || [])
      }
    } catch (err) {
      console.error('Failed to fetch thread:', err)
    }
  }

  useEffect(() => {
    fetchConversations()
  }, [])

  useEffect(() => {
    if (selectedId) {
      fetchThread(selectedId)
    }
  }, [selectedId])

  return (
    <div className="space-y-6 max-w-7xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      <div>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-emerald-400" /> Live Conversations Inbox
        </h1>
        <p className="text-slate-400 text-sm mt-1">Review live chat threads, monitor AI responses, and manage customer support sessions.</p>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-6 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden min-h-0">
        {/* Thread Sidebar */}
        <div className="col-span-4 border-r border-slate-800 flex flex-col min-h-0">
          <div className="p-4 border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Active Chat Sessions ({conversations.length})
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-slate-800/60">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelectedId(conv.id)}
                className={`w-full p-4 text-left transition-colors flex items-start justify-between gap-3 ${
                  selectedId === conv.id ? 'bg-indigo-600/10 border-l-4 border-indigo-500' : 'hover:bg-slate-800/40'
                }`}
              >
                <div>
                  <div className="font-semibold text-white text-sm flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-indigo-400" /> {conv.visitor_id}
                  </div>
                  <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-500" /> {new Date(conv.updated_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {conv.status}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Message Thread Panel */}
        <div className="col-span-8 flex flex-col min-h-0 bg-slate-950/50">
          <div className="p-4 border-b border-slate-800 flex items-center justify-between">
            <div className="text-sm font-bold text-white flex items-center gap-2">
              Thread: <span className="font-mono text-indigo-400">{selectedId || 'None'}</span>
            </div>
            <span className="text-xs text-slate-400 flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> Connected to AI RAG
            </span>
          </div>

          <div className="flex-1 p-6 overflow-y-auto space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[80%] ${
                  msg.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-purple-600 text-white'
                }`}>
                  {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-indigo-600 text-white rounded-br-none'
                    : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
