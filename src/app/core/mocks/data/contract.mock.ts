import { LeaseContract } from '@domain/entities/lease-contract.model';
import { ContractStatus } from '@domain/enums/contract-status.enum';

export const MOCK_CURRENT_CONTRACT: LeaseContract = {
  id: 'contract-001',
  tenantId: 'tenant-001',
  apartmentId: 'apt-101',
  startDate: new Date('2025-03-01'),
  endDate: new Date('2026-02-28'),
  monthlyRent: 650000,
  securityDeposit: 650000,
  paymentDayOfMonth: 5,
  status: ContractStatus.ACTIVE,
  terms:
    'Contrato de arriendo por 12 meses. Incluye estacionamiento fijo B-12. ' +
    'Gastos comunes no incluidos. Prohibido subarrendar.',
  documentUrl: '/assets/mock/contrato_arriendo.pdf',
  signedDate: new Date('2025-02-20'),
  createdAt: new Date('2025-02-15'),
  updatedAt: new Date('2025-03-01'),
};

export const MOCK_CONTRACT_HISTORY: LeaseContract[] = [
  MOCK_CURRENT_CONTRACT,
  {
    id: 'contract-000',
    tenantId: 'tenant-001',
    apartmentId: 'apt-301',
    startDate: new Date('2024-03-01'),
    endDate: new Date('2025-02-28'),
    monthlyRent: 580000,
    securityDeposit: 580000,
    paymentDayOfMonth: 5,
    status: ContractStatus.EXPIRED,
    terms: 'Contrato de arriendo por 12 meses en depto 301.',
    signedDate: new Date('2024-02-18'),
    createdAt: new Date('2024-02-15'),
    updatedAt: new Date('2025-02-28'),
  },
];
