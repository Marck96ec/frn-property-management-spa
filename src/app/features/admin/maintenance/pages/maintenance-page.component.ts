import { Component } from '@angular/core';
import { formatDate } from '@shared/utils/format.utils';

@Component({
  selector: 'app-admin-maintenance-page',
  standalone: true,
  templateUrl: './maintenance-page.component.html',
  styleUrl: './maintenance-page.component.scss',
})
export class AdminMaintenancePageComponent {
  readonly formatDate = formatDate;

  readonly requests = [
    { id: 'm-001', tenant: 'María González', unit: '501', title: 'Filtración baño', category: 'PLUMBING', priority: 'HIGH', status: 'IN_PROGRESS', date: '2026-02-20' },
    { id: 'm-002', tenant: 'Pedro Soto', unit: '302', title: 'Refrigerador no enfría', category: 'APPLIANCES', priority: 'MEDIUM', status: 'RESOLVED', date: '2026-02-15' },
    { id: 'm-003', tenant: 'Ana Morales', unit: '601', title: 'Enchufe suelto cocina', category: 'ELECTRICAL', priority: 'LOW', status: 'PENDING', date: '2026-03-08' },
    { id: 'm-004', tenant: 'Luis Herrera', unit: '204', title: 'Calefont con falla', category: 'HEATING', priority: 'URGENT', status: 'IN_PROGRESS', date: '2026-03-09' },
  ];

  getStatusClass(status: string): string {
    const map: Record<string, string> = { PENDING: 'status-badge--pending', IN_PROGRESS: 'status-badge--in-progress', RESOLVED: 'status-badge--resolved', CANCELLED: 'status-badge--cancelled' };
    return map[status] ?? '';
  }

  getStatusLabel(status: string): string {
    const map: Record<string, string> = { PENDING: 'Pendiente', IN_PROGRESS: 'En progreso', RESOLVED: 'Resuelto', CANCELLED: 'Cancelado' };
    return map[status] ?? status;
  }

  getPriorityLabel(priority: string): string {
    const map: Record<string, string> = { LOW: 'Baja', MEDIUM: 'Media', HIGH: 'Alta', URGENT: 'Urgente' };
    return map[priority] ?? priority;
  }

  getCategoryLabel(category: string): string {
    const map: Record<string, string> = { PLUMBING: 'Gasfitería', ELECTRICAL: 'Electricidad', APPLIANCES: 'Electrodomésticos', HEATING: 'Calefacción', KEYS: 'Llaves', OTHER: 'Otro' };
    return map[category] ?? category;
  }
}
