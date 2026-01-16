import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import {
  Send,
  User,
  MessageCircle,
  ArrowLeft,
  Clock,
  CheckCircle,
  AlertCircle,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Bell
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import { cn } from '../lib/utils';
import { useToast } from './ui/use-toast';

interface ChatMessage {
  id: string;
  content: string;
  senderRole: 'user' | 'lawyer' | 'admin';
  senderName: string;
  timestamp: Date;
}

interface ConsultationData {
  consultationId: string;
  conversationId: string;
  token: string;
  customerInfo: {
    name: string;
    email: string;
    phone: string;
  };
  lawyerName: string;
  scheduledDate: string;
  scheduledTime: string;
  location: string;
}

export default function UserConsultationChat() {
  const location = useLocation();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [consultationData, setConsultationData] = useState<ConsultationData | null>(null);
  const [typingIndicator, setTypingIndicator] = useState(false);
  const [typingTimeout, setTypingTimeout] = useState<NodeJS.Timeout | null>(null);
  const [notifications, setNotifications] = useState<any[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // Initialize consultation data from location state
  useEffect(() => {
    if (location.state) {
      const { consultationId, customerInfo, lawyerName, scheduledDate, scheduledTime, location: consultationLocation } = location.state;
      
      // Initialize chat for this consultation
      initializeChat(consultationId, customerInfo);
      
      setConsultationData({
        consultationId,
        conversationId: `consultation-${consultationId}`,
        token: '', // Will be set after initialization
        customerInfo,
        lawyerName: lawyerName || 'Admin',
        scheduledDate,
        scheduledTime,
        location: consultationLocation
      });
    }
  }, [location.state]);

  const initializeChat = async (consultationId: string, customerInfo: any) => {
    try {
      // Get chat token for this consultation
      const response = await fetch('/api/consultation-chat/init', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          consultationId,
          userName: customerInfo.name,
          userEmail: customerInfo.email
        })
      });
      
      if (response.ok) {
        const data = await response.json();
        
        setConsultationData(prev => prev ? {
          ...prev,
          token: data.data.token,
          conversationId: data.data.conversationId
        } : null);
        
        // Initialize WebSocket connection
        initializeWebSocket(data.data.token, data.data.conversationId, consultationId);
        
        // Load chat history
        loadChatHistory(consultationId);
      }
    } catch (error) {
      console.error('Error initializing chat:', error);
    }
  };

  const initializeWebSocket = (token: string, conversationId: string, consultationId: string) => {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//localhost:5000/ws`;
    const ws = new WebSocket(wsUrl);

    ws.onopen = () => {
      console.log('User consultation WebSocket connected');
      
      // Authenticate with consultation token
      ws.send(JSON.stringify({
        type: 'auth',
        token,
        role: 'user',
        userName: consultationData?.customerInfo.name || 'User',
        userId: 'user',
        consultationId
      }));
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        console.log('User received WebSocket message:', data);
        
        if (data.type === 'auth_success') {
          console.log('User authenticated for consultation');
        } else if (data.type === 'message') {
          console.log('User received message:', data);
          setMessages(prev => [...prev, data]);
        } else if (data.type === 'conversation_history') {
          console.log('User received conversation history:', data.messages?.length || 0, 'messages');
          setMessages(data.messages || []);
        } else if (data.type === 'typing_indicator') {
          console.log('User received typing indicator:', data.isTyping);
          setTypingIndicator(data.isTyping);
          // Clear existing timeout
          if (typingTimeout) {
            clearTimeout(typingTimeout);
          }
          // Set new timeout to hide indicator after 3 seconds
          const newTimeout = setTimeout(() => {
            setTypingIndicator(false);
          }, 3000);
          setTypingTimeout(newTimeout);
        } else if (data.type === 'notification') {
          // Handle real-time notifications
          console.log('User received notification:', data);
          handleNotification(data);
        } else {
          console.log('User received unknown message type:', data.type);
        }
      } catch (error) {
        console.error('Error parsing WebSocket message:', error, 'Raw data:', event.data);
      }
    };

    ws.onclose = () => {
      console.log('User consultation WebSocket disconnected');
      // Try to reconnect after 3 seconds
      setTimeout(() => {
        console.log('Attempting to reconnect...');
        initializeWebSocket(token, conversationId, consultationId);
      }, 3000);
    };

    ws.onerror = (error) => {
      console.error('User consultation WebSocket error:', error);
    };

    setSocket(ws);
  };

  const handleNotification = (notification: any) => {
    console.log('Received notification:', notification);
    
    // Add notification to state
    setNotifications(prev => [...prev, notification]);
    
    // Show toast notification
    if (notification.type === 'consultation_scheduled') {
      toast({
        title: "Lịch tư vấn đã được duyệt!",
        description: "Lịch tư vấn của bạn đã được lên lịch thành công.",
      });
    } else if (notification.type === 'consultation_status_change') {
      const statusMessages = {
        'completed': "Lịch tư vấn đã hoàn thành!",
        'cancelled': "Lịch tư vấn đã bị hủy!",
        'rescheduled': "Lịch tư vấn đã được dời lại!"
      };
      
      toast({
        title: notification.title || statusMessages[notification.data?.statusChange] || "Lịch tư vấn có thay đổi",
        description: notification.message || "Vui lòng kiểm tra thông tin lịch tư vấn của bạn.",
      });
    }
    
    // Auto-remove notification after 10 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.timestamp !== notification.timestamp));
    }, 10000);
  };

  const loadChatHistory = async (consultationId: string) => {
    try {
      const response = await fetch(`/api/consultation-chat/${consultationId}/messages`);
      if (response.ok) {
        const data = await response.json();
        setMessages(data.messages || []);
      }
    } catch (error) {
      console.error('Error loading chat history:', error);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || !socket) return;

    const message = {
      type: 'message',
      content: inputValue.trim()
    };

    socket.send(JSON.stringify(message));
    setInputValue('');
    inputRef.current?.focus();
  };

  const handleTyping = () => {
    if (!socket) return;
    
    socket.send(JSON.stringify({
      type: 'typing',
      consultationId: consultationData?.consultationId,
      isTyping: true
    }));
  };

  const handleStopTyping = () => {
    if (!socket) return;
    
    socket.send(JSON.stringify({
      type: 'typing',
      consultationId: consultationData?.consultationId,
      isTyping: false
    }));
  };

  const handleInputFocus = () => {
    handleTyping();
  };

  const handleInputBlur = () => {
    handleStopTyping();
  };

  // Auto scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const formatTime = (date: Date) => {
    return format(new Date(date), 'HH:mm', { locale: vi });
  };

  if (!consultationData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md text-center">
          <CardContent className="p-8">
            <MessageCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              Không tìm thấy thông tin tư vấn
            </h3>
            <p className="text-muted-foreground mb-4">
              Vui lòng truy cập từ trang lịch tư vấn của bạn.
            </p>
            <Button onClick={() => navigate('/contact')}>
              Quay lại trang liên hệ
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Quay lại
              </Button>
              <div className="ml-4">
                <h1 className="text-lg font-semibold text-gray-900">
                  Chat tư vấn với {consultationData.lawyerName}
                </h1>
                <p className="text-sm text-gray-500">
                  {consultationData.customerInfo.name}
                </p>
              </div>
            </div>
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              <CheckCircle className="h-3 w-3 mr-1" />
              Đã kết nối
            </Badge>
          </div>
        </div>
      </div>

      {/* Consultation Info */}
      <div className="bg-blue-50 border-b border-blue-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-blue-600" />
              <span className="text-sm text-gray-700">
                {consultationData.scheduledDate}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-blue-600" />
              <span className="text-sm text-gray-700">
                {consultationData.scheduledTime}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-blue-600" />
              <span className="text-sm text-gray-700">
                {consultationData.location}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <User className="h-4 w-4 text-blue-600" />
              <span className="text-sm text-gray-700">
                {consultationData.lawyerName}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="max-w-4xl mx-auto h-[calc(100vh-200px)]">
        <div className="h-full flex flex-col">
          <ScrollArea className="flex-1 p-4" ref={scrollRef}>
            <div className="space-y-4">
              {messages.map((message: ChatMessage) => {
                const isUser = message.senderRole === 'user';
                const isAdmin = message.senderRole === 'lawyer' || message.senderRole === 'admin';

                return (
                  <div
                    key={message.id}
                    className={cn(
                      "flex gap-3",
                      isUser ? "flex-row-reverse" : "flex-row"
                    )}
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarFallback
                        className={cn(
                          "text-xs font-semibold",
                          isUser
                            ? "bg-primary text-primary-foreground"
                            : isAdmin
                            ? "bg-green-600 text-white"
                            : "bg-secondary text-secondary-foreground"
                        )}
                      >
                        {isUser ? (
                          <User className="h-4 w-4" />
                        ) : isAdmin ? (
                          'A'
                        ) : (
                          message.senderName
                            .split(" ")
                            .slice(-2)
                            .map((n: string) => n[0])
                            .join("")
                        )}
                      </AvatarFallback>
                    </Avatar>

                    <div
                      className={cn(
                        "flex flex-col max-w-[75%]",
                        isUser ? "items-end" : "items-start"
                      )}
                    >
                      <div
                        className={cn(
                          "rounded-2xl px-4 py-2.5",
                          isUser
                            ? "bg-primary text-primary-foreground"
                            : isAdmin
                            ? "bg-green-600 text-white"
                            : "bg-muted"
                        )}
                      >
                        <p className="text-sm whitespace-pre-wrap">
                          {message.content}
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground mt-1 px-1">
                        {formatTime(message.timestamp)}
                      </span>
                    </div>
                  </div>
                );
              })}

              {typingIndicator && (
                <div className="flex gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-green-600 text-white text-xs">
                      A
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-muted rounded-2xl px-4 py-3">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" />
                      <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce delay-100" />
                      <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce delay-200" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          <div className="border-t p-4 bg-white">
            <form onSubmit={handleSendMessage} className="flex gap-2">
              <Input
                ref={inputRef}
                value={inputValue}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)}
                onFocus={handleInputFocus}
                onBlur={handleInputBlur}
                placeholder="Nhập tin nhắn..."
                disabled={isLoading}
                className="flex-1"
              />
              <Button
                type="submit"
                size="icon"
                disabled={!inputValue.trim() || isLoading}
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}