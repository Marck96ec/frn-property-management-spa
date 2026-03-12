import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashboardParkingInfo } from '@domain/dtos/dashboard-summary.dto';

@Component({
  selector: 'app-parking-widget',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './parking-widget.component.html',
  styleUrl: './parking-widget.component.scss',
})
export class ParkingWidgetComponent {
  parkingInfo = input.required<DashboardParkingInfo>();
}
