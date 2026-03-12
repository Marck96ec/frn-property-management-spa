import { Component, inject, OnInit, signal } from '@angular/core';
import { BillingApiService } from '@data-access/api/billing-api.service';
import { AuthService } from '@core/auth/services/auth.service';
import { Payment } from '@domain/entities/payment.model';
import { formatCurrency, formatDate } from '@shared/utils/format.utils';

@Component({
  selector: 'app-account-status-page',
  standalone: true,
  templateUrl: './account-status-page.component.html',
  styleUrl: './account-status-page.component.scss',
})
export class AccountStatusPageComponent implements OnInit {
  private readonly billingApi = inject(BillingApiService);
  private readonly authService = inject(AuthService);

  pendingPayments = signal<Payment[]>([]);
  paymentHistory = signal<Payment[]>([]);
  totalPending = signal(0);
  isLoading = signal(true);

  readonly formatCurrency = formatCurrency;
  readonly formatDate = formatDate;

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (!user) return;

    this.billingApi.getPendingPayments(user.id).subscribe({
      next: (res) => {
        if (res.success && res.data) this.pendingPayments.set(res.data);
      },
      complete: () => this.isLoading.set(false),
    });

    this.billingApi.getPaymentHistory(user.id).subscribe({
      next: (res) => {
        if (res.success && res.data) this.paymentHistory.set(res.data);
      },
    });

    this.billingApi.getTotalPendingAmount(user.id).subscribe({
      next: (res) => {
        if (res.success && res.data !== undefined) this.totalPending.set(res.data);
      },
    });
  }

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      PAID: 'status-badge--paid',
      PENDING: 'status-badge--pending',
      OVERDUE: 'status-badge--overdue',
      PARTIALLY_PAID: 'status-badge--pending',
      CANCELLED: 'status-badge--cancelled',
    };
    return map[status] ?? 'status-badge--info';
  }

  getStatusLabel(status: string): string {
    const map: Record<string, string> = {
      PAID: 'Pagado',
      PENDING: 'Pendiente',
      OVERDUE: 'Vencido',
      PARTIALLY_PAID: 'Pago parcial',
      CANCELLED: 'Cancelado',
    };
    return map[status] ?? status;
  }
}
