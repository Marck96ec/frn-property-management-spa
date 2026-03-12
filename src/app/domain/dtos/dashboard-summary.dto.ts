import { TenantScore } from '../entities/tenant-score.model';
import { Payment } from '../entities/payment.model';
import { TimelineEvent } from '../entities/timeline-event.model';

export interface DashboardTenantInfo {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  profileImageUrl?: string;
}

export interface DashboardApartmentInfo {
  id: string;
  unitNumber: string;
  buildingName: string;
  buildingAddress: string;
}

export interface DashboardContractInfo {
  id: string;
  startDate: Date;
  endDate: Date;
  monthlyRent: number;
  status: string;
}

export interface DashboardParkingInfo {
  spotNumber: string;
  floor: number;
  section: string;
}

export interface DashboardAlert {
  type: 'INFO' | 'WARNING' | 'ERROR';
  message: string;
}

export interface DashboardSummary {
  tenant: DashboardTenantInfo;
  apartment: DashboardApartmentInfo;
  contract: DashboardContractInfo;
  score: TenantScore;
  nextPayment?: Payment;
  pendingAmount: number;
  recentEvents: TimelineEvent[];
  upcomingEvents: TimelineEvent[];
  parkingInfo?: DashboardParkingInfo;
  alerts: DashboardAlert[];
}
