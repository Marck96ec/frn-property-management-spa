import { Component, inject, OnInit, signal } from '@angular/core';
import { HomeAssistantApiService } from '@data-access/api/home-assistant-api.service';
import { HomeGuide } from '@domain/entities/home-guide.model';

@Component({
  selector: 'app-home-assistant-page',
  standalone: true,
  templateUrl: './home-assistant-page.component.html',
  styleUrl: './home-assistant-page.component.scss',
})
export class HomeAssistantPageComponent implements OnInit {
  private readonly homeAssistantApi = inject(HomeAssistantApiService);

  guides = signal<HomeGuide[]>([]);
  selectedGuide = signal<HomeGuide | null>(null);
  isLoading = signal(true);

  ngOnInit(): void {
    this.homeAssistantApi.getAllGuides().subscribe({
      next: (res) => {
        if (res.success && res.data) this.guides.set(res.data);
      },
      complete: () => this.isLoading.set(false),
    });
  }

  selectGuide(guide: HomeGuide): void {
    this.selectedGuide.set(guide);
  }

  clearSelection(): void {
    this.selectedGuide.set(null);
  }

  getCategoryIcon(category: string): string {
    const icons: Record<string, string> = {
      APPLIANCES: '🔌',
      UTILITIES: '💧',
      EMERGENCY: '🚨',
      MAINTENANCE: '🔧',
      GENERAL: '📋',
    };
    return icons[category] ?? '📋';
  }

  getCategoryLabel(category: string): string {
    const labels: Record<string, string> = {
      APPLIANCES: 'Electrodomésticos',
      UTILITIES: 'Servicios',
      EMERGENCY: 'Emergencia',
      MAINTENANCE: 'Mantenimiento',
      GENERAL: 'General',
    };
    return labels[category] ?? category;
  }
}
