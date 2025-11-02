"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2, Eye } from "lucide-react"

const bookingsData = [
  {
    id: 1,
    guestName: "John Smith",
    room: "101",
    checkIn: "2025-10-31",
    checkOut: "2025-11-02",
    nights: 2,
    totalPrice: 240,
    status: "confirmed",
  },
  {
    id: 2,
    guestName: "Sarah Johnson",
    room: "205",
    checkIn: "2025-11-01",
    checkOut: "2025-11-05",
    nights: 4,
    totalPrice: 480,
    status: "confirmed",
  },
  {
    id: 3,
    guestName: "Michael Brown",
    room: "312",
    checkIn: "2025-11-02",
    checkOut: "2025-11-04",
    nights: 2,
    totalPrice: 400,
    status: "pending",
  },
  {
    id: 4,
    guestName: "Emma Davis",
    room: "118",
    checkIn: "2025-11-03",
    checkOut: "2025-11-06",
    nights: 3,
    totalPrice: 240,
    status: "confirmed",
  },
  {
    id: 5,
    guestName: "Robert Wilson",
    room: "203",
    checkIn: "2025-10-28",
    checkOut: "2025-10-30",
    nights: 2,
    totalPrice: 240,
    status: "completed",
  },
]

interface BookingsTableProps {
  onEditBooking: (booking: any) => void
}

export function BookingsTable({ onEditBooking }: BookingsTableProps) {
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
        <CardTitle>All Bookings</CardTitle>
        <CardDescription>Manage reservations and guest check-ins</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b text-sm font-medium text-muted-foreground">
                <th className="text-left py-3 px-4">Guest Name</th>
                <th className="text-left py-3 px-4">Room</th>
                <th className="text-left py-3 px-4">Check-In</th>
                <th className="text-left py-3 px-4">Check-Out</th>
                <th className="text-left py-3 px-4">Nights</th>
                <th className="text-left py-3 px-4">Total Price</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookingsData.map((booking) => (
                <tr key={booking.id} className="border-b text-sm hover:bg-muted/50 transition-colors">
                  <td className="py-3 px-4 font-medium">{booking.guestName}</td>
                  <td className="py-3 px-4">{booking.room}</td>
                  <td className="py-3 px-4">{booking.checkIn}</td>
                  <td className="py-3 px-4">{booking.checkOut}</td>
                  <td className="py-3 px-4">{booking.nights}</td>
                  <td className="py-3 px-4 font-medium">${booking.totalPrice}</td>
                  <td className="py-3 px-4">
                    <Badge className={getStatusColor(booking.status)}>{booking.status}</Badge>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => onEditBooking(booking)} className="h-8 w-8 p-0">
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
