import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../../../domain/enums/user-role.enum';

export const tenantGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const currentUser = authService.getCurrentUser();

  if (!currentUser) {
    return router.createUrlTree(['/auth/login']);
  }

  if (currentUser.role === UserRole.TENANT) {
    return true;
  }

  // Redirect non-tenants to their appropriate dashboard
  return router.createUrlTree(['/admin/dashboard']);
};
