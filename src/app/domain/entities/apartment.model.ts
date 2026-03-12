export interface Apartment {
  id: string;
  buildingId: string;
  unitNumber: string;
  floor: number;
  bedrooms: number;
  bathrooms: number;
  squareMeters: number;
  monthlyRent: number;
  hasParking: boolean;
  parkingSpotNumber?: string;
  amenities: string[];
  status: 'AVAILABLE' | 'OCCUPIED' | 'MAINTENANCE';
  imageUrls: string[];
  createdAt: Date;
  updatedAt: Date;
}
