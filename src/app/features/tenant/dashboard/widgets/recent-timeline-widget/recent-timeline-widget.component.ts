import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TimelineEvent } from '@domain/entities/timeline-event.model';
import { EventType } from '@domain/enums/event-type.enum';

const EVENT_ICON_MAP: Record<EventType, string> = {
  [EventType.CONTRACT_SIGNED]: '✍️',
  [EventType.LEASE_STARTED]: '🏠',
  [EventType.PAYMENT_RECEIVED]: '✅',
  [EventType.PAYMENT_OVERDUE]: '⚠️',
  [EventType.MAINTENANCE_REQUESTED]: '🛠️',
  [EventType.MAINTENANCE_COMPLETED]: '✅',
  [EventType.UTILITY_READING]: '📊',
  [EventType.INSPECTION_SCHEDULED]: '🔍',
  [EventType.CONTRACT_RENEWAL]: '🔄',
  [EventType.CONTRACT_TERMINATED]: '🚫',
};

@Component({
  selector: 'app-recent-timeline-widget',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './recent-timeline-widget.component.html',
  styleUrl: './recent-timeline-widget.component.scss',
})
export class RecentTimelineWidgetComponent {
  events = input.required<TimelineEvent[]>();

  getEventIcon(type: EventType): string {
    return EVENT_ICON_MAP[type] ?? '📌';
  }

  getRelativeDate(date: Date | string): string {
    const now = new Date();
    const eventDate = new Date(date);
    const diffMs = now.getTime() - eventDate.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Hoy';
    if (diffDays === 1) return 'Ayer';
    if (diffDays < 7) return `Hace ${diffDays} días`;
    if (diffDays < 30) return `Hace ${Math.floor(diffDays / 7)} sem`;
    return new Intl.DateTimeFormat('es-CL', { day: 'numeric', month: 'short' }).format(eventDate);
  }
}
