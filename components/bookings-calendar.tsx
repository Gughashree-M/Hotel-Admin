"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function BookingsCalendar() {
  // Simple calendar grid for demonstration
  const rooms = ["101", "102", "103", "201", "202", "203"]
  const days = Array.from({ length: 7 }, (_, i) => i + 1)

  const bookings: { [key: string]: string } = {
    "101-0": "John Smith",
    "101-1": "John Smith",
    "205-2": "Sarah Johnson",
    "205-3": "Sarah Johnson",
    "312-3": "Michael Brown",
    "118-4": "Emma Davis",
    "118-5": "Emma Davis",
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Booking Calendar</CardTitle>
        <CardDescription>November 2025 room occupancy overview</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="border p-2 text-left font-medium">Room</th>
                {Array.from({ length: 7 }, (_, i) => (
                  <th key={i} className="border p-2 text-center font-medium text-sm">
                    Nov {31 + i}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rooms.map((room) => (
                <tr key={room}>
                  <td className="border p-2 font-medium">{room}</td>
                  {days.map((day) => {
                    const bookingKey = `${room}-${day - 1}`
                    const guest = bookings[bookingKey]
                    return (
                      <td key={`${room}-${day}`} className="border p-2 text-center text-xs">
                        {guest ? (
                          <Badge className="w-full text-center justify-center truncate bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                            {guest.split(" ")[0]}
                          </Badge>
                        ) : (
                          <div className="text-muted-foreground">Available</div>
                        )}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
