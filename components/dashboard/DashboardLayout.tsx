"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, History, CreditCard, Settings, LogOut, Zap } from "lucide-react"
import { signOut } from "next-auth/react"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/historico", icon: History, label: "Histórico" },
  { href: "/creditos", icon: CreditCard, label: "Créditos" },
  { href: "/configuracoes", icon: Settings, label: "Configurações" },
]

interface DashboardLayoutProps {
  children: React.ReactNode
  credits: number
  userName: string
}

export function DashboardLayout({ children, credits, userName }: DashboardLayoutProps) {
  const pathname = usePathname()

  return (
    <div className="flex min-h-screen bg-zinc-950">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r border-zinc-900 p-4">
        <Link href="/" className="font-bold text-xl tracking-tight mb-8 block">
          Vector<span className="text-amber-400">Fy</span>
        </Link>

        <nav className="flex-1 space-y-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                pathname === item.href
                  ? "bg-amber-500/10 text-amber-400 font-medium"
                  : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="space-y-3 pt-4 border-t border-zinc-900">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-zinc-900">
            <Zap className="w-4 h-4 text-amber-400" />
            <span className="text-zinc-300 text-sm font-medium">{credits} créditos</span>
          </div>
          <div className="px-3 py-2">
            <p className="text-zinc-400 text-xs truncate">{userName}</p>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-zinc-500 hover:text-red-400 hover:bg-zinc-900 transition-colors w-full"
          >
            <LogOut className="w-4 h-4" />
            Sair
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Mobile header */}
        <header className="md:hidden flex items-center justify-between px-4 h-14 border-b border-zinc-900">
          <Link href="/" className="font-bold text-lg">
            Vector<span className="text-amber-400">Fy</span>
          </Link>
          <div className="flex items-center gap-2 text-sm text-amber-400">
            <Zap className="w-4 h-4" />
            {credits}
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">
          {children}
        </main>

        {/* Mobile bottom nav */}
        <nav className="md:hidden border-t border-zinc-900 flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex-1 flex flex-col items-center gap-1 py-3 text-xs transition-colors",
                pathname === item.href ? "text-amber-400" : "text-zinc-500"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  )
}
