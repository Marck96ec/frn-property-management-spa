import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="admin-dashboard">
      <h1>Dashboard Administrativo</h1>
      <p>Panel de administración - En construcción</p>
    </div>
  `,
  styles: [`
    .admin-dashboard {
      padding: 2rem;
    }
    h1 {
      font-size: 2rem;
      margin-bottom: 1rem;
    }
  `]
})
export class AdminDashboardComponent {
}
