import { ContractStatus } from '../enums/contract-status.enum';

export interface LeaseContract {
  id: string;
  tenantId: string;
  apartmentId: string;
  startDate: Date;
  endDate: Date;
  monthlyRent: number;
  securityDeposit: number;
  paymentDayOfMonth: number;
  status: ContractStatus;
  terms: string;
  documentUrl?: string;
  signedDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}
