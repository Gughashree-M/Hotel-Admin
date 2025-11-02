"use client"

import { Card } from "@/components/ui/card"
import { Users, DoorOpen, Calendar, Gift } from "lucide-react"

const stats = [
  {
    title: "Total Rooms",
    value: "32",
    icon: DoorOpen,
    color: "bg-accent/10 text-accent",
    bgColor: "text-accent",
  },
  {
    title: "Active Bookings",
    value: "18",
    icon: Calendar,
    color: "bg-primary/10 text-primary",
    bgColor: "text-primary",
  },
  {
    title: "Upcoming Events",
    value: "8",
    icon: Gift,
    color: "bg-secondary/10 text-secondary",
    bgColor: "text-secondary",
  },
  {
    title: "Active Offers",
    value: "12",
    icon: Users,
    color: "bg-muted text-foreground",
    bgColor: "text-muted-foreground",
  },
]

export default function Dashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-2">Welcome back! Here's what's happening in your hotel.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">{stat.title}</p>
                  <p className="text-3xl font-bold text-foreground mt-2">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-xl font-bold text-foreground mb-4">Recent Bookings</h2>
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center justify-between pb-3 border-b border-border last:border-0">
                <div>
                  <p className="font-semibold text-foreground">Booking #{i}</p>
                  <p className="text-sm text-muted-foreground">Guest Check-in</p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                  Confirmed
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-bold text-foreground mb-4">Room Occupancy</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Occupied</span>
              <span className="font-bold text-foreground">18/32</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: "56%" }}></div>
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground mt-2">
              <span>56% occupancy rate</span>
              <span>14 rooms available</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
