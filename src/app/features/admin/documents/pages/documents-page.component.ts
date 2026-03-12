import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-documents-page',
  standalone: true,
  templateUrl: './documents-page.component.html',
  styleUrl: './documents-page.component.scss',
})
export class AdminDocumentsPageComponent {
  readonly categories = [
    { icon: '📄', title: 'Contratos', description: 'Contratos de arriendo vigentes y finalizados', count: 4 },
    { icon: '🧾', title: 'Boletas de Cobro', description: 'Comprobantes de pago emitidos', count: 48 },
    { icon: '⚡', title: 'Boletas de Servicios', description: 'Facturas de servicios básicos', count: 120 },
    { icon: '📋', title: 'Reglamentos', description: 'Reglamento interno y normas de convivencia', count: 3 },
    { icon: '🔑', title: 'Actas de Entrega', description: 'Inventarios de entrega de departamentos', count: 4 },
    { icon: '📊', title: 'Informes', description: 'Reportes de gestión generados', count: 12 },
  ];
}
