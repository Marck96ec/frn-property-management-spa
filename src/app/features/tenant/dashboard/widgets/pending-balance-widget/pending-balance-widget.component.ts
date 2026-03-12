import { Component, input, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Payment } from '@domain/entities/payment.model';
import { DashboardContractInfo } from '@domain/dtos/dashboard-summary.dto';
import { formatCurrency, formatDate } from '@shared/utils/format.utils';

@Component({
  selector: 'app-pending-balance-widget',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './pending-balance-widget.component.html',
  styleUrl: './pending-balance-widget.component.scss',
})
export class PendingBalanceWidgetComponent {
  pendingAmount = input.required<number>();
  nextPayment = input<Payment>();
  contract = input<DashboardContractInfo>();

  protected readonly formatCurrency = formatCurrency;
  protected readonly formatDate = formatDate;

  isUpToDate = computed(() => this.pendingAmount() === 0);
}
