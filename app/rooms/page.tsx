"use client"

import { useState } from "react"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { RoomsTable } from "@/components/rooms-table"
import { RoomDialog } from "@/components/room-dialog"
import { Plus } from "lucide-react"

export default function RoomsPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingRoom, setEditingRoom] = useState<any>(null)

  const handleAddRoom = () => {
    setEditingRoom(null)
    setIsDialogOpen(true)
  }

  const handleEditRoom = (room: any) => {
    setEditingRoom(room)
    setIsDialogOpen(true)
  }

  const handleCloseDialog = () => {
    setIsDialogOpen(false)
    setEditingRoom(null)
  }

  return (
    <main className="flex-1 bg-background">
      <div className="border-b bg-card">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h2 className="text-2xl font-bold text-foreground">Rooms Management</h2>
          </div>
          <Button onClick={handleAddRoom} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Room
          </Button>
        </div>
      </div>
      <div className="p-6">
        <RoomsTable onEditRoom={handleEditRoom} />
        <RoomDialog isOpen={isDialogOpen} onClose={handleCloseDialog} room={editingRoom} />
      </div>
    </main>
  )
}
