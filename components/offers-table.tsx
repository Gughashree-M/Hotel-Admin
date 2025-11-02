"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2, Eye } from "lucide-react"

const offersData = [
  {
    id: 1,
    name: "Early Bird Discount",
    code: "EARLY20",
    type: "Percentage",
    value: 20,
    maxUses: 100,
    usedCount: 42,
    startDate: "2025-10-01",
    endDate: "2025-11-30",
    status: "active",
  },
  {
    id: 2,
    name: "Weekend Getaway",
    code: "WEEKEND50",
    type: "Fixed Amount",
    value: 50,
    maxUses: 50,
    usedCount: 48,
    startDate: "2025-10-15",
    endDate: "2025-11-15",
    status: "active",
  },
  {
    id: 3,
    name: "Extended Stay",
    code: "STAY7",
    type: "Percentage",
    value: 15,
    maxUses: 200,
    usedCount: 156,
    startDate: "2025-09-01",
    endDate: "2025-10-31",
    status: "expired",
  },
  {
    id: 4,
    name: "Group Booking",
    code: "GROUP10",
    type: "Percentage",
    value: 10,
    maxUses: 75,
    usedCount: 28,
    startDate: "2025-11-01",
    endDate: "2025-12-31",
    status: "active",
  },
  {
    id: 5,
    name: "Corporate Rate",
    code: "CORP25",
    type: "Percentage",
    value: 25,
    maxUses: 300,
    usedCount: 89,
    startDate: "2025-08-01",
    endDate: "2025-12-31",
    status: "active",
  },
]

interface OffersTableProps {
  filter: "active" | "all" | "expired"
  onEditOffer: (offer: any) => void
}

export function OffersTable({ filter, onEditOffer }: OffersTableProps) {
  const filteredOffers = offersData.filter((offer) => {
    if (filter === "active") return offer.status === "active"
    if (filter === "expired") return offer.status === "expired"
    return true
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "expired":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "draft":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Promotional Offers</CardTitle>
        <CardDescription>Manage discounts and promotional codes</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b text-sm font-medium text-muted-foreground">
                <th className="text-left py-3 px-4">Offer Name</th>
                <th className="text-left py-3 px-4">Code</th>
                <th className="text-left py-3 px-4">Type</th>
                <th className="text-left py-3 px-4">Discount</th>
                <th className="text-left py-3 px-4">Usage</th>
                <th className="text-left py-3 px-4">Valid Until</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOffers.map((offer) => (
                <tr key={offer.id} className="border-b text-sm hover:bg-muted/50 transition-colors">
                  <td className="py-3 px-4 font-medium">{offer.name}</td>
                  <td className="py-3 px-4 font-mono bg-muted/50 px-2 py-1 rounded">{offer.code}</td>
                  <td className="py-3 px-4">{offer.type}</td>
                  <td className="py-3 px-4">
                    <span className="font-medium">
                      {offer.type === "Percentage" ? `${offer.value}%` : `$${offer.value}`}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm">
                      {offer.usedCount} / {offer.maxUses}
                    </span>
                  </td>
                  <td className="py-3 px-4">{offer.endDate}</td>
                  <td className="py-3 px-4">
                    <Badge className={getStatusColor(offer.status)}>{offer.status}</Badge>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => onEditOffer(offer)} className="h-8 w-8 p-0">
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
