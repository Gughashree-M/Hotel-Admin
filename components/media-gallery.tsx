"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, Trash2, Eye } from "lucide-react"

const mediaItems = [
  {
    id: 1,
    name: "Deluxe Room",
    type: "image",
    category: "rooms",
    size: "2.4 MB",
    uploadDate: "2025-10-28",
    url: "/deluxe-hotel-room.png",
  },
  {
    id: 2,
    name: "Suite Overview",
    type: "image",
    category: "rooms",
    size: "3.1 MB",
    uploadDate: "2025-10-28",
    url: "/luxury-hotel-suite.png",
  },
  {
    id: 3,
    name: "Swimming Pool",
    type: "image",
    category: "amenities",
    size: "2.8 MB",
    uploadDate: "2025-10-27",
    url: "/hotel-swimming-pool.png",
  },
  {
    id: 4,
    name: "Spa & Wellness",
    type: "image",
    category: "amenities",
    size: "2.6 MB",
    uploadDate: "2025-10-27",
    url: "/spa-wellness-center.jpg",
  },
  {
    id: 5,
    name: "Banquet Hall Setup",
    type: "image",
    category: "events",
    size: "3.5 MB",
    uploadDate: "2025-10-26",
    url: "/banquet-hall-event.jpg",
  },
  {
    id: 6,
    name: "Conference Room",
    type: "image",
    category: "events",
    size: "2.2 MB",
    uploadDate: "2025-10-26",
    url: "/conference-meeting-room.jpg",
  },
]

export function MediaGallery() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Media Gallery</CardTitle>
        <CardDescription>Visual gallery of all uploaded media files</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {mediaItems.map((item) => (
            <div
              key={item.id}
              className="group relative border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="aspect-square overflow-hidden bg-muted">
                <img
                  src={item.url || "/placeholder.svg"}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-end">
                <div className="w-full bg-gradient-to-t from-black to-transparent p-3 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="font-medium text-sm">{item.name}</p>
                  <div className="flex gap-2 mt-2">
                    <Button variant="ghost" size="sm" className="h-8 gap-1 text-white hover:bg-white/20">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 gap-1 text-white hover:bg-white/20">
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 gap-1 text-white hover:bg-destructive/80">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <Badge className="absolute top-2 right-2 bg-primary/90">{item.category}</Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
