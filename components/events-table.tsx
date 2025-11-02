"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2, Eye } from "lucide-react"

const eventsData = [
  {
    id: 1,
    name: "Corporate Team Building",
    type: "Team Building",
    date: "2025-11-15",
    capacity: 50,
    attendees: 38,
    status: "confirmed",
    rooms: "Grand Ballroom, Meeting Room A",
  },
  {
    id: 2,
    name: "Wedding Reception",
    type: "Wedding",
    date: "2025-11-20",
    capacity: 150,
    attendees: 127,
    status: "confirmed",
    rooms: "Banquet Hall",
  },
  {
    id: 3,
    name: "Tech Conference 2025",
    type: "Conference",
    date: "2025-12-01",
    capacity: 200,
    attendees: 85,
    status: "pending",
    rooms: "Conference Center, Multiple Rooms",
  },
  {
    id: 4,
    name: "Holiday Gala",
    type: "Gala",
    date: "2025-12-10",
    capacity: 100,
    attendees: 92,
    status: "confirmed",
    rooms: "Grand Ballroom",
  },
  {
    id: 5,
    name: "Networking Breakfast",
    type: "Networking",
    date: "2025-11-05",
    capacity: 80,
    attendees: 65,
    status: "completed",
    rooms: "Main Hall",
  },
]

interface EventsTableProps {
  onEditEvent: (event: any) => void
}

export function EventsTable({ onEditEvent }: EventsTableProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "completed":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "cancelled":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Events</CardTitle>
        <CardDescription>Manage corporate events, conferences, and special occasions</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b text-sm font-medium text-muted-foreground">
                <th className="text-left py-3 px-4">Event Name</th>
                <th className="text-left py-3 px-4">Type</th>
                <th className="text-left py-3 px-4">Date</th>
                <th className="text-left py-3 px-4">Capacity</th>
                <th className="text-left py-3 px-4">Attendees</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {eventsData.map((event) => (
                <tr key={event.id} className="border-b text-sm hover:bg-muted/50 transition-colors">
                  <td className="py-3 px-4 font-medium">{event.name}</td>
                  <td className="py-3 px-4">{event.type}</td>
                  <td className="py-3 px-4">{event.date}</td>
                  <td className="py-3 px-4">{event.capacity}</td>
                  <td className="py-3 px-4">
                    <span className="font-medium">{event.attendees}</span>
                    <span className="text-muted-foreground ml-1">/ {event.capacity}</span>
                  </td>
                  <td className="py-3 px-4">
                    <Badge className={getStatusColor(event.status)}>{event.status}</Badge>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => onEditEvent(event)} className="h-8 w-8 p-0">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
