import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface QuickAction {
  label: string;
  icon: string;
  route: string;
  background: string;
}

@Component({
  selector: 'app-quick-actions-widget',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './quick-actions-widget.component.html',
  styleUrl: './quick-actions-widget.component.scss',
})
export class QuickActionsWidgetComponent {
  readonly actions: QuickAction[] = [
    { label: 'Mi Contrato',      icon: '📄', route: '/tenant/contract',       background: 'rgba(102, 126, 234, 0.12)' },
    { label: 'Servicios',         icon: '⚡',  route: '/tenant/utilities',      background: 'rgba(253, 203, 110, 0.18)' },
    { label: 'Soporte',           icon: '🛠️', route: '/tenant/support',        background: 'rgba(255, 107, 107, 0.12)' },
    { label: 'Mi Hogar',          icon: '💡', route: '/tenant/home-assistant', background: 'rgba(0, 206, 201, 0.12)' },
    { label: 'Documentos',        icon: '📁', route: '/tenant/documents',      background: 'rgba(162, 155, 254, 0.12)' },
    { label: 'Mi Perfil',         icon: '👤', route: '/tenant/profile',        background: 'rgba(108, 92, 231, 0.10)' },
  ];
}
