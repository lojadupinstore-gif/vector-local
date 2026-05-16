"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function LandingNav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl tracking-tight">
          Vector<span className="text-amber-400">Fy</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm text-zinc-400">
          <Link href="#como-funciona" className="hover:text-zinc-100 transition-colors">Como funciona</Link>
          <Link href="#casos-de-uso" className="hover:text-zinc-100 transition-colors">Casos de uso</Link>
          <Link href="#precos" className="hover:text-zinc-100 transition-colors">Preços</Link>
          <Link href="#faq" className="hover:text-zinc-100 transition-colors">FAQ</Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/login">Entrar</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/login">Começar grátis</Link>
          </Button>
        </div>

        <button className="md:hidden text-zinc-400" onClick={() => setOpen(!open)}>
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-zinc-900 bg-zinc-950 px-4 py-4 space-y-3">
          <Link href="#como-funciona" className="block text-zinc-400 hover:text-zinc-100" onClick={() => setOpen(false)}>Como funciona</Link>
          <Link href="#precos" className="block text-zinc-400 hover:text-zinc-100" onClick={() => setOpen(false)}>Preços</Link>
          <Link href="/login" className="block">
            <Button className="w-full">Começar grátis</Button>
          </Link>
        </div>
      )}
    </header>
  )
}
