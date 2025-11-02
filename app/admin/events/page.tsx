"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Modal } from "@/components/ui/modal"
import { dummyEvents } from "@/data/dummy-data"
import { Edit, Trash2, Plus } from "lucide-react"
import Image from "next/image"

export default function EventsPage() {
  const [events, setEvents] = useState(dummyEvents)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const handleAddEvent = () => {
    setSelectedId(null)
    setIsModalOpen(true)
  }

  const handleEditEvent = (id: string) => {
    setSelectedId(id)
    setIsModalOpen(true)
  }

  const handleDeleteEvent = (id: string) => {
    setEvents(events.filter((e) => e.id !== id))
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Events</h1>
          <p className="text-muted-foreground mt-2">Manage hotel events and special occasions.</p>
        </div>
        <Button onClick={handleAddEvent} className="gap-2">
          <Plus className="w-4 h-4" />
          Add Event
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-48 bg-muted">
              <Image src={event.image || "/placeholder.svg"} alt={event.title} fill className="object-cover" />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-bold text-foreground">{event.title}</h3>
              <p className="text-sm text-muted-foreground mt-2">{event.description}</p>
              <p className="text-sm font-semibold text-primary mt-3">{event.date}</p>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => handleEditEvent(event.id)}
                  className="flex-1 px-3 py-2 bg-muted hover:bg-accent/10 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteEvent(event.id)}
                  className="flex-1 px-3 py-2 bg-destructive/10 hover:bg-destructive/20 text-destructive rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedId ? "Edit Event" : "Add New Event"}
      >
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Event Title</label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="e.g., Wedding Reception"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Description</label>
            <textarea
              rows={3}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Event description..."
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Event Date</label>
            <input
              type="date"
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Upload Image</label>
            <button
              type="button"
              className="w-full px-4 py-2 border-2 border-dashed border-border rounded-lg hover:border-primary transition-colors text-muted-foreground"
            >
              Click to upload or drag & drop
            </button>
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
    </div>
  )
}
