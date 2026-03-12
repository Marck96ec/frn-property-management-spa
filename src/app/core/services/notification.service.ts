import { Injectable } from '@angular/core';

export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
  duration?: number;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notifications: Notification[] = [];

  showSuccess(message: string, duration: number = 3000): void {
    this.show('success', message, duration);
  }

  showError(message: string, duration: number = 5000): void {
    this.show('error', message, duration);
  }

  showWarning(message: string, duration: number = 4000): void {
    this.show('warning', message, duration);
  }

  showInfo(message: string, duration: number = 3000): void {
    this.show('info', message, duration);
  }

  private show(type: NotificationType, message: string, duration: number): void {
    const notification: Notification = {
      id: this.generateId(),
      type,
      message,
      duration
    };

    this.notifications.push(notification);

    // Auto-remove after duration
    if (duration > 0) {
      setTimeout(() => {
        this.remove(notification.id);
      }, duration);
    }

    // In a real implementation, this would emit to a component
    // For now, we'll use console
    console.log(`[${type.toUpperCase()}]: ${message}`);
  }

  private remove(id: string): void {
    this.notifications = this.notifications.filter(n => n.id !== id);
  }

  private generateId(): string {
    return `notification_${Date.now()}_${Math.random()}`;
  }

  getNotifications(): Notification[] {
    return this.notifications;
  }
}
