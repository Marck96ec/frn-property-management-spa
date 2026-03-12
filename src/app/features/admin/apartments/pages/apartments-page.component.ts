import { Component } from '@angular/core';
import { formatCurrency } from '@shared/utils/format.utils';

@Component({
  selector: 'app-admin-apartments-page',
  standalone: true,
  templateUrl: './apartments-page.component.html',
  styleUrl: './apartments-page.component.scss',
})
export class AdminApartmentsPageComponent {
  readonly formatCurrency = formatCurrency;

  readonly apartments = [
    { id: 'apt-001', unit: '501', building: 'Torre Alerce', floor: 5, bedrooms: 2, bathrooms: 1, sqm: 65, rent: 650000, status: 'OCCUPIED' },
    { id: 'apt-002', unit: '302', building: 'Torre Alerce', floor: 3, bedrooms: 3, bathrooms: 2, sqm: 85, rent: 850000, status: 'OCCUPIED' },
    { id: 'apt-003', unit: '801', building: 'Torre Alerce', floor: 8, bedrooms: 1, bathrooms: 1, sqm: 45, rent: 450000, status: 'AVAILABLE' },
    { id: 'apt-004', unit: '204', building: 'Los Robles', floor: 2, bedrooms: 2, bathrooms: 1, sqm: 60, rent: 580000, status: 'MAINTENANCE' },
    { id: 'apt-005', unit: '601', building: 'Los Robles', floor: 6, bedrooms: 3, bathrooms: 2, sqm: 90, rent: 920000, status: 'OCCUPIED' },
  ];

  getStatusClass(status: string): string {
    const map: Record<string, string> = { OCCUPIED: 'status-badge--occupied', AVAILABLE: 'status-badge--available', MAINTENANCE: 'status-badge--maintenance' };
    return map[status] ?? '';
  }

  getStatusLabel(status: string): string {
    const map: Record<string, string> = { OCCUPIED: 'Ocupado', AVAILABLE: 'Disponible', MAINTENANCE: 'Mantenimiento' };
    return map[status] ?? status;
  }
}
