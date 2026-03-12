import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Payment } from '@domain/entities/payment.model';
import { formatCurrency, formatDate } from '@shared/utils/format.utils';

@Component({
  selector: 'app-next-payment-widget',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './next-payment-widget.component.html',
  styleUrl: './next-payment-widget.component.scss',
})
export class NextPaymentWidgetComponent {
  payment = input.required<Payment>();

  protected readonly formatCurrency = formatCurrency;
  protected readonly formatDate = formatDate;

  formatShortDate(date: Date | string): string {
    return new Intl.DateTimeFormat('es-CL', { day: 'numeric', month: 'short' }).format(new Date(date));
  }
}
