import { Cafe } from "@/types";

const photos = {
  warm: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=85",
  plant: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1400&q=85",
  bar: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1400&q=85",
  patio: "https://images.unsplash.com/photo-1511081692775-05d0f180a065?auto=format&fit=crop&w=1400&q=85",
  minimal: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=85",
  bakery: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1400&q=85",
};

export const cafes: Cafe[] = [
  { id: "starbucks-cp", name: "Starbucks", neighborhood: "Connaught Place", address: "A1, Hamilton House, Inner Circle, Connaught Place, New Delhi", description: "A sunlit neighbourhood café with serious coffee, seasonal plates, and a leafy back courtyard.", image: photos.plant, photos: [photos.plant, photos.warm, photos.patio], rating: 4.9, reviewCount: 328, tags: ["Quiet", "Outdoor", "Work-friendly"], seatingTypes: ["Indoor", "Patio", "Bar"], crowdLevel: "low", avgWaitTime: 4, availableTables: 7, totalTables: 18, open: "8:00 AM", close: "10:00 PM", price: "₹₹" },
  { id: "blue-tokai-gk", name: "Blue Tokai Coffee Roasters", neighborhood: "Greater Kailash", address: "M-57, New Delhi, Delhi 110048", description: "Easygoing all-day café known for brunch, shared tables, and beans roasted down the road.", image: photos.warm, photos: [photos.warm, photos.bar, photos.bakery], rating: 4.8, reviewCount: 512, tags: ["Brunch", "Wi-Fi", "Pet-friendly"], seatingTypes: ["Indoor", "Outdoor", "Communal"], crowdLevel: "medium", avgWaitTime: 12, availableTables: 3, totalTables: 22, open: "7:30 AM", close: "11:00 PM", price: "₹₹" },
  { id: "third-wave-hk", name: "Third Wave Coffee", neighborhood: "Hauz Khas", address: "Ground Floor Block E2, Main Hauz Khas Market Hauz Khas, New Delhi, Delhi, 110016, India", description: "A calm, design-led room for slow mornings, pour-overs, and conversations that run long.", image: photos.minimal, photos: [photos.minimal, photos.plant, photos.bar], rating: 4.7, reviewCount: 246, tags: ["Specialty", "Quiet", "Vegan"], seatingTypes: ["Indoor", "Bar"], crowdLevel: "low", avgWaitTime: 2, availableTables: 9, totalTables: 16, open: "8:00 AM", close: "9:30 PM", price: "₹₹" },
  { id: "ccd-sector29", name: "Cafe Coffee Day", neighborhood: "Sector 29", address: "Ground Floor, Shop 25, Sector 29", description: "Moody lights, vinyl afternoons, and a compact menu built around excellent espresso.", image: photos.bar, photos: [photos.bar, photos.warm, photos.minimal], rating: 4.6, reviewCount: 681, tags: ["Music", "Late night", "Desserts"], seatingTypes: ["Indoor", "Bar"], crowdLevel: "high", avgWaitTime: 24, availableTables: 1, totalTables: 14, open: "9:00 AM", close: "12:00 AM", price: "₹₹₹" },
  { id: "barista-cyberhub", name: "Barista", neighborhood: "Gurgaon", address: "DLF Cyber City, Cyber Hub, DLF, Gurgaon", description: "A warm bakery-café where sourdough, coffee, and unhurried weekends share the bill.", image: photos.bakery, photos: [photos.bakery, photos.patio, photos.warm], rating: 4.8, reviewCount: 194, tags: ["Bakery", "Family", "Outdoor"], seatingTypes: ["Indoor", "Patio"], crowdLevel: "medium", avgWaitTime: 9, availableTables: 4, totalTables: 17, open: "7:00 AM", close: "9:00 PM", price: "₹₹" },
  { id: "chaayos-saket", name: "Chaayos", neighborhood: "Saket", address: "Shop 221 B, First Floor, DLF Avenue Mall, Pushp Vihar, Sector 6, Saket, New Delhi", description: "An open-air escape with generous tables, breezy shade, and a menu made for groups.", image: photos.patio, photos: [photos.patio, photos.plant, photos.bakery], rating: 4.5, reviewCount: 409, tags: ["Groups", "Outdoor", "Parking"], seatingTypes: ["Patio", "Indoor"], crowdLevel: "medium", avgWaitTime: 15, availableTables: 5, totalTables: 26, open: "8:00 AM", close: "11:00 PM", price: "₹₹" },
];

export const getCafe = (id: string) => cafes.find((cafe) => cafe.id === id);
