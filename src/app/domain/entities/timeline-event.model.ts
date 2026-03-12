import { EventType } from '../enums/event-type.enum';

export interface TimelineEvent {
  id: string;
  tenantId: string;
  apartmentId?: string;
  contractId?: string;
  eventType: EventType;
  title: string;
  description: string;
  eventDate: Date;
  metadata?: Record<string, any>;
  createdAt: Date;
}
