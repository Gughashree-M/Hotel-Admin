"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Book as Door, Calendar, Gift, Megaphone, ImageIcon, LogOut } from "lucide-react"

const menuItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/rooms", label: "Rooms", icon: Door },
  { href: "/admin/bookings", label: "Bookings", icon: Calendar },
  { href: "/admin/events", label: "Events", icon: Gift },
  { href: "/admin/offers", label: "Offers", icon: Megaphone },
  { href: "/admin/media", label: "Media", icon: ImageIcon },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border h-screen sticky top-0 flex flex-col">
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-2xl font-bold text-sidebar-primary">Hotel Admin</h1>
        <p className="text-sm text-sidebar-foreground/60">Management System</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <button className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  )
}
