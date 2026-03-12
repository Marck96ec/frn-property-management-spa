import { Component, input } from '@angular/core';
import { TimelineEvent } from '@domain/entities/timeline-event.model';

@Component({
  selector: 'app-upcoming-events-widget',
  standalone: true,
  templateUrl: './upcoming-events-widget.component.html',
  styleUrl: './upcoming-events-widget.component.scss',
})
export class UpcomingEventsWidgetComponent {
  events = input.required<TimelineEvent[]>();

  getDay(date: Date | string): string {
    return new Date(date).getDate().toString();
  }

  getMonth(date: Date | string): string {
    return new Intl.DateTimeFormat('es-CL', { month: 'short' }).format(new Date(date));
  }
}
