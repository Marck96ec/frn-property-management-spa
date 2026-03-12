import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../../core/models/api-response.model';
import { LeaseContract } from '../../domain/entities/lease-contract.model';

@Injectable({
  providedIn: 'root'
})
export class ContractApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/contracts`;

  getContractByTenant(tenantId: string): Observable<ApiResponse<LeaseContract>> {
    return this.http.get<ApiResponse<LeaseContract>>(
      `${this.baseUrl}/tenant/${tenantId}/current`
    );
  }

  getContractHistory(tenantId: string): Observable<ApiResponse<LeaseContract[]>> {
    return this.http.get<ApiResponse<LeaseContract[]>>(
      `${this.baseUrl}/tenant/${tenantId}/history`
    );
  }

  getContractById(contractId: string): Observable<ApiResponse<LeaseContract>> {
    return this.http.get<ApiResponse<LeaseContract>>(
      `${this.baseUrl}/${contractId}`
    );
  }

  downloadContract(contractId: string): Observable<Blob> {
    return this.http.get(
      `${this.baseUrl}/${contractId}/download`,
      { responseType: 'blob' }
    );
  }
}
