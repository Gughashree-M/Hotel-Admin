import { SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { StatsCard } from "@/components/stats-card"
import { DashboardCharts } from "@/components/dashboard-charts"
import { RecentBookings } from "@/components/recent-bookings"
import { Building2, Calendar, TrendingUp, Users } from "lucide-react"

export default function Home() {
  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <main className="flex-1 bg-background">
        <div className="border-b bg-card">
          <div className="flex items-center gap-4 px-6 py-4">
            <SidebarTrigger />
            <h2 className="text-2xl font-bold text-foreground">Dashboard</h2>
          </div>
        </div>
        <div className="p-6 space-y-6">
          <DashboardHeader />

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatsCard
              title="Total Rooms"
              value="24"
              description="Active rooms"
              icon={<Building2 className="h-4 w-4" />}
            />
            <StatsCard
              title="Bookings Today"
              value="8"
              description="New reservations"
              icon={<Calendar className="h-4 w-4" />}
            />
            <StatsCard
              title="Occupancy Rate"
              value="78%"
              description="Current average"
              icon={<TrendingUp className="h-4 w-4" />}
            />
            <StatsCard title="Active Guests" value="42" description="Checked in" icon={<Users className="h-4 w-4" />} />
          </div>

          <DashboardCharts />
          <RecentBookings />
        </div>
      </main>
    </div>
  )
}
