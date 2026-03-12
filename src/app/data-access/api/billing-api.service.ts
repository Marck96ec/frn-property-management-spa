import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../../core/models/api-response.model';
import { Payment } from '../../domain/entities/payment.model';

@Injectable({
  providedIn: 'root'
})
export class BillingApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/billing`;

  getPendingPayments(tenantId: string): Observable<ApiResponse<Payment[]>> {
    return this.http.get<ApiResponse<Payment[]>>(
      `${this.baseUrl}/tenant/${tenantId}/pending`
    );
  }

  getPaymentHistory(
    tenantId: string,
    startDate?: Date,
    endDate?: Date
  ): Observable<ApiResponse<Payment[]>> {
    let params = new HttpParams();
    if (startDate) {
      params = params.set('startDate', startDate.toISOString());
    }
    if (endDate) {
      params = params.set('endDate', endDate.toISOString());
    }

    return this.http.get<ApiResponse<Payment[]>>(
      `${this.baseUrl}/tenant/${tenantId}/history`,
      { params }
    );
  }

  getPaymentById(paymentId: string): Observable<ApiResponse<Payment>> {
    return this.http.get<ApiResponse<Payment>>(
      `${this.baseUrl}/payments/${paymentId}`
    );
  }

  downloadReceipt(paymentId: string): Observable<Blob> {
    return this.http.get(
      `${this.baseUrl}/payments/${paymentId}/receipt`,
      { responseType: 'blob' }
    );
  }

  getTotalPendingAmount(tenantId: string): Observable<ApiResponse<number>> {
    return this.http.get<ApiResponse<number>>(
      `${this.baseUrl}/tenant/${tenantId}/pending-amount`
    );
  }
}
