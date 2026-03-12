import { MaintenanceStatus } from '../enums/maintenance-status.enum';

export interface MaintenanceRequest {
  id: string;
  tenantId: string;
  apartmentId: string;
  title: string;
  description: string;
  category: 'PLUMBING' | 'ELECTRICAL' | 'APPLIANCES' | 'HEATING' | 'KEYS' | 'OTHER';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  status: MaintenanceStatus;
  reportedDate: Date;
  scheduledDate?: Date;
  completedDate?: Date;
  assignedToId?: string;
  notes?: string;
  imageUrls: string[];
  createdAt: Date;
  updatedAt: Date;
}
