import { Component } from '@angular/core';

@Component({
  selector: 'app-documents-page',
  standalone: true,
  templateUrl: './documents-page.component.html',
  styleUrl: './documents-page.component.scss',
})
export class DocumentsPageComponent {
  readonly documentCategories = [
    { icon: '📄', title: 'Contrato de Arriendo', description: 'Documento de contrato vigente y anexos', count: 1 },
    { icon: '🧾', title: 'Boletas de Pago', description: 'Comprobantes de pagos de arriendo', count: 4 },
    { icon: '⚡', title: 'Boletas de Servicios', description: 'Boletas de agua, luz, gas e internet', count: 8 },
    { icon: '🛠️', title: 'Solicitudes de Mantenimiento', description: 'Registros de solicitudes realizadas', count: 3 },
    { icon: '📋', title: 'Reglamento Interno', description: 'Normas de convivencia del edificio', count: 1 },
    { icon: '🔑', title: 'Acta de Entrega', description: 'Inventario y estado del departamento', count: 1 },
  ];
}
