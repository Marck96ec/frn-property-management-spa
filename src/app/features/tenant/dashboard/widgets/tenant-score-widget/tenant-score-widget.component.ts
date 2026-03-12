import { Component, input, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TenantScore } from '@domain/entities/tenant-score.model';
import { TenantScoreLevel } from '@domain/enums/tenant-score-level.enum';

const SCORE_LEVEL_CSS_CLASS: Record<TenantScoreLevel, string> = {
  [TenantScoreLevel.EXCELLENT]: 'score--excellent',
  [TenantScoreLevel.GOOD]: 'score--good',
  [TenantScoreLevel.FAIR]: 'score--fair',
  [TenantScoreLevel.UNDER_OBSERVATION]: 'score--observation',
  [TenantScoreLevel.AT_RISK]: 'score--risk',
};

const SCORE_LEVEL_LABEL: Record<TenantScoreLevel, string> = {
  [TenantScoreLevel.EXCELLENT]: 'Excelente',
  [TenantScoreLevel.GOOD]: 'Bueno',
  [TenantScoreLevel.FAIR]: 'Regular',
  [TenantScoreLevel.UNDER_OBSERVATION]: 'En Observación',
  [TenantScoreLevel.AT_RISK]: 'En Riesgo',
};

@Component({
  selector: 'app-tenant-score-widget',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './tenant-score-widget.component.html',
  styleUrl: './tenant-score-widget.component.scss',
})
export class TenantScoreWidgetComponent {
  score = input.required<TenantScore>();

  levelClass = computed(() => SCORE_LEVEL_CSS_CLASS[this.score().level] ?? '');
  levelLabel = computed(() => SCORE_LEVEL_LABEL[this.score().level] ?? '');
}
