import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthApiService } from '../../../../data-access/api/auth-api.service';
import { AuthService } from '../../../../core/auth/services/auth.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { LoginRequest } from '../../../../domain/dtos/login-request.dto';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private authApiService = inject(AuthApiService);
  private authService = inject(AuthService);
  private notificationService = inject(NotificationService);
  private router = inject(Router);

  isLoading = signal(false);
  credentials: LoginRequest = {
    email: '',
    password: '',
    rememberMe: false
  };

  onSubmit(): void {
    if (!this.credentials.email || !this.credentials.password) {
      this.notificationService.showWarning('Por favor, complete todos los campos');
      return;
    }

    this.isLoading.set(true);

    this.authApiService.login(this.credentials).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.authService.login(response.data);
          this.notificationService.showSuccess('¡Bienvenido!');
          
          // Navigate to appropriate dashboard
          this.authService.navigateToDashboard();
        }
      },
      error: () => {
        this.isLoading.set(false);
      },
      complete: () => {
        this.isLoading.set(false);
      }
    });
  }

  goToForgotPassword(): void {
    this.router.navigate(['/auth/forgot-password']);
  }
}
