import { TimelineEvent } from '@domain/entities/timeline-event.model';
import { EventType } from '@domain/enums/event-type.enum';

export const MOCK_RECENT_EVENTS: TimelineEvent[] = [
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
  {
    id: 'evt-006',
    tenantId: 'tenant-001',
    eventType: EventType.PAYMENT_RECEIVED,
    title: 'Pago de Arriendo - Febrero 2026',
    description: 'Se registró el pago de $650.000 correspondiente a febrero 2026.',
    eventDate: new Date('2026-02-05'),
    createdAt: new Date('2026-02-05'),
  },
  {
    id: 'evt-007',
    tenantId: 'tenant-001',
    eventType: EventType.MAINTENANCE_REQUESTED,
    title: 'Solicitud: Reparación de Calefont',
    description: 'Se creó solicitud de reparación para el calefont del baño principal.',
    eventDate: new Date('2026-02-10'),
    createdAt: new Date('2026-02-10'),
  },
];

export const MOCK_UPCOMING_EVENTS: TimelineEvent[] = [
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
    description: 'Su contrato vence el 28 de febrero de 2027. Revise las condiciones de renovación.',
    eventDate: new Date('2027-01-15'),
    createdAt: new Date('2026-03-01'),
  },
];
