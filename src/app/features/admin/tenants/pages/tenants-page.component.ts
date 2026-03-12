import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-tenants-page',
  standalone: true,
  templateUrl: './tenants-page.component.html',
  styleUrl: './tenants-page.component.scss',
})
export class AdminTenantsPageComponent {
  readonly tenants = [
    { id: 't-001', name: 'María González', email: 'maria.gonzalez@demo.com', phone: '+56 9 1234 5678', unit: '501', building: 'Torre Alerce', score: 87, scoreLevel: 'GOOD' },
    { id: 't-002', name: 'Pedro Soto', email: 'pedro.soto@demo.com', phone: '+56 9 2345 6789', unit: '302', building: 'Torre Alerce', score: 92, scoreLevel: 'EXCELLENT' },
    { id: 't-003', name: 'Ana Morales', email: 'ana.morales@demo.com', phone: '+56 9 3456 7890', unit: '601', building: 'Los Robles', score: 65, scoreLevel: 'FAIR' },
    { id: 't-004', name: 'Luis Herrera', email: 'luis.herrera@demo.com', phone: '+56 9 4567 8901', unit: '204', building: 'Los Robles', score: 78, scoreLevel: 'GOOD' },
  ];

  getScoreClass(level: string): string {
    const map: Record<string, string> = {
      EXCELLENT: 'status-badge--active',
      GOOD: 'status-badge--available',
      FAIR: 'status-badge--pending',
      UNDER_OBSERVATION: 'status-badge--overdue',
      AT_RISK: 'status-badge--cancelled',
    };
    return map[level] ?? '';
  }

  getScoreLabel(level: string): string {
    const map: Record<string, string> = {
      EXCELLENT: 'Excelente', GOOD: 'Bueno', FAIR: 'Regular',
      UNDER_OBSERVATION: 'En observación', AT_RISK: 'En riesgo',
    };
    return map[level] ?? level;
  }
}
