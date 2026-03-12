import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from '@core/auth/services/auth.service';
import { SidebarComponent } from '@shared/components/layout/sidebar/sidebar.component';
import { TopbarComponent } from '@shared/components/layout/topbar/topbar.component';
import { MenuItem } from '@shared/models/menu-item.model';

@Component({
  selector: 'app-tenant-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, TopbarComponent],
  templateUrl: './tenant-layout.component.html',
  styleUrl: './tenant-layout.component.scss',
})
export class TenantLayoutComponent {
  private readonly authService = inject(AuthService);

  readonly currentUser = this.authService.currentUser;
  readonly isSidebarCollapsed = signal(false);
  readonly isMobileSidebarOpen = signal(false);

  readonly menuItems: MenuItem[] = [
    { label: 'Dashboard', icon: '🏠', route: '/tenant/dashboard' },
    { label: 'Mi Contrato', icon: '📄', route: '/tenant/contract' },
    { label: 'Estado de Cuenta', icon: '💰', route: '/tenant/account-status' },
    { label: 'Servicios Básicos', icon: '⚡', route: '/tenant/utilities' },
    { label: 'Mi Parqueadero', icon: '🚗', route: '/tenant/parking' },
    { label: 'Historial y Eventos', icon: '📅', route: '/tenant/timeline' },
    { label: 'Soporte', icon: '🛠️', route: '/tenant/support' },
    { label: 'Asistente del Hogar', icon: '💡', route: '/tenant/home-assistant' },
    { label: 'Documentos', icon: '📁', route: '/tenant/documents' },
    { label: 'Mi Perfil', icon: '👤', route: '/tenant/profile' },
  ];

  toggleSidebar(): void {
    this.isSidebarCollapsed.update((collapsed) => !collapsed);
  }

  openMobileSidebar(): void {
    this.isMobileSidebarOpen.set(true);
  }

  closeMobileSidebar(): void {
    this.isMobileSidebarOpen.set(false);
  }

  logout(): void {
    this.authService.logout();
  }
}
