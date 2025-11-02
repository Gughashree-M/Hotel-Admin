export const dummyRooms = [
  { id: "1", name: "Deluxe Suite", type: "Suite", capacity: 2, price: 250, status: "Available" },
  { id: "2", name: "Ocean View Room", type: "Standard", capacity: 2, price: 150, status: "Available" },
  { id: "3", name: "Presidential Suite", type: "Suite", capacity: 4, price: 500, status: "Occupied" },
  { id: "4", name: "Garden Room", type: "Standard", capacity: 2, price: 120, status: "Available" },
  { id: "5", name: "Penthouse", type: "Suite", capacity: 6, price: 800, status: "Maintenance" },
]

export const dummyBookings = [
  {
    id: "1",
    guestName: "John Doe",
    room: "Ocean View Room",
    checkIn: "2024-11-01",
    checkOut: "2024-11-05",
    status: "Confirmed",
  },
  {
    id: "2",
    guestName: "Jane Smith",
    room: "Deluxe Suite",
    checkIn: "2024-11-02",
    checkOut: "2024-11-04",
    status: "Checked In",
  },
  {
    id: "3",
    guestName: "Bob Johnson",
    room: "Garden Room",
    checkIn: "2024-10-28",
    checkOut: "2024-10-30",
    status: "Completed",
  },
  {
    id: "4",
    guestName: "Alice Brown",
    room: "Presidential Suite",
    checkIn: "2024-11-05",
    checkOut: "2024-11-10",
    status: "Pending",
  },
]

export const dummyEvents = [
  {
    id: "1",
    title: "Wedding Reception",
    description: "Elegant wedding ceremony",
    date: "2024-12-15",
    image: "/outdoor-wedding-celebration.png",
  },
  {
    id: "2",
    title: "Corporate Conference",
    description: "Annual business conference",
    date: "2024-12-20",
    image: "/business-conference.png",
  },
  {
    id: "3",
    title: "Gala Dinner",
    description: "Exclusive gala evening",
    date: "2024-12-25",
    image: "/elegant-gala.png",
  },
]

export const dummyOffers = [
  {
    id: "1",
    title: "Early Bird Discount",
    description: "Book 30 days in advance",
    discount: 20,
    validTill: "2024-12-31",
  },
  { id: "2", title: "Family Package", description: "Perfect for families", discount: 15, validTill: "2024-12-31" },
  { id: "3", title: "Long Stay Deal", description: "Book 7+ nights", discount: 25, validTill: "2024-12-31" },
]
