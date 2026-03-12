export interface UtilityBill {
  id: string;
  apartmentId: string;
  tenantId: string;
  utilityType: 'WATER' | 'ELECTRICITY' | 'GAS' | 'INTERNET';
  billingPeriodStart: Date;
  billingPeriodEnd: Date;
  currentReading: number;
  previousReading: number;
  consumption: number;
  amount: number;
  dueDate: Date;
  isPaid: boolean;
  paidDate?: Date;
  invoiceUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}
