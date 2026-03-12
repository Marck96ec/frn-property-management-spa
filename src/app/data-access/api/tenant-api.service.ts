import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../../core/models/api-response.model';
import { DashboardSummary } from '../../domain/dtos/dashboard-summary.dto';
import { Tenant } from '../../domain/entities/tenant.model';

@Injectable({
  providedIn: 'root'
})
export class TenantApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/tenants`;

  getDashboardSummary(tenantId: string): Observable<ApiResponse<DashboardSummary>> {
    return this.http.get<ApiResponse<DashboardSummary>>(
      `${this.baseUrl}/${tenantId}/dashboard`
    );
  }

  getTenantProfile(tenantId: string): Observable<ApiResponse<Tenant>> {
    return this.http.get<ApiResponse<Tenant>>(
      `${this.baseUrl}/${tenantId}`
    );
  }

  updateTenantProfile(tenantId: string, data: Partial<Tenant>): Observable<ApiResponse<Tenant>> {
    return this.http.put<ApiResponse<Tenant>>(
      `${this.baseUrl}/${tenantId}`,
      data
    );
  }
}
