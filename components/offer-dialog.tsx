"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

interface OfferDialogProps {
  isOpen: boolean
  onClose: () => void
  offer?: any
}

export function OfferDialog({ isOpen, onClose, offer }: OfferDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    type: "Percentage",
    value: "",
    maxUses: "",
    startDate: "",
    endDate: "",
    applicableRooms: "",
    minNights: "",
    description: "",
    status: "active",
  })

  useEffect(() => {
    if (offer) {
      setFormData({
        name: offer.name,
        code: offer.code,
        type: offer.type,
        value: offer.value.toString(),
        maxUses: offer.maxUses.toString(),
        startDate: offer.startDate,
        endDate: offer.endDate,
        applicableRooms: "",
        minNights: "",
        description: "",
        status: offer.status,
      })
    } else {
      setFormData({
        name: "",
        code: "",
        type: "Percentage",
        value: "",
        maxUses: "",
        startDate: "",
        endDate: "",
        applicableRooms: "",
        minNights: "",
        description: "",
        status: "active",
      })
    }
  }, [offer, isOpen])

  const handleSubmit = () => {
    console.log("Offer saved:", formData)
    onClose()
  }

  const generateCode = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase()
    setFormData({ ...formData, code })
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{offer ? "Edit Offer" : "Create New Offer"}</DialogTitle>
          <DialogDescription>{offer ? "Update offer details" : "Create a new promotional offer"}</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="offer-name">Offer Name</Label>
            <Input
              id="offer-name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Early Bird Special"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="offer-code">Promo Code</Label>
              <div className="flex gap-2">
                <Input
                  id="offer-code"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                  placeholder="PROMO123"
                />
                <Button type="button" variant="outline" onClick={generateCode} className="px-3 bg-transparent">
                  Auto
                </Button>
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="offer-type">Discount Type</Label>
              <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                <SelectTrigger id="offer-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Percentage">Percentage (%)</SelectItem>
                  <SelectItem value="Fixed Amount">Fixed Amount ($)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="discount-value">Discount Value</Label>
              <Input
                id="discount-value"
                type="number"
                value={formData.value}
                onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                placeholder="e.g., 20"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="max-uses">Max Uses</Label>
              <Input
                id="max-uses"
                type="number"
                value={formData.maxUses}
                onChange={(e) => setFormData({ ...formData, maxUses: e.target.value })}
                placeholder="e.g., 100"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="start-date">Start Date</Label>
              <Input
                id="start-date"
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="end-date">End Date</Label>
              <Input
                id="end-date"
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="min-nights">Minimum Nights</Label>
              <Input
                id="min-nights"
                type="number"
                value={formData.minNights}
                onChange={(e) => setFormData({ ...formData, minNights: e.target.value })}
                placeholder="e.g., 3"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="applicable-rooms">Applicable Room Types</Label>
              <Input
                id="applicable-rooms"
                value={formData.applicableRooms}
                onChange={(e) => setFormData({ ...formData, applicableRooms: e.target.value })}
                placeholder="e.g., All or specific types"
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="status">Status</Label>
            <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
              <SelectTrigger id="status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="paused">Paused</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Offer terms and conditions..."
              className="min-h-20"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>{offer ? "Update" : "Create"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
