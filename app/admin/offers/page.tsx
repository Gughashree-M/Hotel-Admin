"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Modal } from "@/components/ui/modal"
import { dummyOffers } from "@/data/dummy-data"
import { Edit, Trash2, Plus } from "lucide-react"

export default function OffersPage() {
  const [offers, setOffers] = useState(dummyOffers)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const handleAddOffer = () => {
    setSelectedId(null)
    setIsModalOpen(true)
  }

  const handleEditOffer = (id: string) => {
    setSelectedId(id)
    setIsModalOpen(true)
  }

  const handleDeleteOffer = (id: string) => {
    setOffers(offers.filter((o) => o.id !== id))
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Offers & Promotions</h1>
          <p className="text-muted-foreground mt-2">Manage special offers and discounts.</p>
        </div>
        <Button onClick={handleAddOffer} className="gap-2">
          <Plus className="w-4 h-4" />
          Add Offer
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {offers.map((offer) => (
          <Card key={offer.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-foreground">{offer.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{offer.description}</p>
              </div>
              <div className="text-3xl font-bold text-primary">{offer.discount}%</div>
            </div>
            <p className="text-xs text-muted-foreground mb-4">Valid until {offer.validTill}</p>
            <div className="flex gap-2">
              <button
                onClick={() => handleEditOffer(offer.id)}
                className="flex-1 px-3 py-2 bg-muted hover:bg-accent/10 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Edit className="w-4 h-4" />
                Edit
              </button>
              <button
                onClick={() => handleDeleteOffer(offer.id)}
                className="flex-1 px-3 py-2 bg-destructive/10 hover:bg-destructive/20 text-destructive rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedId ? "Edit Offer" : "Add New Offer"}
      >
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Offer Title</label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="e.g., Early Bird Discount"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Description</label>
            <textarea
              rows={2}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Offer description..."
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Discount Percentage</label>
            <input
              type="number"
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="20"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Valid Until</label>
            <input
              type="date"
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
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
    </div>
  )
}
