"use client"

import { User, Settings } from "lucide-react"

export function Navbar() {
  return (
    <nav className="bg-card border-b border-border h-16 flex items-center justify-end px-6 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-muted rounded-lg transition-colors">
          <Settings className="w-5 h-5 text-foreground" />
        </button>
        <div className="flex items-center gap-2 pl-4 border-l border-border">
          <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
            <User className="w-5 h-5" />
          </div>
          <div className="hidden md:block text-sm">
            <p className="font-semibold">Admin User</p>
            <p className="text-xs text-muted-foreground">Administrator</p>
          </div>
        </div>
      </div>
    </nav>
  )
}
