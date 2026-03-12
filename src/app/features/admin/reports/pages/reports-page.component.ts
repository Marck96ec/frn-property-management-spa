import { Component } from '@angular/core';
import { formatCurrency } from '@shared/utils/format.utils';

@Component({
  selector: 'app-admin-reports-page',
  standalone: true,
  templateUrl: './reports-page.component.html',
  styleUrl: './reports-page.component.scss',
})
export class AdminReportsPageComponent {
  readonly formatCurrency = formatCurrency;

  readonly kpis = [
    { icon: '🏢', label: 'Tasa ocupación', value: '90.4%' },
    { icon: '💰', label: 'Ingresos mes', value: formatCurrency(3000000) },
    { icon: '📊', label: 'Morosidad', value: '2.1%' },
    { icon: '⭐', label: 'Score promedio', value: '80.5' },
    { icon: '🛠️', label: 'Mantenciones abiertas', value: '3' },
    { icon: '📄', label: 'Contratos por renovar', value: '1' },
  ];
}
