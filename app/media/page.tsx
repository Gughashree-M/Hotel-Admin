"use client"

import { useState } from "react"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MediaGallery } from "@/components/media-gallery"
import { MediaUpload } from "@/components/media-upload"
import { MediaLibrary } from "@/components/media-library"
import { Plus } from "lucide-react"

export default function MediaPage() {
  const [refreshKey, setRefreshKey] = useState(0)
  const [uploadMode, setUploadMode] = useState(false)

  const handleUploadComplete = () => {
    setRefreshKey((k) => k + 1)
    setUploadMode(false)
  }

  return (
    <main className="flex-1 bg-background">
      <div className="border-b bg-card">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h2 className="text-2xl font-bold text-foreground">Media Management</h2>
          </div>
          <Button onClick={() => setUploadMode(!uploadMode)} className="gap-2">
            <Plus className="h-4 w-4" />
            {uploadMode ? "Close Upload" : "Upload Media"}
          </Button>
        </div>
      </div>
      <div className="p-6">
        {uploadMode ? (
          <MediaUpload onUploadComplete={handleUploadComplete} />
        ) : (
          <Tabs defaultValue="gallery" className="w-full">
            <TabsList>
              <TabsTrigger value="gallery">Gallery View</TabsTrigger>
              <TabsTrigger value="library">Library</TabsTrigger>
            </TabsList>
            <TabsContent value="gallery">
              <MediaGallery key={refreshKey} />
            </TabsContent>
            <TabsContent value="library">
              <MediaLibrary key={refreshKey} />
            </TabsContent>
          </Tabs>
        )}
      </div>
    </main>
  )
}
