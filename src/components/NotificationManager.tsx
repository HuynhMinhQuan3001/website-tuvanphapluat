import React, { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import NotificationToast from './NotificationToast';

interface NotificationData {
  id: string;
  type: string;
  title: string;
  message: string;
  data?: any;
  timestamp: Date;
}

interface NotificationContextType {
  notifications: NotificationData[];
  addNotification: (notification: NotificationData) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

interface NotificationProviderProps {
  children: ReactNode;
}

export function NotificationProvider({ children }: NotificationProviderProps) {
  const [notifications, setNotifications] = useState<NotificationData[]>([]);

  const addNotification = (notification: NotificationData) => {
    const id = `notification-${Date.now()}-${Math.random()}`;
    const newNotification = { ...notification, id };
    
    setNotifications(prev => [...prev, newNotification]);
    
    // Auto remove after 10 seconds
    setTimeout(() => {
      removeNotification(id);
    }, 10000);
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  // Handle WebSocket notifications
  useEffect(() => {
    const handleWebSocketMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        
        if (data.type === 'notification') {
          addNotification({
            ...data,
            timestamp: new Date(data.timestamp)
          });
        }
      } catch (error) {
        console.error('Error parsing WebSocket notification:', error);
      }
    };

    // Listen for WebSocket messages
    const ws = new WebSocket('ws://localhost:5000/ws');
    
    ws.onopen = () => {
      console.log('Notification WebSocket connected');
      
      // Authenticate as user
      const token = localStorage.getItem('token');
      if (token) {
        ws.send(JSON.stringify({
          type: 'auth',
          token,
          role: 'user',
          userName: localStorage.getItem('userName') || 'User',
          userId: localStorage.getItem('userId') || 'anonymous'
        }));
      }
    };

    ws.onmessage = handleWebSocketMessage;

    ws.onclose = () => {
      console.log('Notification WebSocket disconnected');
    };

    ws.onerror = (error) => {
      console.error('Notification WebSocket error:', error);
    };

    return () => {
      ws.close();
    };
  }, []);

  return (
    <NotificationContext.Provider value={{
      notifications,
      addNotification,
      removeNotification,
      clearNotifications
    }}>
      {children}
      
      {/* Render notifications */}
      <div className="fixed top-4 right-4 z-50 space-y-2">
        {notifications.map((notification) => (
          <NotificationToast
            key={notification.id}
            notification={notification}
            onClose={() => removeNotification(notification.id)}
          />
        ))}
      </div>
    </NotificationContext.Provider>
  );
}