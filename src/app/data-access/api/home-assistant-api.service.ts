import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../../core/models/api-response.model';
import { HomeGuide } from '../../domain/entities/home-guide.model';

@Injectable({
  providedIn: 'root'
})
export class HomeAssistantApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/home-assistant`;

  getAllGuides(): Observable<ApiResponse<HomeGuide[]>> {
    return this.http.get<ApiResponse<HomeGuide[]>>(
      `${this.baseUrl}/guides`
    );
  }

  getGuidesByCategory(category: string): Observable<ApiResponse<HomeGuide[]>> {
    const params = new HttpParams().set('category', category);
    return this.http.get<ApiResponse<HomeGuide[]>>(
      `${this.baseUrl}/guides`,
      { params }
    );
  }

  getGuideById(guideId: string): Observable<ApiResponse<HomeGuide>> {
    return this.http.get<ApiResponse<HomeGuide>>(
      `${this.baseUrl}/guides/${guideId}`
    );
  }

  searchGuides(query: string): Observable<ApiResponse<HomeGuide[]>> {
    const params = new HttpParams().set('q', query);
    return this.http.get<ApiResponse<HomeGuide[]>>(
      `${this.baseUrl}/guides/search`,
      { params }
    );
  }
}
