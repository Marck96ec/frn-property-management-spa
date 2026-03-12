import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-parking-page',
  standalone: true,
  templateUrl: './parking-page.component.html',
  styleUrl: './parking-page.component.scss',
})
export class AdminParkingPageComponent {
  readonly parkingSpots = [
    { id: 'ps-001', spot: 'B-12', floor: -1, section: 'B', type: 'FIXED', tenant: 'María González', unit: '501' },
    { id: 'ps-002', spot: 'A-05', floor: -1, section: 'A', type: 'FIXED', tenant: 'Pedro Soto', unit: '302' },
    { id: 'ps-003', spot: 'C-03', floor: -2, section: 'C', type: 'FIXED', tenant: 'Ana Morales', unit: '601' },
    { id: 'ps-004', spot: 'V-01', floor: -1, section: 'V', type: 'VISITOR', tenant: null, unit: null },
    { id: 'ps-005', spot: 'V-02', floor: -1, section: 'V', type: 'VISITOR', tenant: null, unit: null },
    { id: 'ps-006', spot: 'V-03', floor: -1, section: 'V', type: 'VISITOR', tenant: 'Visita - Juan Pérez', unit: null },
  ];

  getTypeLabel(type: string): string {
    return type === 'FIXED' ? 'Fijo' : type === 'VISITOR' ? 'Visita' : type;
  }
}
