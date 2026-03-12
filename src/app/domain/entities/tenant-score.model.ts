import { TenantScoreLevel } from '../enums/tenant-score-level.enum';

export interface TenantScore {
  id: string;
  tenantId: string;
  score: number;
  level: TenantScoreLevel;
  paymentScore: number;
  maintenanceScore: number;
  complianceScore: number;
  factors: {
    onTimePayments: number;
    totalPayments: number;
    maintenanceRequests: number;
    unresolvedIssues: number;
    contractViolations: number;
  };
  recommendations: string[];
  calculatedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}
