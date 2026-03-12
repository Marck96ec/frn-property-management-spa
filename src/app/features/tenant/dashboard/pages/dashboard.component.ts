import { Component, inject, OnInit, signal } from '@angular/core';
import { TenantApiService } from '@data-access/api/tenant-api.service';
import { AuthService } from '@core/auth/services/auth.service';
import { DashboardSummary, DashboardTenantInfo } from '@domain/dtos/dashboard-summary.dto';
import { TenantScoreWidgetComponent } from '../widgets/tenant-score-widget/tenant-score-widget.component';
import { NextPaymentWidgetComponent } from '../widgets/next-payment-widget/next-payment-widget.component';
import { PendingBalanceWidgetComponent } from '../widgets/pending-balance-widget/pending-balance-widget.component';
import { ParkingWidgetComponent } from '../widgets/parking-widget/parking-widget.component';
import { QuickActionsWidgetComponent } from '../widgets/quick-actions-widget/quick-actions-widget.component';
import { RecentTimelineWidgetComponent } from '../widgets/recent-timeline-widget/recent-timeline-widget.component';
import { UpcomingEventsWidgetComponent } from '../widgets/upcoming-events-widget/upcoming-events-widget.component';
import { AlertsWidgetComponent } from '../widgets/alerts-widget/alerts-widget.component';
import { HomeTipsWidgetComponent } from '../widgets/home-tips-widget/home-tips-widget.component';

@Component({
  selector: 'app-tenant-dashboard',
  standalone: true,
  imports: [
    TenantScoreWidgetComponent,
    NextPaymentWidgetComponent,
    PendingBalanceWidgetComponent,
    ParkingWidgetComponent,
    QuickActionsWidgetComponent,
    RecentTimelineWidgetComponent,
    UpcomingEventsWidgetComponent,
    AlertsWidgetComponent,
    HomeTipsWidgetComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class TenantDashboardComponent implements OnInit {
  private readonly tenantApiService = inject(TenantApiService);
  private readonly authService = inject(AuthService);

  dashboard = signal<DashboardSummary | null>(null);
  isLoading = signal(true);

  ngOnInit(): void {
    this.loadDashboard();
  }

  getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return 'Buenos días';
    if (hour < 19) return 'Buenas tardes';
    return 'Buenas noches';
  }

  getInitials(tenant: DashboardTenantInfo): string {
    return `${tenant.firstName.charAt(0)}${tenant.lastName.charAt(0)}`;
  }

  retryLoad(): void {
    this.loadDashboard();
  }

  private loadDashboard(): void {
    const user = this.authService.getCurrentUser();
    if (!user) return;

    this.isLoading.set(true);

    this.tenantApiService.getDashboardSummary(user.id).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.dashboard.set(response.data);
        }
      },
      error: (error) => {
        console.error('Error loading dashboard:', error);
        this.isLoading.set(false);
      },
      complete: () => {
        this.isLoading.set(false);
      },
    });
  }
}
