import { Component, input } from '@angular/core';
import { DashboardAlert } from '@domain/dtos/dashboard-summary.dto';

const ALERT_ICON_MAP: Record<string, string> = {
  INFO: 'ℹ️',
  WARNING: '⚠️',
  ERROR: '🛑',
};

@Component({
  selector: 'app-alerts-widget',
  standalone: true,
  templateUrl: './alerts-widget.component.html',
  styleUrl: './alerts-widget.component.scss',
})
export class AlertsWidgetComponent {
  alerts = input.required<DashboardAlert[]>();

  getAlertClass(type: DashboardAlert['type']): string {
    return `alert-banner--${type.toLowerCase()}`;
  }

  getAlertIcon(type: DashboardAlert['type']): string {
    return ALERT_ICON_MAP[type] ?? 'ℹ️';
  }
}
