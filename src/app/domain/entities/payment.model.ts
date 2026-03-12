import { PaymentStatus } from '../enums/payment-status.enum';

export interface Payment {
  id: string;
  contractId: string;
  tenantId: string;
  amount: number;
  dueDate: Date;
  paidDate?: Date;
  status: PaymentStatus;
  paymentMethod?: 'TRANSFER' | 'CASH' | 'CHECK' | 'CARD';
  transactionId?: string;
  receiptUrl?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}
