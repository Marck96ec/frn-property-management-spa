import { Component } from '@angular/core';
import { formatCurrency, formatDate } from '@shared/utils/format.utils';

@Component({
  selector: 'app-admin-contracts-page',
  standalone: true,
  templateUrl: './contracts-page.component.html',
  styleUrl: './contracts-page.component.scss',
})
export class AdminContractsPageComponent {
  readonly formatCurrency = formatCurrency;
  readonly formatDate = formatDate;

  readonly contracts = [
    { id: 'c-001', tenant: 'María González', unit: '501', start: '2025-03-01', end: '2026-02-28', rent: 650000, status: 'ACTIVE' },
    { id: 'c-002', tenant: 'Pedro Soto', unit: '302', start: '2025-01-15', end: '2026-01-14', rent: 850000, status: 'ACTIVE' },
    { id: 'c-003', tenant: 'Ana Morales', unit: '601', start: '2024-06-01', end: '2025-05-31', rent: 920000, status: 'PENDING_RENEWAL' },
    { id: 'c-004', tenant: 'Luis Herrera', unit: '204', start: '2024-03-01', end: '2025-02-28', rent: 580000, status: 'EXPIRED' },
  ];

  getStatusClass(status: string): string {
    const map: Record<string, string> = { ACTIVE: 'status-badge--active', EXPIRED: 'status-badge--expired', PENDING_RENEWAL: 'status-badge--pending', TERMINATED: 'status-badge--cancelled' };
    return map[status] ?? 'status-badge--available';
  }

  getStatusLabel(status: string): string {
    const map: Record<string, string> = { ACTIVE: 'Activo', EXPIRED: 'Expirado', PENDING_RENEWAL: 'Por renovar', TERMINATED: 'Terminado' };
    return map[status] ?? status;
  }
}
