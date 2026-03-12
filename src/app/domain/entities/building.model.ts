export interface Building {
  id: string;
  companyId: string;
  name: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  totalFloors: number;
  totalUnits: number;
  amenities: string[];
  imageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}
