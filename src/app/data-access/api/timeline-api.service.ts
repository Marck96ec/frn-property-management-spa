import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../../core/models/api-response.model';
import { TimelineEvent } from '../../domain/entities/timeline-event.model';

@Injectable({
  providedIn: 'root'
})
export class TimelineApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/timeline`;

  getRecentEvents(tenantId: string, limit: number = 10): Observable<ApiResponse<TimelineEvent[]>> {
    return this.http.get<ApiResponse<TimelineEvent[]>>(
      `${this.baseUrl}/tenant/${tenantId}/recent`,
      { params: { limit: limit.toString() } }
    );
  }

  getUpcomingEvents(tenantId: string, limit: number = 10): Observable<ApiResponse<TimelineEvent[]>> {
    return this.http.get<ApiResponse<TimelineEvent[]>>(
      `${this.baseUrl}/tenant/${tenantId}/upcoming`,
      { params: { limit: limit.toString() } }
    );
  }

  getAllEvents(tenantId: string): Observable<ApiResponse<TimelineEvent[]>> {
    return this.http.get<ApiResponse<TimelineEvent[]>>(
      `${this.baseUrl}/tenant/${tenantId}`
    );
  }
}
