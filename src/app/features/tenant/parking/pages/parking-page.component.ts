import { Component, inject, OnInit, signal } from '@angular/core';
import { ParkingApiService, ParkingSummary } from '@data-access/api/parking-api.service';
import { AuthService } from '@core/auth/services/auth.service';
import { formatDate } from '@shared/utils/format.utils';

@Component({
  selector: 'app-parking-page',
  standalone: true,
  templateUrl: './parking-page.component.html',
  styleUrl: './parking-page.component.scss',
})
export class ParkingPageComponent implements OnInit {
  private readonly parkingApi = inject(ParkingApiService);
  private readonly authService = inject(AuthService);

  summary = signal<ParkingSummary | null>(null);
  isLoading = signal(true);

  readonly formatDate = formatDate;

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (!user) return;

    this.parkingApi.getParkingSummary(user.id).subscribe({
      next: (res) => {
        if (res.success && res.data) this.summary.set(res.data);
      },
      complete: () => this.isLoading.set(false),
    });
  }
}
