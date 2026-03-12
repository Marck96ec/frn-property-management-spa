import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../../core/models/api-response.model';
import { MaintenanceRequest } from '../../domain/entities/maintenance-request.model';
import { CreateMaintenanceRequest } from '../../domain/dtos/create-maintenance-request.dto';

@Injectable({
  providedIn: 'root'
})
export class MaintenanceApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/maintenance`;

  getMyRequests(tenantId: string): Observable<ApiResponse<MaintenanceRequest[]>> {
    return this.http.get<ApiResponse<MaintenanceRequest[]>>(
      `${this.baseUrl}/tenant/${tenantId}`
    );
  }

  getRequestById(requestId: string): Observable<ApiResponse<MaintenanceRequest>> {
    return this.http.get<ApiResponse<MaintenanceRequest>>(
      `${this.baseUrl}/${requestId}`
    );
  }

  createRequest(data: CreateMaintenanceRequest): Observable<ApiResponse<MaintenanceRequest>> {
    return this.http.post<ApiResponse<MaintenanceRequest>>(
      `${this.baseUrl}`,
      data
    );
  }

  updateRequest(
    requestId: string,
    data: Partial<MaintenanceRequest>
  ): Observable<ApiResponse<MaintenanceRequest>> {
    return this.http.put<ApiResponse<MaintenanceRequest>>(
      `${this.baseUrl}/${requestId}`,
      data
    );
  }

  cancelRequest(requestId: string): Observable<ApiResponse<void>> {
    return this.http.patch<ApiResponse<void>>(
      `${this.baseUrl}/${requestId}/cancel`,
      {}
    );
  }
}
