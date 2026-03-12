import { Component, inject, OnInit, signal } from '@angular/core';
import { MaintenanceApiService } from '@data-access/api/maintenance-api.service';
import { AuthService } from '@core/auth/services/auth.service';
import { MaintenanceRequest } from '@domain/entities/maintenance-request.model';
import { formatDate } from '@shared/utils/format.utils';

@Component({
  selector: 'app-support-page',
  standalone: true,
  templateUrl: './support-page.component.html',
  styleUrl: './support-page.component.scss',
})
export class SupportPageComponent implements OnInit {
  private readonly maintenanceApi = inject(MaintenanceApiService);
  private readonly authService = inject(AuthService);

  requests = signal<MaintenanceRequest[]>([]);
  isLoading = signal(true);

  readonly formatDate = formatDate;

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (!user) return;

    this.maintenanceApi.getMyRequests(user.id).subscribe({
      next: (res) => {
        if (res.success && res.data) this.requests.set(res.data);
      },
      complete: () => this.isLoading.set(false),
    });
  }

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      PENDING: 'status-badge--pending',
      IN_PROGRESS: 'status-badge--in-progress',
      RESOLVED: 'status-badge--resolved',
      CANCELLED: 'status-badge--cancelled',
      ON_HOLD: 'status-badge--pending',
    };
    return map[status] ?? 'status-badge--info';
  }

  getStatusLabel(status: string): string {
    const map: Record<string, string> = {
      PENDING: 'Pendiente',
      IN_PROGRESS: 'En progreso',
      RESOLVED: 'Resuelto',
      CANCELLED: 'Cancelado',
      ON_HOLD: 'En espera',
    };
    return map[status] ?? status;
  }

  getPriorityClass(priority: string): string {
    const map: Record<string, string> = {
      LOW: 'priority--low',
      MEDIUM: 'priority--medium',
      HIGH: 'priority--high',
      URGENT: 'priority--urgent',
    };
    return map[priority] ?? '';
  }

  getPriorityLabel(priority: string): string {
    const map: Record<string, string> = {
      LOW: 'Baja', MEDIUM: 'Media', HIGH: 'Alta', URGENT: 'Urgente',
    };
    return map[priority] ?? priority;
  }

  getCategoryLabel(category: string): string {
    const map: Record<string, string> = {
      PLUMBING: 'Gasfitería',
      ELECTRICAL: 'Electricidad',
      APPLIANCES: 'Electrodomésticos',
      HEATING: 'Calefacción',
      KEYS: 'Llaves',
      OTHER: 'Otro',
    };
    return map[category] ?? category;
  }
}
