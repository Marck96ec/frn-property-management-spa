import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../../core/models/api-response.model';
import { ParkingSpot } from '../../domain/entities/parking-spot.model';

export interface ParkingSummary {
  fixedParking?: ParkingSpot;
  visitorParkingAvailable: number;
  visitorParkingTotal: number;
}

export interface VisitorParkingReservation {
  id: string;
  tenantId: string;
  parkingSpotId: string;
  visitorName: string;
  vehiclePlate: string;
  reservationDate: Date;
  startTime: string;
  endTime: string;
  status: 'PENDING' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED';
}

@Injectable({
  providedIn: 'root'
})
export class ParkingApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/parking`;

  getParkingSummary(tenantId: string): Observable<ApiResponse<ParkingSummary>> {
    return this.http.get<ApiResponse<ParkingSummary>>(
      `${this.baseUrl}/tenant/${tenantId}/summary`
    );
  }

  getVisitorParkingAvailability(buildingId: string, date: Date): Observable<ApiResponse<ParkingSpot[]>> {
    return this.http.get<ApiResponse<ParkingSpot[]>>(
      `${this.baseUrl}/building/${buildingId}/visitor-availability`,
      { params: { date: date.toISOString() } }
    );
  }

  createVisitorReservation(
    data: Omit<VisitorParkingReservation, 'id' | 'status'>
  ): Observable<ApiResponse<VisitorParkingReservation>> {
    return this.http.post<ApiResponse<VisitorParkingReservation>>(
      `${this.baseUrl}/visitor-reservations`,
      data
    );
  }

  getMyVisitorReservations(tenantId: string): Observable<ApiResponse<VisitorParkingReservation[]>> {
    return this.http.get<ApiResponse<VisitorParkingReservation[]>>(
      `${this.baseUrl}/tenant/${tenantId}/visitor-reservations`
    );
  }
}
