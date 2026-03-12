import { Component, inject, OnInit, signal } from '@angular/core';
import { UtilityApiService } from '@data-access/api/utility-api.service';
import { AuthService } from '@core/auth/services/auth.service';
import { UtilityBill } from '@domain/entities/utility-bill.model';
import { formatCurrency, formatDate } from '@shared/utils/format.utils';

@Component({
  selector: 'app-utilities-page',
  standalone: true,
  templateUrl: './utilities-page.component.html',
  styleUrl: './utilities-page.component.scss',
})
export class UtilitiesPageComponent implements OnInit {
  private readonly utilityApi = inject(UtilityApiService);
  private readonly authService = inject(AuthService);

  currentUtilities = signal<UtilityBill[]>([]);
  utilityHistory = signal<UtilityBill[]>([]);
  isLoading = signal(true);

  readonly formatCurrency = formatCurrency;
  readonly formatDate = formatDate;

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (!user) return;

    this.utilityApi.getCurrentUtilities(user.id).subscribe({
      next: (res) => {
        if (res.success && res.data) this.currentUtilities.set(res.data);
      },
      complete: () => this.isLoading.set(false),
    });

    this.utilityApi.getUtilityHistory(user.id).subscribe({
      next: (res) => {
        if (res.success && res.data) this.utilityHistory.set(res.data);
      },
    });
  }

  getUtilityIcon(type: string): string {
    const icons: Record<string, string> = {
      WATER: '💧', ELECTRICITY: '⚡', GAS: '🔥', INTERNET: '🌐',
    };
    return icons[type] ?? '📦';
  }

  getUtilityLabel(type: string): string {
    const labels: Record<string, string> = {
      WATER: 'Agua', ELECTRICITY: 'Electricidad', GAS: 'Gas', INTERNET: 'Internet',
    };
    return labels[type] ?? type;
  }
}
