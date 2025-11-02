"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2 } from "lucide-react"

const roomsData = [
  { id: 1, number: "101", type: "Single", capacity: 1, price: 80, status: "available" },
  { id: 2, number: "102", type: "Double", capacity: 2, price: 120, status: "occupied" },
  { id: 3, number: "103", type: "Suite", capacity: 4, price: 200, status: "available" },
  { id: 4, number: "201", type: "Double", capacity: 2, price: 120, status: "maintenance" },
  { id: 5, number: "202", type: "Single", capacity: 1, price: 80, status: "available" },
  { id: 6, number: "203", type: "Suite", capacity: 4, price: 200, status: "occupied" },
]

interface RoomsTableProps {
  onEditRoom: (room: any) => void
}

export function RoomsTable({ onEditRoom }: RoomsTableProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "occupied":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "maintenance":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Rooms Inventory</CardTitle>
        <CardDescription>View and manage all rooms in the system</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b text-sm font-medium text-muted-foreground">
                <th className="text-left py-3 px-4">Room Number</th>
                <th className="text-left py-3 px-4">Type</th>
                <th className="text-left py-3 px-4">Capacity</th>
                <th className="text-left py-3 px-4">Price/Night</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {roomsData.map((room) => (
                <tr key={room.id} className="border-b text-sm hover:bg-muted/50 transition-colors">
                  <td className="py-3 px-4 font-medium">{room.number}</td>
                  <td className="py-3 px-4">{room.type}</td>
                  <td className="py-3 px-4">
                    {room.capacity} {room.capacity === 1 ? "guest" : "guests"}
                  </td>
                  <td className="py-3 px-4">${room.price}</td>
                  <td className="py-3 px-4">
                    <Badge className={getStatusColor(room.status)}>{room.status}</Badge>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => onEditRoom(room)} className="h-8 w-8 p-0">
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
