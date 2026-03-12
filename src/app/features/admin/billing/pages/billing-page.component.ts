import { Component } from '@angular/core';
import { formatCurrency, formatDate } from '@shared/utils/format.utils';

@Component({
  selector: 'app-admin-billing-page',
  standalone: true,
  templateUrl: './billing-page.component.html',
  styleUrl: './billing-page.component.scss',
})
export class AdminBillingPageComponent {
  readonly formatCurrency = formatCurrency;
  readonly formatDate = formatDate;

  readonly payments = [
    { id: 'p-001', tenant: 'María González', unit: '501', amount: 650000, dueDate: '2026-03-05', status: 'PENDING' },
    { id: 'p-002', tenant: 'Pedro Soto', unit: '302', amount: 850000, dueDate: '2026-03-05', status: 'PAID', paidDate: '2026-03-03' },
    { id: 'p-003', tenant: 'Ana Morales', unit: '601', amount: 920000, dueDate: '2026-02-05', status: 'OVERDUE' },
    { id: 'p-004', tenant: 'Luis Herrera', unit: '204', amount: 580000, dueDate: '2026-03-05', status: 'PAID', paidDate: '2026-03-01' },
  ];

  readonly totalPending = 1570000;
  readonly totalCollected = 1430000;

  getStatusClass(status: string): string {
    const map: Record<string, string> = { PAID: 'status-badge--paid', PENDING: 'status-badge--pending', OVERDUE: 'status-badge--overdue' };
    return map[status] ?? '';
  }

  getStatusLabel(status: string): string {
    const map: Record<string, string> = { PAID: 'Pagado', PENDING: 'Pendiente', OVERDUE: 'Vencido' };
    return map[status] ?? status;
  }
}
