import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from '@core/auth/services/auth.service';
import { SidebarComponent } from '@shared/components/layout/sidebar/sidebar.component';
import { TopbarComponent } from '@shared/components/layout/topbar/topbar.component';
import { MenuItem } from '@shared/models/menu-item.model';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, TopbarComponent],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.scss',
})
export class AdminLayoutComponent {
  private readonly authService = inject(AuthService);

  readonly currentUser = this.authService.currentUser;
  readonly isSidebarCollapsed = signal(false);
  readonly isMobileSidebarOpen = signal(false);

  readonly menuItems: MenuItem[] = [
    { label: 'Dashboard', icon: '📊', route: '/admin/dashboard' },
    { label: 'Edificios', icon: '🏢', route: '/admin/buildings' },
    { label: 'Departamentos', icon: '🏠', route: '/admin/apartments' },
    { label: 'Arrendatarios', icon: '👥', route: '/admin/tenants' },
    { label: 'Contratos', icon: '📄', route: '/admin/contracts' },
    { label: 'Pagos', icon: '💰', route: '/admin/billing' },
    { label: 'Servicios', icon: '⚡', route: '/admin/utilities' },
    { label: 'Parqueaderos', icon: '🚗', route: '/admin/parking' },
    { label: 'Mantenimiento', icon: '🛠️', route: '/admin/maintenance' },
    { label: 'Documentos', icon: '📁', route: '/admin/documents' },
    { label: 'Reportes', icon: '📈', route: '/admin/reports' },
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
