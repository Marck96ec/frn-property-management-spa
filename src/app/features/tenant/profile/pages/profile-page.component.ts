import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TenantApiService } from '@data-access/api/tenant-api.service';
import { AuthService } from '@core/auth/services/auth.service';
import { NotificationService } from '@core/services/notification.service';
import { Tenant } from '@domain/entities/tenant.model';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './profile-page.component.html',
  styleUrl: './profile-page.component.scss',
})
export class ProfilePageComponent implements OnInit {
  private readonly tenantApi = inject(TenantApiService);
  private readonly authService = inject(AuthService);
  private readonly notification = inject(NotificationService);

  profile = signal<Tenant | null>(null);
  isLoading = signal(true);

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (!user) return;

    this.tenantApi.getTenantProfile(user.id).subscribe({
      next: (res) => {
        if (res.success && res.data) this.profile.set(res.data);
      },
      complete: () => this.isLoading.set(false),
    });
  }

  onSave(): void {
    this.notification.showSuccess('Perfil actualizado correctamente');
  }
}
