import React, { useState, useEffect } from 'react';
import { X, Bell, Calendar, Clock, MapPin, User } from 'lucide-react';
import { Button } from './ui/button';

interface NotificationData {
  type: string;
  title: string;
  message: string;
  data?: any;
  timestamp: Date;
}

interface NotificationToastProps {
  notification: NotificationData;
  onClose: () => void;
}

export default function NotificationToast({ notification, onClose }: NotificationToastProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300); // Wait for animation to complete
    }, 8000); // Auto close after 8 seconds

    return () => clearTimeout(timer);
  }, [onClose]);

  const getIcon = () => {
    switch (notification.type) {
      case 'consultation_scheduled':
        return <Calendar className="h-5 w-5 text-blue-600" />;
      case 'consultation_status_change':
        return <Clock className="h-5 w-5 text-orange-600" />;
      default:
        return <Bell className="h-5 w-5 text-green-600" />;
    }
  };

  const getNotificationColor = () => {
    switch (notification.type) {
      case 'consultation_scheduled':
        return 'bg-blue-50 border-blue-200 text-blue-800';
      case 'consultation_status_change':
        return 'bg-orange-50 border-orange-200 text-orange-800';
      default:
        return 'bg-green-50 border-green-200 text-green-800';
    }
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(date);
  };

  if (!isVisible) return null;

  return (
    <div className={`fixed top-4 right-4 z-50 max-w-sm p-4 rounded-lg border shadow-lg ${getNotificationColor()} transition-all duration-300 transform ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}>
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          {getIcon()}
          <h4 className="font-semibold text-sm">{notification.title}</h4>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          className="h-6 w-6 p-0 text-current hover:bg-current/10"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
      
      <p className="text-sm mb-3">{notification.message}</p>
      
      {notification.data && notification.data.consultation && (
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2">
            <Calendar className="h-3 w-3" />
            <span>Ngày: {notification.data.consultation.scheduledDate}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-3 w-3" />
            <span>Giờ: {notification.data.consultation.scheduledTime}</span>
          </div>
          <div className="flex items-center gap-2">
            <User className="h-3 w-3" />
            <span>Luật sư: {notification.data.consultation.lawyerName}</span>
          </div>
          {notification.data.consultation.location && (
            <div className="flex items-center gap-2">
              <MapPin className="h-3 w-3" />
              <span>Địa điểm: {notification.data.consultation.location}</span>
            </div>
          )}
          {notification.data.consultation.meetingLink && (
            <div className="mt-2">
              <a 
                href={notification.data.consultation.meetingLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline"
              >
                Tham gia cuộc họp trực tuyến
              </a>
            </div>
          )}
        </div>
      )}
      
      <div className="text-xs opacity-70 mt-2">
        {formatTime(notification.timestamp)}
      </div>
    </div>
  );
}