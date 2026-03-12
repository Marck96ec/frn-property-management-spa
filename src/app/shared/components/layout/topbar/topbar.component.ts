import { Component, input, output } from '@angular/core';
import { CurrentUser } from '@core/auth/models/current-user.model';

@Component({
  selector: 'app-topbar',
  standalone: true,
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.scss',
})
export class TopbarComponent {
  user = input<CurrentUser | null>(null);
  roleLabel = input<string>('');

  sidebarToggleRequested = output<void>();
  logoutRequested = output<void>();

  onToggleSidebar(): void {
    this.sidebarToggleRequested.emit();
  }

  onLogout(): void {
    this.logoutRequested.emit();
  }

  getUserInitials(): string {
    const currentUser = this.user();
    if (!currentUser) return '';
    return `${currentUser.firstName.charAt(0)}${currentUser.lastName.charAt(0)}`;
  }
}
