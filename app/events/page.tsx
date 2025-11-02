"use client"

import { useState } from "react"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { EventsTable } from "@/components/events-table"
import { EventDialog } from "@/components/event-dialog"
import { Plus } from "lucide-react"

export default function EventsPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingEvent, setEditingEvent] = useState<any>(null)

  const handleAddEvent = () => {
    setEditingEvent(null)
    setIsDialogOpen(true)
  }

  const handleEditEvent = (event: any) => {
    setEditingEvent(event)
    setIsDialogOpen(true)
  }

  const handleCloseDialog = () => {
    setIsDialogOpen(false)
    setEditingEvent(null)
  }

  return (
    <main className="flex-1 bg-background">
      <div className="border-b bg-card">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h2 className="text-2xl font-bold text-foreground">Events Management</h2>
          </div>
          <Button onClick={handleAddEvent} className="gap-2">
            <Plus className="h-4 w-4" />
            Create Event
          </Button>
        </div>
      </div>
      <div className="p-6">
        <EventsTable onEditEvent={handleEditEvent} />
        <EventDialog isOpen={isDialogOpen} onClose={handleCloseDialog} event={editingEvent} />
      </div>
    </main>
  )
}
