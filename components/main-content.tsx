"use client"

import { SidebarTrigger } from "@/components/ui/sidebar"
import { usePathname } from "next/navigation"

export function MainContent() {
  const pathname = usePathname()

  const getPageTitle = () => {
    switch (pathname) {
      case "/":
        return "Dashboard"
      case "/rooms":
        return "Rooms Management"
      case "/bookings":
        return "Bookings Management"
      case "/events":
        return "Events Management"
      case "/offers":
        return "Offers Management"
      case "/media":
        return "Media Management"
      default:
        return "Room Booking Admin"
    }
  }

  return (
    <main className="flex-1 bg-background">
      <div className="border-b bg-card">
        <div className="flex items-center gap-4 px-6 py-4">
          <SidebarTrigger />
          <h2 className="text-2xl font-bold text-foreground">{getPageTitle()}</h2>
        </div>
      </div>
      <div className="p-6">
        <div className="text-muted-foreground">Content for {getPageTitle()} will be displayed here.</div>
      </div>
    </main>
  )
}
