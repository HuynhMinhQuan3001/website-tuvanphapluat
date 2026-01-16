// Real-time notification service for client-side
class RealtimeNotificationService {
  constructor() {
    this.socket = null;
    this.notificationCallbacks = [];
    this.connectionAttempts = 0;
    this.maxConnectionAttempts = 5;
    this.reconnectDelay = 2000; // Start with 2 seconds
    this.isConnected = false;
    this.heartbeatInterval = null;
    this.heartbeatTimeout = null;
  }

  // Initialize WebSocket connection
  connect(userId) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      console.log('WebSocket already connected');
      return;
    }

    try {
      // Use the same WebSocket server as the chat
      const wsUrl = `ws://localhost:5001?userId=${userId}&role=user`;
      console.log('Connecting to notification WebSocket:', wsUrl);
      
      this.socket = new WebSocket(wsUrl);
      
      this.socket.onopen = () => {
        console.log('Notification WebSocket connected');
        this.isConnected = true;
        this.connectionAttempts = 0;
        this.reconnectDelay = 2000;
        
        // Start heartbeat to keep connection alive
        this.startHeartbeat();
        
        // Send initial message to register for notifications
        this.sendMessage({
          type: 'register_notifications',
          userId: userId,
          role: 'user'
        });
      };

      this.socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          console.log('Received notification:', data);
          
          // Handle different types of notifications
          if (data.type === 'notification') {
            this.handleNotification(data);
          } else if (data.type === 'pong') {
            // Handle heartbeat response
            this.handleHeartbeatResponse();
          }
        } catch (error) {
          console.error('Error parsing notification message:', error);
        }
      };

      this.socket.onclose = (event) => {
        console.log('Notification WebSocket closed:', event.code, event.reason);
        this.isConnected = false;
        this.stopHeartbeat();
        
        // Attempt to reconnect if not a normal closure
        if (event.code !== 1000 && this.connectionAttempts < this.maxConnectionAttempts) {
          this.attemptReconnect(userId);
        }
      };

      this.socket.onerror = (error) => {
        console.error('Notification WebSocket error:', error);
        this.isConnected = false;
      };

    } catch (error) {
      console.error('Error creating notification WebSocket:', error);
      this.attemptReconnect(userId);
    }
  }

  // Start heartbeat to keep connection alive
  startHeartbeat() {
    this.heartbeatInterval = setInterval(() => {
      if (this.socket && this.socket.readyState === WebSocket.OPEN) {
        this.sendMessage({ type: 'ping' });
        
        // Set timeout to detect if heartbeat response is received
        this.heartbeatTimeout = setTimeout(() => {
          console.log('Heartbeat timeout, reconnecting...');
          this.socket.close();
        }, 5000); // Wait 5 seconds for pong response
      }
    }, 30000); // Send heartbeat every 30 seconds
  }

  // Stop heartbeat
  stopHeartbeat() {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }
    if (this.heartbeatTimeout) {
      clearTimeout(this.heartbeatTimeout);
      this.heartbeatTimeout = null;
    }
  }

  // Handle heartbeat response
  handleHeartbeatResponse() {
    if (this.heartbeatTimeout) {
      clearTimeout(this.heartbeatTimeout);
      this.heartbeatTimeout = null;
    }
  }

  // Attempt to reconnect with exponential backoff
  attemptReconnect(userId) {
    if (this.connectionAttempts >= this.maxConnectionAttempts) {
      console.error('Max reconnection attempts reached');
      return;
    }

    this.connectionAttempts++;
    const delay = this.reconnectDelay * Math.pow(2, this.connectionAttempts - 1);
    
    console.log(`Attempting to reconnect in ${delay}ms (attempt ${this.connectionAttempts}/${this.maxConnectionAttempts})`);
    
    setTimeout(() => {
      this.connect(userId);
    }, delay);
  }

  // Send message through WebSocket
  sendMessage(message) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(message));
    } else {
      console.warn('Cannot send message, WebSocket not connected');
    }
  }

  // Handle incoming notification
  handleNotification(notification) {
    console.log('Processing notification:', notification);
    
    // Store notification in localStorage for persistence
    this.storeNotification(notification);
    
    // Notify all registered callbacks
    this.notificationCallbacks.forEach(callback => {
      try {
        callback(notification);
      } catch (error) {
        console.error('Error in notification callback:', error);
      }
    });

    // Show browser notification if permission granted
    this.showBrowserNotification(notification);
  }

  // Store notification in localStorage
  storeNotification(notification) {
    try {
      const storedNotifications = JSON.parse(localStorage.getItem('userNotifications') || '[]');
      storedNotifications.unshift({
        ...notification,
        id: notification.id || Date.now().toString(),
        timestamp: notification.timestamp || new Date().toISOString(),
        read: false
      });
      
      // Keep only last 50 notifications
      if (storedNotifications.length > 50) {
        storedNotifications.splice(50);
      }
      
      localStorage.setItem('userNotifications', JSON.stringify(storedNotifications));
    } catch (error) {
      console.error('Error storing notification:', error);
    }
  }

  // Show browser notification
  showBrowserNotification(notification) {
    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        const browserNotification = new Notification(notification.title || 'Thông báo mới', {
          body: notification.message,
          icon: '/favicon.ico',
          tag: notification.id || 'default',
          requireInteraction: true
        });

        browserNotification.onclick = () => {
          window.focus();
          browserNotification.close();
          
          // Navigate to relevant page if consultation ID is provided
          if (notification.consultationId) {
            window.location.href = `/user/account?tab=appointments`;
          }
        };

        // Auto-close after 5 seconds
        setTimeout(() => {
          browserNotification.close();
        }, 5000);
      } catch (error) {
        console.error('Error showing browser notification:', error);
      }
    }
  }

  // Request notification permission
  async requestNotificationPermission() {
    if ('Notification' in window) {
      if (Notification.permission === 'default') {
        const permission = await Notification.requestPermission();
        return permission === 'granted';
      }
      return Notification.permission === 'granted';
    }
    return false;
  }

  // Register callback for notifications
  onNotification(callback) {
    this.notificationCallbacks.push(callback);
    
    // Return unsubscribe function
    return () => {
      this.notificationCallbacks = this.notificationCallbacks.filter(cb => cb !== callback);
    };
  }

  // Get stored notifications
  getStoredNotifications() {
    try {
      return JSON.parse(localStorage.getItem('userNotifications') || '[]');
    } catch (error) {
      console.error('Error getting stored notifications:', error);
      return [];
    }
  }

  // Mark notification as read
  markAsRead(notificationId) {
    try {
      const storedNotifications = JSON.parse(localStorage.getItem('userNotifications') || '[]');
      const updatedNotifications = storedNotifications.map(n => 
        n.id === notificationId ? { ...n, read: true } : n
      );
      localStorage.setItem('userNotifications', JSON.stringify(updatedNotifications));
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  }

  // Clear all notifications
  clearAllNotifications() {
    try {
      localStorage.setItem('userNotifications', JSON.stringify([]));
    } catch (error) {
      console.error('Error clearing notifications:', error);
    }
  }

  // Disconnect WebSocket
  disconnect() {
    this.stopHeartbeat();
    
    if (this.socket) {
      this.socket.close(1000, 'User disconnected');
      this.socket = null;
    }
    
    this.isConnected = false;
    this.connectionAttempts = 0;
  }

  // Get connection status
  isSocketConnected() {
    return this.isConnected && this.socket && this.socket.readyState === WebSocket.OPEN;
  }
}

// Create singleton instance
const realtimeNotificationService = new RealtimeNotificationService();

export default realtimeNotificationService;