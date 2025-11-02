"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Modal } from "@/components/ui/modal"
import { dummyRooms } from "@/data/dummy-data"
import { Edit, Trash2, Plus } from "lucide-react"

export default function RoomsPage() {
  const [rooms, setRooms] = useState(dummyRooms)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDeleteMode, setIsDeleteMode] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const handleAddRoom = () => {
    setSelectedId(null)
    setIsModalOpen(true)
  }

  const handleEditRoom = (id: string) => {
    setSelectedId(id)
    setIsModalOpen(true)
  }

  const handleDeleteRoom = (id: string) => {
    setSelectedId(id)
    setIsDeleteMode(true)
  }

  const confirmDelete = () => {
    if (selectedId) {
      setRooms(rooms.filter((r) => r.id !== selectedId))
    }
    setIsDeleteMode(false)
    setSelectedId(null)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Available":
        return "bg-green-50 text-green-700 border border-green-200"
      case "Occupied":
        return "bg-blue-50 text-blue-700 border border-blue-200"
      case "Maintenance":
        return "bg-yellow-50 text-yellow-700 border border-yellow-200"
      default:
        return "bg-gray-50 text-gray-700 border border-gray-200"
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Rooms Management</h1>
          <p className="text-muted-foreground mt-2">Manage all hotel rooms and their status.</p>
        </div>
        <Button onClick={handleAddRoom} className="gap-2">
          <Plus className="w-4 h-4" />
          Add Room
        </Button>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="text-left p-4 font-semibold text-foreground">Room Name</th>
                <th className="text-left p-4 font-semibold text-foreground">Type</th>
                <th className="text-left p-4 font-semibold text-foreground">Capacity</th>
                <th className="text-left p-4 font-semibold text-foreground">Price</th>
                <th className="text-left p-4 font-semibold text-foreground">Status</th>
                <th className="text-left p-4 font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((room) => (
                <tr key={room.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="p-4 font-semibold text-foreground">{room.name}</td>
                  <td className="p-4 text-muted-foreground">{room.type}</td>
                  <td className="p-4 text-muted-foreground">{room.capacity} guests</td>
                  <td className="p-4 font-semibold text-foreground">${room.price}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(room.status)}`}>
                      {room.status}
                    </span>
                  </td>
                  <td className="p-4 flex gap-2">
                    <button
                      onClick={() => handleEditRoom(room.id)}
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                    >
                      <Edit className="w-4 h-4 text-primary" />
                    </button>
                    <button
                      onClick={() => handleDeleteRoom(room.id)}
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedId ? "Edit Room" : "Add New Room"}
      >
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Room Name</label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="e.g., Deluxe Suite"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Room Type</label>
            <select className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option>Standard</option>
              <option>Suite</option>
              <option>Penthouse</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Capacity</label>
            <input
              type="number"
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="2"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Price per Night</label>
            <input
              type="number"
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="150"
            />
          </div>
          <div className="flex gap-3 pt-4">
            <Button onClick={() => setIsModalOpen(false)} variant="outline" className="flex-1">
              Cancel
            </Button>
            <Button onClick={() => setIsModalOpen(false)} className="flex-1">
              {selectedId ? "Update" : "Create"}
            </Button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={isDeleteMode} onClose={() => setIsDeleteMode(false)} title="Confirm Delete">
        <div className="space-y-4">
          <p className="text-muted-foreground">
            Are you sure you want to delete this room? This action cannot be undone.
          </p>
          <div className="flex gap-3">
            <Button onClick={() => setIsDeleteMode(false)} variant="outline" className="flex-1">
              Cancel
            </Button>
            <Button onClick={confirmDelete} className="flex-1 bg-destructive hover:bg-destructive/90">
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
