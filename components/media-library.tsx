"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, Trash2, Eye } from "lucide-react"

const libraryItems = [
  {
    id: 1,
    name: "Deluxe Room",
    type: "image/jpeg",
    category: "rooms",
    size: "2.4 MB",
    uploadDate: "2025-10-28",
    dimensions: "3840 x 2560",
  },
  {
    id: 2,
    name: "Suite Overview",
    type: "image/jpeg",
    category: "rooms",
    size: "3.1 MB",
    uploadDate: "2025-10-28",
    dimensions: "4000 x 2667",
  },
  {
    id: 3,
    name: "Swimming Pool",
    type: "image/jpeg",
    category: "amenities",
    size: "2.8 MB",
    uploadDate: "2025-10-27",
    dimensions: "3840 x 2160",
  },
  {
    id: 4,
    name: "Facilities Brochure",
    type: "application/pdf",
    category: "documents",
    size: "5.2 MB",
    uploadDate: "2025-10-25",
    dimensions: "—",
  },
  {
    id: 5,
    name: "Property Video Tour",
    type: "video/mp4",
    category: "videos",
    size: "45.8 MB",
    uploadDate: "2025-10-24",
    dimensions: "1920 x 1080",
  },
]

export function MediaLibrary() {
  const getFileIcon = (type: string) => {
    if (type.startsWith("image")) return "🖼️"
    if (type.startsWith("video")) return "🎬"
    if (type.includes("pdf")) return "📄"
    return "📎"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Media Library</CardTitle>
        <CardDescription>Detailed list of all media files</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b text-sm font-medium text-muted-foreground">
                <th className="text-left py-3 px-4">File Name</th>
                <th className="text-left py-3 px-4">Type</th>
                <th className="text-left py-3 px-4">Category</th>
                <th className="text-left py-3 px-4">Size</th>
                <th className="text-left py-3 px-4">Dimensions</th>
                <th className="text-left py-3 px-4">Upload Date</th>
                <th className="text-left py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {libraryItems.map((item) => (
                <tr key={item.id} className="border-b text-sm hover:bg-muted/50 transition-colors">
                  <td className="py-3 px-4 font-medium">{item.name}</td>
                  <td className="py-3 px-4">
                    <Badge variant="outline">{item.type.split("/").pop()}</Badge>
                  </td>
                  <td className="py-3 px-4 capitalize">{item.category}</td>
                  <td className="py-3 px-4">{item.size}</td>
                  <td className="py-3 px-4 text-muted-foreground">{item.dimensions}</td>
                  <td className="py-3 px-4">{item.uploadDate}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Download className="h-4 w-4" />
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
