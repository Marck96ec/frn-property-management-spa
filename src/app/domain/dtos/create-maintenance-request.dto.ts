export interface CreateMaintenanceRequest {
  apartmentId: string;
  title: string;
  description: string;
  category: 'PLUMBING' | 'ELECTRICAL' | 'APPLIANCES' | 'HEATING' | 'KEYS' | 'OTHER';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  imageUrls?: string[];
}
