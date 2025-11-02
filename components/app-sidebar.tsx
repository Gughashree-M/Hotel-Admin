import { BarChart3, Users, Calendar, Ticket, ImageIcon, HomeIcon } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import Link from "next/link"

const menuItems = [
  { href: "/", label: "Dashboard", icon: BarChart3 },
  { href: "/rooms", label: "Rooms", icon: HomeIcon },
  { href: "/bookings", label: "Bookings", icon: Calendar },
  { href: "/events", label: "Events", icon: Users },
  { href: "/offers", label: "Offers", icon: Ticket },
  { href: "/media", label: "Media", icon: ImageIcon },
]

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="border-b">
        <div className="flex items-center gap-2 px-4 py-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
            RB
          </div>
          <h1 className="text-lg font-bold">Room Booking</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton asChild>
                <Link href={item.href} className="flex items-center gap-2">
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="border-t">
        <div className="flex items-center gap-2 px-4 py-3 text-sm text-muted-foreground">
          <div className="h-2 w-2 rounded-full bg-green-500" />
          System Active
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
