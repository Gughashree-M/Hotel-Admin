"use client"

import { useState } from "react"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookingsTable } from "@/components/bookings-table"
import { BookingDialog } from "@/components/booking-dialog"
import { BookingsCalendar } from "@/components/bookings-calendar"
import { Plus } from "lucide-react"

export default function BookingsPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingBooking, setEditingBooking] = useState<any>(null)
  const [activeTab, setActiveTab] = useState("list")

  const handleAddBooking = () => {
    setEditingBooking(null)
    setIsDialogOpen(true)
  }

  const handleEditBooking = (booking: any) => {
    setEditingBooking(booking)
    setIsDialogOpen(true)
  }

  const handleCloseDialog = () => {
    setIsDialogOpen(false)
    setEditingBooking(null)
  }

  return (
    <main className="flex-1 bg-background">
      <div className="border-b bg-card">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h2 className="text-2xl font-bold text-foreground">Bookings Management</h2>
          </div>
          <Button onClick={handleAddBooking} className="gap-2">
            <Plus className="h-4 w-4" />
            New Booking
          </Button>
        </div>
      </div>
      <div className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList>
            <TabsTrigger value="list">List View</TabsTrigger>
            <TabsTrigger value="calendar">Calendar View</TabsTrigger>
          </TabsList>
          <TabsContent value="list" className="space-y-4">
            <BookingsTable onEditBooking={handleEditBooking} />
          </TabsContent>
          <TabsContent value="calendar" className="space-y-4">
            <BookingsCalendar />
          </TabsContent>
        </Tabs>
        <BookingDialog isOpen={isDialogOpen} onClose={handleCloseDialog} booking={editingBooking} />
      </div>
    </main>
  )
}
