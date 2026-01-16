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
  Users,
  ArrowLeft,
  Clock,
  CheckCircle,
  AlertCircle,
  Star,
  Save,
  Copy,
  Download,
  FileText,
  Bot,
  Settings,
  Trash2
} from 'lucide-react';
import { type ChatMessage, type Conversation } from '../shared/schema';
import { cn } from '../lib/utils';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

interface QuickReply {
  id: string;
  text: string;
  category: string;
}

interface AdminChatEnhancedProps {
  selectedConversation?: Conversation | null;
  onBack?: () => void;
}

export default function AdminChatEnhanced({ selectedConversation: propSelectedConversation, onBack }: AdminChatEnhancedProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [activeConversations, setActiveConversations] = useState<any[]>([]);
  const [quickReplies, setQuickReplies] = useState<QuickReply[]>([]);
  const [savedTemplates, setSavedTemplates] = useState<QuickReply[]>([]);
  const [showTemplates, setShowTemplates] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(false);
  const [typingIndicator, setTypingIndicator] = useState(false);
  const [typingTimeout, setTypingTimeout] = useState<NodeJS.Timeout | null>(null);
  const [consultationData, setConsultationData] = useState<any>(null);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Quick replies templates
  const defaultQuickReplies: QuickReply[] = [
    { id: '1', text: 'Chào bạn, tôi có thể giúp gì cho bạn?', category: 'chào hỏi' },
    { id: '2', text: 'Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi sớm nhất có thể.', category: 'xác nhận' },
    { id: '3', text: 'Vui lòng cung cấp thêm thông tin chi tiết về vấn đề bạn đang gặp phải.', category: 'yêu cầu thông tin' },
    { id: '4', text: 'Theo quy định, thời gian xử lý yêu cầu của bạn là 5-7 ngày làm việc.', category: 'thời gian xử lý' },
    { id: '5', text: 'Đơn của bạn đã được tiếp nhận và đang trong quá trình xử lý.', category: 'cập nhật trạng thái' },
    { id: '6', text: 'Chúng tôi đã ghi nhận yêu cầu của bạn và sẽ liên hệ lại trong thời gian sớm nhất.', category: 'xác nhận yêu cầu' },
    { id: '7', text: 'Rất tiếc, chúng tôi không thể đáp ứng yêu cầu của bạn tại thời điểm này.', category: 'từ chối' },
    { id: '8', text: 'Cảm ơn bạn đã sử dụng dịch vụ của chúng tôi.', category: 'cảm ơn' },
    { id: '9', text: 'Vui lòng chờ trong giây lát, luật sư của chúng tôi sẽ sớm kết nối với bạn.', category: 'chờ luật sư' },
    { id: '10', text: 'Để bảo mật thông tin, vui lòng không chia sẻ thông tin cá nhân nhạy cảm trong cuộc trò chuyện này.', category: 'bảo mật' },
    { id: '11', text: 'Cuộc trò chuyện này sẽ được ghi lại để phục vụ việc cải thiện chất lượng dịch vụ.', category: 'ghi lại cuộc trò chuyện' },
    { id: '12', text: 'Thời gian làm việc của chúng tôi là từ Thứ 2 - Thứ 6, 8:00 - 17:30.', category: 'thời gian làm việc' },
    { id: '13', text: 'Theo quy định pháp luật, thời hiệu lực của đơn tố cáo là 6 tháng kể từ ngày có quyết định cuối cùng.', category: 'thời hiệu lực' },
    { id: '14', text: 'Chúng tôi xác nhận thông tin bạn cung cấp và sẽ xử lý theo quy định.', category: 'xác nhận thông tin' },
    { id: '15', text: 'Để được tư vấn miễn phí, vui lòng chuẩn bị các giấy tờ liên quan.', category: 'chuẩn bị giấy tờ' },
  ];

  // Initialize WebSocket connection
  useEffect(() => {
    // Use consultation token if available, otherwise use regular admin token
    const token = consultationData?.token || localStorage.getItem('token');
    if (!token) {
      console.log('No token available for WebSocket connection');
      return;
    }

    let ws: WebSocket | null = null;
    let reconnectAttempts = 0;
    const maxReconnectAttempts = 5;

    const connectWebSocket = () => {
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${protocol}//localhost:5000/ws`;
      
      console.log(`Attempting to connect to WebSocket at ${wsUrl} (attempt ${reconnectAttempts + 1})`);
      
      // Close existing connection if any
      if (ws) {
        ws.close();
        ws = null;
      }
      
      // Create new WebSocket connection
      ws = new WebSocket(wsUrl);

      // Set a timeout to check if connection is established
      const connectionTimeout = setTimeout(() => {
        if (ws && ws.readyState === WebSocket.CONNECTING) {
          console.log('Connection timeout, closing...');
          ws.close();
        }
      }, 5000); // 5 seconds timeout

      ws.onopen = () => {
        console.log('Admin Enhanced WebSocket connected');
        clearTimeout(connectionTimeout); // Clear timeout
        reconnectAttempts = 0; // Reset reconnect attempts on successful connection
        
        // Authenticate as admin
        ws.send(JSON.stringify({
          type: 'auth',
          token,
          role: 'admin',
          userName: 'Admin',
          userId: 'admin',
          consultationId: consultationData?.consultationId
        }));
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          console.log('Admin received WebSocket message:', data);
          
          if (data.type === 'auth_success') {
            console.log('Admin authenticated successfully');
          } else if (data.type === 'active_conversations') {
            console.log('Admin received active conversations:', data.conversations);
            setActiveConversations(data.conversations);
          } else if (data.type === 'new_message') {
            console.log('Admin received new message:', data);
            // Update active conversations when new message arrives
            setActiveConversations(prev =>
              prev.map(conv =>
                conv.id === data.conversationId
                  ? { ...conv, lastMessage: data.message, lastActivity: new Date() }
                  : conv
              )
            );
          } else if (data.type === 'message') {
            console.log('Admin received message:', data);
            setMessages(prev => [...prev, data]);
          } else if (data.type === 'conversation_history') {
            console.log('Admin received conversation history:', data.messages?.length || 0, 'messages');
            setMessages(data.messages || []);
          } else if (data.type === 'typing_indicator') {
            console.log('Admin received typing indicator:', data.isTyping);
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
          } else {
            console.log('Admin received unknown message type:', data.type);
          }
        } catch (error) {
          console.error('Error parsing WebSocket message:', error, 'Raw data:', event.data);
        }
      };

      ws.onclose = (event) => {
        console.log('Admin Enhanced WebSocket disconnected:', event.code, event.reason);
        clearTimeout(connectionTimeout); // Clear timeout
        
        // Try to reconnect after 3 seconds if not a normal closure
        if (event.code !== 1000 && reconnectAttempts < maxReconnectAttempts) {
          reconnectAttempts++;
          setTimeout(() => {
            console.log(`Attempting to reconnect... (${reconnectAttempts}/${maxReconnectAttempts})`);
            connectWebSocket();
          }, 3000);
        } else if (reconnectAttempts >= maxReconnectAttempts) {
          console.error('Max reconnection attempts reached. Please refresh the page.');
        }
      };

      ws.onerror = (error) => {
        console.error('Admin Enhanced WebSocket error:', error);
      };

      setSocket(ws);
      setQuickReplies(defaultQuickReplies);
    };

    connectWebSocket();

    return () => {
      if (ws) {
        ws.close();
      }
      if (typingTimeout) {
        clearTimeout(typingTimeout);
      }
    };
  }, [consultationData]);

  // Load all users for admin to chat with
  useEffect(() => {
    const loadAllUsers = async () => {
      try {
        // Get all contact requests to find users
        const response = await axios.get('http://localhost:5000/api/contact/all');
        if (response.data && Array.isArray(response.data)) {
          const users = response.data.map((request: any) => ({
            id: request._id || request.id,
            name: request.name || request.username || 'Unknown User',
            email: request.email || 'No email',
            phone: request.phone,
            isAuthenticated: request.isAuthenticated || false,
            username: request.username,
            lastMessage: request.lastMessage || 'Bắt đầu cuộc trò chuyện',
            lastActivity: new Date(request.submittedAt || request.createdAt || Date.now()),
            consultationDate: request.consultationDate,
            consultationTime: request.consultationTime,
            consultationLocation: request.consultationLocation,
            lawyer: request.lawyer
          }));
          
          // Add to active conversations
          setActiveConversations(users);
          
          console.log('Loaded users:', users);
        }
      } catch (error) {
        console.error('Error loading users:', error);
        // Try alternative endpoint if the first one fails
        try {
          const response = await axios.get('http://localhost:5000/api/contact');
          if (response.data.success && response.data.requests) {
            const users = response.data.requests.map((request: any) => ({
              id: request._id || request.id,
              name: request.name || request.username || 'Unknown User',
              email: request.email || 'No email',
              phone: request.phone,
              isAuthenticated: request.isAuthenticated || false,
              username: request.username,
              lastMessage: request.lastMessage || 'Bắt đầu cuộc trò chuyện',
              lastActivity: new Date(request.submittedAt || request.createdAt || Date.now()),
              consultationDate: request.consultationDate,
              consultationTime: request.consultationTime,
              consultationLocation: request.consultationLocation,
              lawyer: request.lawyer
            }));
            
            setActiveConversations(users);
            console.log('Loaded users from alternative endpoint:', users);
          }
        } catch (secondError) {
          console.error('Error loading users from alternative endpoint:', secondError);
        }
      }
    };

    // Load users when component mounts and no consultation data
    if (!consultationData) {
      loadAllUsers();
    }
  }, [consultationData]);

  // Load conversation history when conversation is selected
  useEffect(() => {
    if (selectedConversation && socket) {
      socket.send(JSON.stringify({
        type: 'join_conversation',
        conversationId: selectedConversation.id
      }));
    }
  }, [selectedConversation, socket]);

  // Auto scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || !socket || !selectedConversation) return;

    const message = {
      type: 'message',
      content: inputValue.trim()
    };

    socket.send(JSON.stringify(message));
    setInputValue('');
    inputRef.current?.focus();
  };

  const handleQuickReply = (reply: QuickReply) => {
    if (!socket || !selectedConversation) return;

    const message = {
      type: 'message',
      content: reply.text
    };

    socket.send(JSON.stringify(message));
    
    // Update conversation last message
    setActiveConversations(prev => 
      prev.map(conv => 
        conv.id === selectedConversation.id 
          ? { ...conv, lastMessage: reply.text, lastActivity: new Date() }
          : conv
      )
    );
  };

  const handleSaveTemplate = (template: QuickReply) => {
    const newTemplates = [...savedTemplates, template];
    setSavedTemplates(newTemplates);
    localStorage.setItem('admin_chat_templates', JSON.stringify(newTemplates));
  };

  const handleDeleteTemplate = (templateId: string) => {
    const newTemplates = savedTemplates.filter(t => t.id !== templateId);
    setSavedTemplates(newTemplates);
    localStorage.setItem('admin_chat_templates', JSON.stringify(newTemplates));
  };

  const formatTime = (date: Date) => {
    return format(new Date(date), 'HH:mm', { locale: vi });
  };

  const handleTyping = () => {
    if (!socket || !selectedConversation) return;
    
    socket.send(JSON.stringify({
      type: 'typing',
      conversationId: selectedConversation.id,
      isTyping: true
    }));
  };

  const handleStopTyping = () => {
    if (!socket || !selectedConversation) return;
    
    socket.send(JSON.stringify({
      type: 'typing',
      conversationId: selectedConversation.id,
      isTyping: false
    }));
  };

  const handleInputFocus = () => {
    handleTyping();
  };

  const handleInputBlur = () => {
    handleStopTyping();
  };

  useEffect(() => {
    const templates = localStorage.getItem('admin_chat_templates');
    if (templates) {
      try {
        setSavedTemplates(JSON.parse(templates));
      } catch (error) {
        console.error('Error parsing saved templates:', error);
      }
    }
  }, []);

  // Handle consultation data from location state
  useEffect(() => {
    if (location.state) {
      const { consultationId, conversationId, token, customerInfo, lawyerName } = location.state;
      
      if (consultationId && conversationId && token) {
        setConsultationData({
          consultationId,
          conversationId,
          token,
          customerInfo,
          lawyerName
        });
        
        // Create a mock conversation object for consultation chat
        const consultationConversation = {
          id: conversationId,
          participantNames: [customerInfo?.name || 'Khách hàng'],
          participantIds: ['user', 'admin'],
          lawyerName: lawyerName || 'Admin',
          consultationId,
          unreadCount: 0
        };
        
        // Set this as the selected conversation
        setSelectedConversation(consultationConversation);
      }
    }
  }, [location.state]);

  return (
    <div className="h-[calc(100vh-4rem)] flex">
      {/* Conversations Sidebar */}
      <div className="w-80 border-r flex flex-col">
        <Card className="flex-1 m-4">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Cuộc trò chuyện active
              </div>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowQuickReplies(!showQuickReplies)}
                  className={showQuickReplies ? "bg-primary text-primary-foreground" : ""}
                >
                  <Bot className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowTemplates(!showTemplates)}
                  className={showTemplates ? "bg-primary text-primary-foreground" : ""}
                >
                  <FileText className="h-4 w-4" />
                </Button>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <ScrollArea className="h-full">
              <div className="p-4 space-y-3">
                {activeConversations.length === 0 ? (
                  <div className="text-center py-8">
                    <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                    <h3 className="text-xl font-semibold mb-2">
                      Chọn cuộc trò chuyện
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Chọn một cuộc trò chuyện từ danh sách để bắt đầu trả lời.
                    </p>
                    
                    {/* Start new chat with any user */}
                    <div className="mt-6 p-4 bg-muted rounded-lg">
                      <h4 className="text-lg font-medium mb-3">
                        Bắt đầu chat với người dùng mới
                      </h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Nhập email người dùng để bắt đầu cuộc trò chuyện
                      </p>
                      <div className="flex gap-2">
                        <input
                          type="email"
                          placeholder="email@example.com"
                          className="flex-1 px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                          id="newUserEmail"
                        />
                        <Button
                          onClick={async () => {
                            const emailInput = document.getElementById('newUserEmail') as HTMLInputElement;
                            const email = emailInput?.value?.trim();
                            
                            if (!email) {
                              alert('Vui lòng nhập email người dùng');
                              return;
                            }
                            
                            try {
                              // Get admin token for this user
                              const tokenResponse = await fetch('http://localhost:5000/api/consultation-chat/start-with-user', {
                                method: 'POST',
                                headers: {
                                  'Content-Type': 'application/json',
                                },
                                body: JSON.stringify({
                                  userId: email, // Using email as userId for now
                                  userName: email,
                                  userEmail: email
                                })
                              });
                              
                              if (tokenResponse.ok) {
                                const tokenData = await tokenResponse.json();
                                
                                if (tokenData.success && tokenData.data) {
                                  const { conversationId, token, userId, userName, userEmail } = tokenData.data;
                                  
                                  const newConversation = {
                                    id: conversationId,
                                    participantNames: [userName || 'Unknown User'],
                                    participantIds: ['user', 'admin'],
                                    lawyerName: 'Admin',
                                    userId,
                                    userName,
                                    userEmail,
                                    unreadCount: 0
                                  };
                                 
                                  setSelectedConversation(newConversation);
                                 
                                  if (socket) {
                                    socket.send(JSON.stringify({
                                      type: 'join_conversation',
                                      conversationId: newConversation.id,
                                      userId: userId
                                    }));
                                  }
                                } else {
                                  alert('Không thể tạo token chat. Vui lòng thử lại.');
                                }
                              } else {
                                // Fallback to original method if API fails
                                const response = await fetch('http://localhost:5000/api/contact/all');
                                let data;
                                
                                if (response.ok) {
                                  data = await response.json();
                                } else {
                                  // Try alternative endpoint
                                  const altResponse = await fetch('http://localhost:5000/api/contact');
                                  const altData = await altResponse.json();
                                  data = altData.success ? altData.requests : [];
                                }
                                
                                if (Array.isArray(data) && data.length > 0) {
                                  // Search for user by email (case insensitive) or by name
                                  const user = data.find((req: any) =>
                                    req.email && req.email.toLowerCase() === email.toLowerCase() ||
                                    req.name && req.name.toLowerCase().includes(email.toLowerCase())
                                  );
                                  
                                  if (user) {
                                    const newConversation = {
                                      id: `user-${user._id || user.id}`,
                                      participantNames: [user.name || user.username || 'Unknown User'],
                                      participantIds: ['user', 'admin'],
                                      lawyerName: 'Admin',
                                      userId: user._id || user.id,
                                      userName: user.name || user.username || 'Unknown User',
                                      userEmail: user.email || 'No email',
                                      unreadCount: 0
                                    };
                                 
                                    setSelectedConversation(newConversation);
                                 
                                    if (socket) {
                                      socket.send(JSON.stringify({
                                        type: 'join_conversation',
                                        conversationId: newConversation.id,
                                        userId: user._id || user.id
                                      }));
                                    }
                                  } else {
                                    alert(`Không tìm thấy người dùng với email: ${email}`);
                                    console.log('Available users:', data.map((req: any) => ({ email: req.email, name: req.name })));
                                  }
                                } else {
                                  alert('Không có người dùng nào trong hệ thống');
                                  console.error('No users found or API Error:', data);
                                }
                              }
                            } catch (error) {
                              console.error('Error starting chat:', error);
                              alert('Lỗi khi bắt đầu chat');
                            }
                          }}
                        >
                          Bắt đầu chat
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  activeConversations.map((conversation: any) => (
                    <div
                      key={conversation.id}
                      className={cn(
                        "p-3 rounded-lg border cursor-pointer transition-colors hover:bg-muted",
                        selectedConversation?.id === `user-${conversation.id}` ? "bg-muted" : ""
                      )}
                      onClick={() => {
                        // Create a new conversation for this user
                        const newConversation = {
                          id: `user-${conversation.id}`,
                          participantNames: [conversation.name],
                          participantIds: ['user', 'admin'],
                          lawyerName: 'Admin',
                          userId: conversation.id,
                          userName: conversation.name,
                          userEmail: conversation.email,
                          unreadCount: 0
                        };
                        
                        setSelectedConversation(newConversation);
                        setMessages([]); // Clear messages when starting new conversation
                       
                        // Join this conversation
                        if (socket) {
                          socket.send(JSON.stringify({
                            type: 'join_conversation',
                            conversationId: newConversation.id,
                            userId: conversation.id
                          }));
                        }
                      }}
                    >
                      <div className="flex items-start gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {conversation.name?.charAt(0) || 'U'}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-medium truncate">
                              {conversation.name}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {conversation.lastActivity ? formatTime(conversation.lastActivity) : ''}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground truncate">
                            {conversation.lastMessage || 'Bắt đầu cuộc trò chuyện'}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            {conversation.isAuthenticated && (
                              <Badge variant="outline" className="text-xs bg-green-100 text-green-800">
                                Đã đăng nhập
                              </Badge>
                            )}
                            <Badge variant="outline" className="text-xs">
                              {conversation.username ? `@${conversation.username}` : conversation.email}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* Quick Replies Panel */}
      {showQuickReplies && (
        <div className="w-80 border-r flex flex-col">
          <Card className="flex-1 m-4">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bot className="h-5 w-5 text-primary" />
                  Trả lời nhanh
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowQuickReplies(false)}
                >
                  ×
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 p-0">
              <ScrollArea className="h-full">
                <div className="p-4 space-y-2">
                  {quickReplies.map((reply) => (
                    <div
                      key={reply.id}
                      className="p-3 border rounded-lg hover:bg-muted cursor-pointer transition-colors"
                      onClick={() => {
                        handleQuickReply(reply);
                        setShowQuickReplies(false);
                      }}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-sm font-medium">{reply.text}</span>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleSaveTemplate(reply)}
                          >
                            <Save className="h-4 w-4" />
                          </Button>
                          <Badge variant="outline" className="text-xs">
                            {reply.category}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Templates Panel */}
      {showTemplates && (
        <div className="w-80 border-r flex flex-col">
          <Card className="flex-1 m-4">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Mẫu đã lưu
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowTemplates(false)}
                >
                  ×
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 p-0">
              <ScrollArea className="h-full">
                <div className="p-4 space-y-2">
                  {savedTemplates.length === 0 ? (
                    <div className="text-center py-8">
                      <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                      <p className="text-muted-foreground text-sm">
                        Chưa có mẫu nào được lưu
                      </p>
                    </div>
                  ) : (
                    savedTemplates.map((template) => (
                      <div
                        key={template.id}
                        className="p-3 border rounded-lg hover:bg-muted"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-sm font-medium">{template.text}</span>
                          <div className="flex gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                handleQuickReply(template);
                                setShowTemplates(false);
                              }}
                            >
                              <Copy className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteTemplate(template.id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedConversation ? (
          <>
            <div className="border-b p-4">
              <div className="flex items-center justify-between">
                <Button variant="ghost" size="sm" onClick={onBack}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Quay lại
                </Button>
                <div className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {selectedConversation.participantNames[0]?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">
                      {selectedConversation.participantNames[0]}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {selectedConversation.lawyerName || 'Đang chờ luật sư'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <ScrollArea className="flex-1 p-4" ref={scrollRef}>
              <div className="space-y-4">
                {messages.map((message: ChatMessage) => {
                  const isUser = message.senderRole === 'user';
                  const isAdmin = message.senderRole === 'lawyer';

                  return (
                    <div
                      key={message.id || `msg-${Date.now()}-${Math.random()}`}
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

            <div className="border-t p-4">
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
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <Card className="max-w-md text-center">
              <CardContent className="p-8">
                <MessageCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">
                  Chọn cuộc trò chuyện
                </h3>
                <p className="text-muted-foreground">
                  Chọn một cuộc trò chuyện từ danh sách để bắt đầu trả lời.
                </p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}