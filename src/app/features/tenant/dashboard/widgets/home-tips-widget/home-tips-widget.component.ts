import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HomeAssistantApiService } from '@data-access/api/home-assistant-api.service';
import { HomeGuide } from '@domain/entities/home-guide.model';

const CATEGORY_ICON: Record<string, string> = {
  APPLIANCES: '🔧',
  UTILITIES: '⚡',
  EMERGENCY: '🚨',
  MAINTENANCE: '🛠️',
  GENERAL: '📋',
};

const CATEGORY_BACKGROUND: Record<string, string> = {
  APPLIANCES: 'rgba(102, 126, 234, 0.10)',
  UTILITIES: 'rgba(253, 203, 110, 0.15)',
  EMERGENCY: 'rgba(255, 107, 107, 0.10)',
  MAINTENANCE: 'rgba(0, 206, 201, 0.10)',
  GENERAL: 'rgba(162, 155, 254, 0.10)',
};

@Component({
  selector: 'app-home-tips-widget',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home-tips-widget.component.html',
  styleUrl: './home-tips-widget.component.scss',
})
export class HomeTipsWidgetComponent implements OnInit {
  private readonly homeAssistantApi = inject(HomeAssistantApiService);

  guides = signal<HomeGuide[]>([]);

  ngOnInit(): void {
    this.homeAssistantApi.getAllGuides().subscribe({
      next: (response) => this.guides.set(response.data?.slice(0, 4) ?? []),
    });
  }

  getCategoryIcon(category: HomeGuide['category']): string {
    return CATEGORY_ICON[category] ?? '📋';
  }

  getCategoryBackground(category: HomeGuide['category']): string {
    return CATEGORY_BACKGROUND[category] ?? 'rgba(0,0,0,0.05)';
  }
}
