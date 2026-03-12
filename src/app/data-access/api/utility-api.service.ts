import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../../core/models/api-response.model';
import { UtilityBill } from '../../domain/entities/utility-bill.model';

@Injectable({
  providedIn: 'root'
})
export class UtilityApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/utilities`;

  getCurrentUtilities(tenantId: string): Observable<ApiResponse<UtilityBill[]>> {
    return this.http.get<ApiResponse<UtilityBill[]>>(
      `${this.baseUrl}/tenant/${tenantId}/current`
    );
  }

  getUtilityHistory(tenantId: string): Observable<ApiResponse<UtilityBill[]>> {
    return this.http.get<ApiResponse<UtilityBill[]>>(
      `${this.baseUrl}/tenant/${tenantId}/history`
    );
  }

  getUtilityById(utilityId: string): Observable<ApiResponse<UtilityBill>> {
    return this.http.get<ApiResponse<UtilityBill>>(
      `${this.baseUrl}/${utilityId}`
    );
  }

  downloadInvoice(utilityId: string): Observable<Blob> {
    return this.http.get(
      `${this.baseUrl}/${utilityId}/invoice`,
      { responseType: 'blob' }
    );
  }
}
