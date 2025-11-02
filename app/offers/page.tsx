"use client"

import { useState } from "react"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { OffersTable } from "@/components/offers-table"
import { OfferDialog } from "@/components/offer-dialog"
import { OffersStats } from "@/components/offers-stats"
import { Plus } from "lucide-react"

export default function OffersPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingOffer, setEditingOffer] = useState<any>(null)

  const handleAddOffer = () => {
    setEditingOffer(null)
    setIsDialogOpen(true)
  }

  const handleEditOffer = (offer: any) => {
    setEditingOffer(offer)
    setIsDialogOpen(true)
  }

  const handleCloseDialog = () => {
    setIsDialogOpen(false)
    setEditingOffer(null)
  }

  return (
    <main className="flex-1 bg-background">
      <div className="border-b bg-card">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h2 className="text-2xl font-bold text-foreground">Offers Management</h2>
          </div>
          <Button onClick={handleAddOffer} className="gap-2">
            <Plus className="h-4 w-4" />
            Create Offer
          </Button>
        </div>
      </div>
      <div className="p-6 space-y-6">
        <OffersStats />
        <Tabs defaultValue="active" className="w-full">
          <TabsList>
            <TabsTrigger value="active">Active Offers</TabsTrigger>
            <TabsTrigger value="all">All Offers</TabsTrigger>
            <TabsTrigger value="expired">Expired</TabsTrigger>
          </TabsList>
          <TabsContent value="active">
            <OffersTable filter="active" onEditOffer={handleEditOffer} />
          </TabsContent>
          <TabsContent value="all">
            <OffersTable filter="all" onEditOffer={handleEditOffer} />
          </TabsContent>
          <TabsContent value="expired">
            <OffersTable filter="expired" onEditOffer={handleEditOffer} />
          </TabsContent>
        </Tabs>
        <OfferDialog isOpen={isDialogOpen} onClose={handleCloseDialog} offer={editingOffer} />
      </div>
    </main>
  )
}
