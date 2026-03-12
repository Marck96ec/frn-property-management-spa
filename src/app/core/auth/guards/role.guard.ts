import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../../../domain/enums/user-role.enum';

export const roleGuard = (allowedRoles: UserRole[]): CanActivateFn => {
  return (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    const currentUser = authService.getCurrentUser();

    if (!currentUser) {
      return router.createUrlTree(['/auth/login']);
    }

    if (allowedRoles.includes(currentUser.role)) {
      return true;
    }

    // Redirect to unauthorized page or appropriate dashboard
    return router.createUrlTree(['/unauthorized']);
  };
};
