export type CrowdLevel = "low" | "medium" | "high";

export interface Cafe {
  id: string;
  name: string;
  neighborhood: string;
  address: string;
  description: string;
  image: string;
  photos: string[];
  rating: number;
  reviewCount: number;
  tags: string[];
  seatingTypes: string[];
  crowdLevel: CrowdLevel;
  avgWaitTime: number;
  availableTables: number;
  totalTables: number;
  open: string;
  close: string;
  price: string;
}

export interface UserLocation {
  latitude: number;
  longitude: number;
}

export interface NearbyCafe {
  id: string;
  name: string;
  address: string;
  distanceMeters: number;
  latitude: number;
  longitude: number;
  osmType: "node" | "way" | "relation";
  osmId: number;
}
