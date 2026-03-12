import { Component } from '@angular/core';
import { formatCurrency } from '@shared/utils/format.utils';

@Component({
  selector: 'app-admin-utilities-page',
  standalone: true,
  templateUrl: './utilities-page.component.html',
  styleUrl: './utilities-page.component.scss',
})
export class AdminUtilitiesPageComponent {
  readonly formatCurrency = formatCurrency;

  readonly summary = [
    { type: 'WATER', icon: '💧', label: 'Agua', total: 485000, pending: 120000, units: 94 },
    { type: 'ELECTRICITY', icon: '⚡', label: 'Electricidad', total: 1250000, pending: 340000, units: 94 },
    { type: 'GAS', icon: '🔥', label: 'Gas', total: 380000, pending: 95000, units: 72 },
    { type: 'INTERNET', icon: '🌐', label: 'Internet', total: 620000, pending: 0, units: 94 },
  ];
}
