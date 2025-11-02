// Placeholder API functions - connect to backend later
import axios from "axios"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "/api"

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
})

// Rooms API
export const roomsAPI = {
  getAll: async () => {
    // TODO: Replace with actual API call
    console.log("[API] Fetching rooms...")
    return { data: [] }
  },
  create: async (data: any) => {
    console.log("[API] Creating room:", data)
    return { data }
  },
  update: async (id: string, data: any) => {
    console.log("[API] Updating room:", id, data)
    return { data }
  },
  delete: async (id: string) => {
    console.log("[API] Deleting room:", id)
    return { data: { success: true } }
  },
}

// Bookings API
export const bookingsAPI = {
  getAll: async () => {
    console.log("[API] Fetching bookings...")
    return { data: [] }
  },
  updateStatus: async (id: string, status: string) => {
    console.log("[API] Updating booking status:", id, status)
    return { data: { success: true } }
  },
}

// Events API
export const eventsAPI = {
  getAll: async () => {
    console.log("[API] Fetching events...")
    return { data: [] }
  },
  create: async (data: any) => {
    console.log("[API] Creating event:", data)
    return { data }
  },
  update: async (id: string, data: any) => {
    console.log("[API] Updating event:", id, data)
    return { data }
  },
  delete: async (id: string) => {
    console.log("[API] Deleting event:", id)
    return { data: { success: true } }
  },
}

// Offers API
export const offersAPI = {
  getAll: async () => {
    console.log("[API] Fetching offers...")
    return { data: [] }
  },
  create: async (data: any) => {
    console.log("[API] Creating offer:", data)
    return { data }
  },
  update: async (id: string, data: any) => {
    console.log("[API] Updating offer:", id, data)
    return { data }
  },
  delete: async (id: string) => {
    console.log("[API] Deleting offer:", id)
    return { data: { success: true } }
  },
}

// Media API
export const mediaAPI = {
  uploadHero: async (file: File) => {
    console.log("[API] Uploading hero image:", file.name)
    return { data: { url: "/hero-image.jpg" } }
  },
  uploadGallery: async (files: File[]) => {
    console.log(
      "[API] Uploading gallery images:",
      files.map((f) => f.name),
    )
    return { data: { urls: [] } }
  },
}
