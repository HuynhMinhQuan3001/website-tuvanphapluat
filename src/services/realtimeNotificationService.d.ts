declare module '../services/realtimeNotificationService' {
  interface Notification {
    id?: string;
    type: string;
    title: string;
    message: string;
    timestamp?: string;
    read?: boolean;
    consultationId?: string;
  }

  export default class RealtimeNotificationService {
    connect(userId: string): void;
    disconnect(): void;
    isSocketConnected(): boolean;
    onNotification(callback: (notification: Notification) => void): () => void;
    getStoredNotifications(): Notification[];
    markAsRead(notificationId: string): void;
    clearAllNotifications(): void;
    requestNotificationPermission(): Promise<boolean>;
  }
}