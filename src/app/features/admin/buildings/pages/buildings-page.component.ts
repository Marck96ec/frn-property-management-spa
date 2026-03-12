import { Component } from '@angular/core';
import { formatCurrency } from '@shared/utils/format.utils';

@Component({
  selector: 'app-admin-buildings-page',
  standalone: true,
  templateUrl: './buildings-page.component.html',
  styleUrl: './buildings-page.component.scss',
})
export class AdminBuildingsPageComponent {
  readonly formatCurrency = formatCurrency;

  readonly buildings = [
    { id: 'bld-001', name: 'Torre Alerce', address: 'Av. Providencia 1234, Santiago', totalFloors: 12, totalUnits: 48, occupancy: 42, imageUrl: '' },
    { id: 'bld-002', name: 'Edificio Los Robles', address: 'Calle Nueva 567, Las Condes', totalFloors: 8, totalUnits: 32, occupancy: 28, imageUrl: '' },
    { id: 'bld-003', name: 'Condominio Vista Park', address: 'Los Leones 890, Providencia', totalFloors: 6, totalUnits: 24, occupancy: 24, imageUrl: '' },
  ];

  getOccupancyPercent(building: { occupancy: number; totalUnits: number }): number {
    return Math.round((building.occupancy / building.totalUnits) * 100);
  }
}
