import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { TokenService } from './token.service';
import { CurrentUser } from '../models/current-user.model';
import { LoginResponse } from '../../../domain/dtos/login-response.dto';
import { UserRole } from '../../../domain/enums/user-role.enum';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly USER_KEY = 'current_user';
  
  // Signal for reactive authentication state
  public currentUser = signal<CurrentUser | null>(this.loadUserFromStorage());
  public isAuthenticated = signal<boolean>(!!this.loadUserFromStorage());
  
  public redirectUrl: string | null = null;

  constructor(
    private tokenService: TokenService,
    private router: Router
  ) {}

  login(loginResponse: LoginResponse): void {
    // Store tokens
    this.tokenService.setToken(loginResponse.token);
    this.tokenService.setRefreshToken(loginResponse.refreshToken);

    // Store user info
    const user: CurrentUser = {
      id: loginResponse.user.id,
      email: loginResponse.user.email,
      firstName: loginResponse.user.firstName,
      lastName: loginResponse.user.lastName,
      role: loginResponse.user.role,
      profileImageUrl: loginResponse.user.profileImageUrl
    };

    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    
    // Update signals
    this.currentUser.set(user);
    this.isAuthenticated.set(true);
  }

  logout(): void {
    this.tokenService.removeTokens();
    localStorage.removeItem(this.USER_KEY);
    
    // Update signals
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
    
    this.router.navigate(['/auth/login']);
  }

  getCurrentUser(): CurrentUser | null {
    return this.currentUser();
  }

  private loadUserFromStorage(): CurrentUser | null {
    const userJson = localStorage.getItem(this.USER_KEY);
    if (!userJson) {
      return null;
    }

    try {
      const user = JSON.parse(userJson);
      const token = this.tokenService.getToken();

      // Validate token is not expired
      if (token && !this.tokenService.isTokenExpired(token)) {
        return user;
      }

      // Token expired, clear storage
      this.tokenService.removeTokens();
      localStorage.removeItem(this.USER_KEY);
      return null;
    } catch {
      return null;
    }
  }

  navigateToDashboard(): void {
    const user = this.getCurrentUser();
    if (!user) {
      this.router.navigate(['/auth/login']);
      return;
    }

    switch (user.role) {
      case UserRole.TENANT:
        this.router.navigate(['/tenant/dashboard']);
        break;
      case UserRole.ADMIN:
      case UserRole.PROPERTY_MANAGER:
        this.router.navigate(['/admin/dashboard']);
        break;
      default:
        this.router.navigate(['/']);
    }
  }
}
