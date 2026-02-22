'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

const navItems = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/simulator', label: 'Attack Simulator', icon: '⚔' },
  { href: '/challenge', label: 'Challenge Mode', icon: '🧩' },
  { href: '/dashboard', label: 'Dashboard', icon: '📊' },
  { href: '/learn', label: 'Learn', icon: '📚' },
  { href: '/checklist', label: 'Checklist', icon: '📋' },
  { href: '/report', label: 'Report', icon: '📑' },
]

export function MainLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()

  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-border bg-card">
        <div className="p-6 border-b border-border">
          <h1 className="text-xl font-bold neon-text">⚡ SOLANA</h1>
          <p className="text-xs text-muted-foreground mt-1">Attack Simulator</p>
        </div>
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg smooth-transition ${
                  isActive
                    ? 'bg-primary/20 text-primary border border-primary/50 glow-green'
                    : 'text-foreground/70 hover:bg-card hover:text-foreground'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </Link>
            )
          })}
        </nav>
        <div className="p-4 border-t border-border text-xs text-muted-foreground">
          <p>Learn Solana security</p>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <aside className="fixed inset-0 z-40 lg:hidden bg-black/80">
          <div className="w-64 h-full bg-card border-r border-border flex flex-col">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <div>
                <h1 className="text-xl font-bold neon-text">⚡ SOLANA</h1>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-1 hover:bg-muted rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-4 space-y-2">
              {navItems.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg smooth-transition ${
                      isActive
                        ? 'bg-primary/20 text-primary border border-primary/50 glow-green'
                        : 'text-foreground/70 hover:bg-card hover:text-foreground'
                    }`}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span className="font-medium">{item.label}</span>
                  </Link>
                )
              })}
            </nav>
          </div>
        </aside>
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Top Nav */}
        <div className="lg:hidden flex items-center justify-between p-4 border-b border-border bg-card">
          <h2 className="font-bold neon-text">SOLANA ATTACK</h2>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="border-border"
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
