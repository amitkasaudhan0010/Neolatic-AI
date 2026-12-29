import Link from 'next/link'
import { Bot, BookOpen, MessageSquare, Users, BarChart3, Settings, Sparkles, Building, LogOut } from 'lucide-react'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 bg-slate-900/50 flex flex-col justify-between p-4 sticky top-0 h-screen">
        <div>
          {/* Logo & Org */}
          <div className="flex items-center gap-3 px-3 py-4 mb-6 border-b border-slate-800">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center font-bold text-white text-lg shadow-lg shadow-indigo-500/20">
              N
            </div>
            <div>
              <h2 className="font-bold text-sm text-white tracking-wide">NEOLATTIC AI</h2>
              <p className="text-xs text-slate-400 flex items-center gap-1">
                <Building className="w-3 h-3 text-indigo-400" /> Acme Corp
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 transition-all">
              <BarChart3 className="w-4 h-4 text-indigo-400" /> Overview & Analytics
            </Link>
            <Link href="/dashboard/assistants" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 transition-all">
              <Bot className="w-4 h-4 text-purple-400" /> AI Assistants
            </Link>
            <Link href="/dashboard/knowledge" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 transition-all">
              <BookOpen className="w-4 h-4 text-blue-400" /> Knowledge Base
            </Link>
            <Link href="/dashboard/inbox" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 transition-all">
              <MessageSquare className="w-4 h-4 text-emerald-400" /> Conversations Inbox
            </Link>
            <Link href="/dashboard/leads" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 transition-all">
              <Users className="w-4 h-4 text-amber-400" /> Captured Leads
            </Link>
          </nav>
        </div>

        {/* Footer User Info */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-semibold text-xs text-indigo-300">
              AA
            </div>
            <div className="text-xs">
              <p className="font-semibold text-white">Acme Admin</p>
              <p className="text-slate-400">admin@acme.com</p>
            </div>
          </div>
          <Link href="/auth/login" className="text-slate-400 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-slate-800">
            <LogOut className="w-4 h-4" />
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
