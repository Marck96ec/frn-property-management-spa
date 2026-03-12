import { Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MenuItem } from '@shared/models/menu-item.model';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  menuItems = input.required<MenuItem[]>();
  brandTitle = input<string>('PropTech');
  isCollapsed = input<boolean>(false);
  isMobileOpen = input<boolean>(false);

  toggleRequested = output<void>();
  mobileCloseRequested = output<void>();

  onToggle(): void {
    this.toggleRequested.emit();
  }

  onCloseMobile(): void {
    this.mobileCloseRequested.emit();
  }

  onNavItemClicked(): void {
    this.mobileCloseRequested.emit();
  }
}
