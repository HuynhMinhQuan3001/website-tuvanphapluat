import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Send, User, MessageCircle, Users, ArrowLeft } from 'lucide-react';
import { type ChatMessage, type Conversation } from '../shared/schema';
import { cn } from '../lib/utils';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

export default function AdminChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [activeConversations, setActiveConversations] = useState<any[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize WebSocket connection
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}/ws`;
    const ws = new WebSocket(wsUrl);

    ws.onopen = () => {
      console.log('Admin WebSocket connected');
      
      // Authenticate as admin
      ws.send(JSON.stringify({
        type: 'auth',
        token,
        role: 'admin',
        userName: 'Admin',
        userId: 'admin'
      }));
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        
        if (data.type === 'auth_success') {
          console.log('Admin authenticated successfully');
        } else if (data.type === 'active_conversations') {
          setActiveConversations(data.conversations);
        } else if (data.type === 'new_message') {
          // Update active conversations when new message arrives
          setActiveConversations(prev => 
            prev.map(conv => 
              conv.id === data.conversationId 
                ? { ...conv, lastMessage: data.message, lastActivity: new Date() }
                : conv
            )
          );
        } else if (data.type === 'message') {
          setMessages(prev => [...prev, data]);
        } else if (data.type === 'conversation_history') {
          setMessages(data.messages || []);
        }
      } catch (error) {
        console.error('Error parsing WebSocket message:', error);
      }
    };

    ws.onclose = () => {
      console.log('Admin WebSocket disconnected');
    };

    ws.onerror = (error) => {
      console.error('Admin WebSocket error:', error);
    };

    setSocket(ws);

    return () => {
      ws.close();
    };
  }, []);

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

  const formatTime = (date: Date) => {
    return format(new Date(date), 'HH:mm', { locale: vi });
  };

  const handleSelectConversation = (conversation: any) => {
    setSelectedConversation(conversation);
    setMessages([]);
  };

  const handleBack = () => {
    setSelectedConversation(null);
    setMessages([]);
  };

  return (
    <div className="h-[calc(100vh-4rem)] flex">
      {/* Conversations Sidebar */}
      <div className="w-80 border-r flex flex-col">
        <Card className="flex-1 m-4">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Cuộc trò chuyện active
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <ScrollArea className="h-full">
              <div className="p-4 space-y-3">
                {activeConversations.length === 0 ? (
                  <div className="text-center py-8">
                    <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground text-sm">
                      Chưa có cuộc trò chuyện nào
                    </p>
                  </div>
                ) : (
                  activeConversations.map((conversation: any) => (
                    <div
                      key={conversation.id}
                      className={cn(
                        "p-3 rounded-lg border cursor-pointer transition-colors hover:bg-muted",
                        selectedConversation?.id === conversation.id ? "bg-muted" : ""
                      )}
                      onClick={() => handleSelectConversation(conversation)}
                    >
                      <div className="flex items-start gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {conversation.userName?.charAt(0) || 'U'}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-medium truncate">
                              {conversation.userName}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {conversation.lastActivity ? formatTime(conversation.lastActivity) : ''}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground truncate">
                            {conversation.lastMessage || 'Bắt đầu cuộc trò chuyện'}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              {conversation.lawyerName || 'Chưa phân công'}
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

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedConversation ? (
          <>
            <div className="border-b p-4">
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="sm" onClick={handleBack}>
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

                {isLoading && (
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