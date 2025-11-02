"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { dummyBookings } from "@/data/dummy-data"

export default function BookingsPage() {
  const [bookings, setBookings] = useState(dummyBookings)

  const handleStatusChange = (id: string, newStatus: string) => {
    setBookings(bookings.map((b) => (b.id === id ? { ...b, status: newStatus } : b)))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Confirmed":
        return "bg-blue-50 text-blue-700 border border-blue-200"
      case "Checked In":
        return "bg-green-50 text-green-700 border border-green-200"
      case "Completed":
        return "bg-gray-50 text-gray-700 border border-gray-200"
      case "Pending":
        return "bg-yellow-50 text-yellow-700 border border-yellow-200"
      default:
        return "bg-gray-50 text-gray-700 border border-gray-200"
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground">Bookings</h1>
        <p className="text-muted-foreground mt-2">Manage all guest bookings and reservations.</p>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="text-left p-4 font-semibold text-foreground">Guest Name</th>
                <th className="text-left p-4 font-semibold text-foreground">Room</th>
                <th className="text-left p-4 font-semibold text-foreground">Check-in</th>
                <th className="text-left p-4 font-semibold text-foreground">Check-out</th>
                <th className="text-left p-4 font-semibold text-foreground">Status</th>
                <th className="text-left p-4 font-semibold text-foreground">Update Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="p-4 font-semibold text-foreground">{booking.guestName}</td>
                  <td className="p-4 text-muted-foreground">{booking.room}</td>
                  <td className="p-4 text-muted-foreground">{booking.checkIn}</td>
                  <td className="p-4 text-muted-foreground">{booking.checkOut}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(booking.status)}`}>
                      {booking.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <select
                      value={booking.status}
                      onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                      className="px-3 py-1 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option>Pending</option>
                      <option>Confirmed</option>
                      <option>Checked In</option>
                      <option>Completed</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
