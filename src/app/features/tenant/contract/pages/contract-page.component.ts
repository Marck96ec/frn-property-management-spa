import { Component, inject, OnInit, signal } from '@angular/core';
import { ContractApiService } from '@data-access/api/contract-api.service';
import { AuthService } from '@core/auth/services/auth.service';
import { LeaseContract } from '@domain/entities/lease-contract.model';
import { formatCurrency, formatDate } from '@shared/utils/format.utils';

@Component({
  selector: 'app-contract-page',
  standalone: true,
  templateUrl: './contract-page.component.html',
  styleUrl: './contract-page.component.scss',
})
export class ContractPageComponent implements OnInit {
  private readonly contractApi = inject(ContractApiService);
  private readonly authService = inject(AuthService);

  currentContract = signal<LeaseContract | null>(null);
  contractHistory = signal<LeaseContract[]>([]);
  isLoading = signal(true);

  readonly formatCurrency = formatCurrency;
  readonly formatDate = formatDate;

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (!user) return;

    this.contractApi.getContractByTenant(user.id).subscribe({
      next: (res) => {
        if (res.success && res.data) this.currentContract.set(res.data);
      },
      complete: () => this.isLoading.set(false),
    });

    this.contractApi.getContractHistory(user.id).subscribe({
      next: (res) => {
        if (res.success && res.data) this.contractHistory.set(res.data);
      },
    });
  }

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      ACTIVE: 'status-badge--active',
      EXPIRED: 'status-badge--expired',
      TERMINATED: 'status-badge--cancelled',
      PENDING_RENEWAL: 'status-badge--pending',
      DRAFT: 'status-badge--info',
    };
    return map[status] ?? 'status-badge--info';
  }

  getStatusLabel(status: string): string {
    const map: Record<string, string> = {
      ACTIVE: 'Activo',
      EXPIRED: 'Expirado',
      TERMINATED: 'Terminado',
      PENDING_RENEWAL: 'Pendiente de renovación',
      DRAFT: 'Borrador',
    };
    return map[status] ?? status;
  }
}
