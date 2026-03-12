import { DashboardSummary } from '@domain/dtos/dashboard-summary.dto';
import { TenantScoreLevel } from '@domain/enums/tenant-score-level.enum';
import { PaymentStatus } from '@domain/enums/payment-status.enum';
import { EventType } from '@domain/enums/event-type.enum';

export const MOCK_DASHBOARD_SUMMARY: DashboardSummary = {
  tenant: {
    id: 'tenant-001',
    firstName: 'María',
    lastName: 'González',
    email: 'maria.gonzalez@demo.com',
  },
  apartment: {
    id: 'apt-101',
    unitNumber: 'Depto 401',
    buildingName: 'Torre Central',
    buildingAddress: 'Av. Providencia 1234, Santiago',
  },
  contract: {
    id: 'contract-001',
    startDate: new Date('2025-03-01'),
    endDate: new Date('2026-02-28'),
    monthlyRent: 650000,
    status: 'ACTIVE',
  },
  score: {
    id: 'score-001',
    tenantId: 'tenant-001',
    score: 87,
    level: TenantScoreLevel.GOOD,
    paymentScore: 90,
    maintenanceScore: 85,
    complianceScore: 86,
    factors: {
      onTimePayments: 11,
      totalPayments: 12,
      maintenanceRequests: 3,
      unresolvedIssues: 0,
      contractViolations: 0,
    },
    recommendations: [
      'Mantén tus pagos al día para subir a Excelente',
      'Reporta problemas de mantenimiento a tiempo',
    ],
    calculatedAt: new Date('2026-03-01'),
    createdAt: new Date('2025-03-01'),
    updatedAt: new Date('2026-03-01'),
  },
  nextPayment: {
    id: 'pay-013',
    contractId: 'contract-001',
    tenantId: 'tenant-001',
    amount: 650000,
    dueDate: new Date('2026-04-05'),
    status: PaymentStatus.PENDING,
    createdAt: new Date('2026-03-01'),
    updatedAt: new Date('2026-03-01'),
  },
  pendingAmount: 650000,
  recentEvents: [
    {
      id: 'evt-001',
      tenantId: 'tenant-001',
      eventType: EventType.PAYMENT_RECEIVED,
      title: 'Pago de Arriendo - Marzo 2026',
      description: 'Se registró el pago de $650.000 correspondiente a marzo 2026.',
      eventDate: new Date('2026-03-05'),
      createdAt: new Date('2026-03-05'),
    },
    {
      id: 'evt-002',
      tenantId: 'tenant-001',
      eventType: EventType.MAINTENANCE_COMPLETED,
      title: 'Reparación de Calefont',
      description: 'Se completó la reparación del calefont en baño principal.',
      eventDate: new Date('2026-02-20'),
      createdAt: new Date('2026-02-20'),
    },
    {
      id: 'evt-003',
      tenantId: 'tenant-001',
      eventType: EventType.UTILITY_READING,
      title: 'Lectura de Agua - Febrero',
      description: 'Lectura registrada: 145 m³. Consumo del periodo: 12 m³.',
      eventDate: new Date('2026-02-15'),
      createdAt: new Date('2026-02-15'),
    },
  ],
  upcomingEvents: [
    {
      id: 'evt-004',
      tenantId: 'tenant-001',
      eventType: EventType.INSPECTION_SCHEDULED,
      title: 'Inspección Semestral',
      description: 'Revisión programada del estado general del departamento.',
      eventDate: new Date('2026-04-15'),
      createdAt: new Date('2026-03-01'),
    },
    {
      id: 'evt-005',
      tenantId: 'tenant-001',
      eventType: EventType.CONTRACT_RENEWAL,
      title: 'Renovación de Contrato',
      description: 'Su contrato vence el 28 de febrero. Revise las condiciones de renovación.',
      eventDate: new Date('2027-01-15'),
      createdAt: new Date('2026-03-01'),
    },
  ],
  parkingInfo: {
    spotNumber: 'B-12',
    floor: -1,
    section: 'Sector B',
  },
  alerts: [
    {
      type: 'INFO',
      message: 'El próximo corte de agua programado es el 20 de marzo de 08:00 a 14:00 hrs.',
    },
    {
      type: 'WARNING',
      message: 'Su pago de abril vence en 26 días.',
    },
  ],
};
