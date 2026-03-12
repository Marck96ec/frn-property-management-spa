import { Routes } from '@angular/router';
import { authGuard } from './core/auth/guards/auth.guard';
import { tenantGuard } from './core/auth/guards/tenant.guard';
import { roleGuard } from './core/auth/guards/role.guard';
import { UserRole } from './domain/enums/user-role.enum';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/auth/login',
    pathMatch: 'full',
  },

  // ─── AUTH ─────────────────────────────────────────────
  {
    path: 'auth',
    loadComponent: () =>
      import('./layouts/auth-layout/auth-layout.component').then(
        (m) => m.AuthLayoutComponent
      ),
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./features/auth/pages/login/login.component').then(
            (m) => m.LoginComponent
          ),
      },
      { path: '', redirectTo: 'login', pathMatch: 'full' },
    ],
  },

  // ─── TENANT ───────────────────────────────────────────
  {
    path: 'tenant',
    loadComponent: () =>
      import('./layouts/tenant-layout/tenant-layout.component').then(
        (m) => m.TenantLayoutComponent
      ),
    canActivate: [authGuard, tenantGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/tenant/dashboard/pages/dashboard.component').then(
            (m) => m.TenantDashboardComponent
          ),
      },
      {
        path: 'contract',
        loadComponent: () =>
          import('./features/tenant/contract/pages/contract-page.component').then(
            (m) => m.ContractPageComponent
          ),
      },
      {
        path: 'account-status',
        loadComponent: () =>
          import('./features/tenant/account-status/pages/account-status-page.component').then(
            (m) => m.AccountStatusPageComponent
          ),
      },
      {
        path: 'utilities',
        loadComponent: () =>
          import('./features/tenant/utilities/pages/utilities-page.component').then(
            (m) => m.UtilitiesPageComponent
          ),
      },
      {
        path: 'parking',
        loadComponent: () =>
          import('./features/tenant/parking/pages/parking-page.component').then(
            (m) => m.ParkingPageComponent
          ),
      },
      {
        path: 'timeline',
        loadComponent: () =>
          import('./features/tenant/timeline/pages/timeline-page.component').then(
            (m) => m.TimelinePageComponent
          ),
      },
      {
        path: 'support',
        loadComponent: () =>
          import('./features/tenant/support/pages/support-page.component').then(
            (m) => m.SupportPageComponent
          ),
      },
      {
        path: 'home-assistant',
        loadComponent: () =>
          import('./features/tenant/home-assistant/pages/home-assistant-page.component').then(
            (m) => m.HomeAssistantPageComponent
          ),
      },
      {
        path: 'documents',
        loadComponent: () =>
          import('./features/tenant/documents/pages/documents-page.component').then(
            (m) => m.DocumentsPageComponent
          ),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./features/tenant/profile/pages/profile-page.component').then(
            (m) => m.ProfilePageComponent
          ),
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },

  // ─── ADMIN ────────────────────────────────────────────
  {
    path: 'admin',
    loadComponent: () =>
      import('./layouts/admin-layout/admin-layout.component').then(
        (m) => m.AdminLayoutComponent
      ),
    canActivate: [authGuard, roleGuard([UserRole.ADMIN, UserRole.PROPERTY_MANAGER])],
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/admin/dashboard/pages/dashboard.component').then(
            (m) => m.AdminDashboardComponent
          ),
      },
      {
        path: 'buildings',
        loadComponent: () =>
          import('./features/admin/buildings/pages/buildings-page.component').then(
            (m) => m.AdminBuildingsPageComponent
          ),
      },
      {
        path: 'apartments',
        loadComponent: () =>
          import('./features/admin/apartments/pages/apartments-page.component').then(
            (m) => m.AdminApartmentsPageComponent
          ),
      },
      {
        path: 'tenants',
        loadComponent: () =>
          import('./features/admin/tenants/pages/tenants-page.component').then(
            (m) => m.AdminTenantsPageComponent
          ),
      },
      {
        path: 'contracts',
        loadComponent: () =>
          import('./features/admin/contracts/pages/contracts-page.component').then(
            (m) => m.AdminContractsPageComponent
          ),
      },
      {
        path: 'billing',
        loadComponent: () =>
          import('./features/admin/billing/pages/billing-page.component').then(
            (m) => m.AdminBillingPageComponent
          ),
      },
      {
        path: 'utilities',
        loadComponent: () =>
          import('./features/admin/utilities/pages/utilities-page.component').then(
            (m) => m.AdminUtilitiesPageComponent
          ),
      },
      {
        path: 'parking',
        loadComponent: () =>
          import('./features/admin/parking/pages/parking-page.component').then(
            (m) => m.AdminParkingPageComponent
          ),
      },
      {
        path: 'maintenance',
        loadComponent: () =>
          import('./features/admin/maintenance/pages/maintenance-page.component').then(
            (m) => m.AdminMaintenancePageComponent
          ),
      },
      {
        path: 'documents',
        loadComponent: () =>
          import('./features/admin/documents/pages/documents-page.component').then(
            (m) => m.AdminDocumentsPageComponent
          ),
      },
      {
        path: 'reports',
        loadComponent: () =>
          import('./features/admin/reports/pages/reports-page.component').then(
            (m) => m.AdminReportsPageComponent
          ),
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },

  { path: '**', redirectTo: '/auth/login' },
];
