"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Upload } from "lucide-react"
import Image from "next/image"

export default function MediaPage() {
  const [heroImage, setHeroImage] = useState("/hotel-hero.jpg")
  const [galleryImages, setGalleryImages] = useState([
    "/hotel-room-1.jpg",
    "/hotel-room-2.jpg",
    "/hotel-lobby.jpg",
    "/hotel-restaurant.jpg",
  ])

  const handleHeroUpload = () => {
    console.log("[API] Uploading hero image...")
  }

  const handleGalleryUpload = () => {
    console.log("[API] Uploading gallery images...")
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground">Media Management</h1>
        <p className="text-muted-foreground mt-2">Manage hero image and gallery images.</p>
      </div>

      <div className="space-y-8">
        {/* Hero Image */}
        <Card className="p-6">
          <h2 className="text-2xl font-bold text-foreground mb-4">Hero Image</h2>
          <div className="relative h-64 bg-muted rounded-lg overflow-hidden mb-4">
            <Image src={heroImage || "/placeholder.svg"} alt="Hero Image" fill className="object-cover" />
          </div>
          <button
            onClick={handleHeroUpload}
            className="w-full px-4 py-2 border-2 border-dashed border-border rounded-lg hover:border-primary transition-colors text-muted-foreground flex items-center justify-center gap-2"
          >
            <Upload className="w-5 h-5" />
            Change Hero Image
          </button>
        </Card>

        {/* Gallery Images */}
        <Card className="p-6">
          <h2 className="text-2xl font-bold text-foreground mb-4">Gallery Images</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {galleryImages.map((image, idx) => (
              <div key={idx} className="relative h-40 bg-muted rounded-lg overflow-hidden">
                <Image src={image || "/placeholder.svg"} alt={`Gallery ${idx + 1}`} fill className="object-cover" />
              </div>
            ))}
          </div>
          <button
            onClick={handleGalleryUpload}
            className="w-full px-4 py-2 border-2 border-dashed border-border rounded-lg hover:border-primary transition-colors text-muted-foreground flex items-center justify-center gap-2"
          >
            <Upload className="w-5 h-5" />
            Upload Gallery Images
          </button>
        </Card>
      </div>
    </div>
  )
}
