export interface ParkingSpot {
  id: string;
  buildingId: string;
  spotNumber: string;
  floor: number;
  section: string;
  type: 'FIXED' | 'VISITOR' | 'RESERVED';
  isAvailable: boolean;
  assignedToApartmentId?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}
