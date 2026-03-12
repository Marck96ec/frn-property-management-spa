import { Component, inject, OnInit, signal } from '@angular/core';
import { TimelineApiService } from '@data-access/api/timeline-api.service';
import { AuthService } from '@core/auth/services/auth.service';
import { TimelineEvent } from '@domain/entities/timeline-event.model';
import { formatDate } from '@shared/utils/format.utils';

@Component({
  selector: 'app-timeline-page',
  standalone: true,
  templateUrl: './timeline-page.component.html',
  styleUrl: './timeline-page.component.scss',
})
export class TimelinePageComponent implements OnInit {
  private readonly timelineApi = inject(TimelineApiService);
  private readonly authService = inject(AuthService);

  recentEvents = signal<TimelineEvent[]>([]);
  upcomingEvents = signal<TimelineEvent[]>([]);
  isLoading = signal(true);

  readonly formatDate = formatDate;

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (!user) return;

    this.timelineApi.getRecentEvents(user.id, 20).subscribe({
      next: (res) => {
        if (res.success && res.data) this.recentEvents.set(res.data);
      },
      complete: () => this.isLoading.set(false),
    });

    this.timelineApi.getUpcomingEvents(user.id, 10).subscribe({
      next: (res) => {
        if (res.success && res.data) this.upcomingEvents.set(res.data);
      },
    });
  }

  getEventIcon(eventType: string): string {
    const icons: Record<string, string> = {
      PAYMENT_RECEIVED: '💰',
      MAINTENANCE_REQUESTED: '🔧',
      MAINTENANCE_COMPLETED: '✅',
      CONTRACT_SIGNED: '📝',
      LEASE_STARTED: '🏠',
      PAYMENT_OVERDUE: '⚠️',
      UTILITY_READING: '📊',
      INSPECTION_SCHEDULED: '🔍',
      CONTRACT_RENEWAL: '🔄',
      CONTRACT_TERMINATED: '❌',
    };
    return icons[eventType] ?? '📌';
  }
}
