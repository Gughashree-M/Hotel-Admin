import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const bookings = [
  { id: 1, guest: "John Smith", room: "101", checkIn: "2025-10-31", checkOut: "2025-11-02", status: "confirmed" },
  { id: 2, guest: "Sarah Johnson", room: "205", checkIn: "2025-11-01", checkOut: "2025-11-05", status: "confirmed" },
  { id: 3, guest: "Michael Brown", room: "312", checkIn: "2025-11-02", checkOut: "2025-11-04", status: "pending" },
  { id: 4, guest: "Emma Davis", room: "118", checkIn: "2025-11-03", checkOut: "2025-11-06", status: "confirmed" },
]

export function RecentBookings() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "cancelled":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Bookings</CardTitle>
        <CardDescription>Latest reservations this week</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div key={booking.id} className="flex items-center justify-between border-b pb-4 last:border-b-0">
              <div className="flex-1">
                <p className="font-medium text-foreground">{booking.guest}</p>
                <p className="text-sm text-muted-foreground">
                  Room {booking.room} • {booking.checkIn} to {booking.checkOut}
                </p>
              </div>
              <Badge className={getStatusColor(booking.status)}>{booking.status}</Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
