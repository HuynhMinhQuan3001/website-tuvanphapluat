import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, Send, X, Bot, User, Download, FileText, ExternalLink } from 'lucide-react';
import axios from 'axios';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  sources?: Array<{
    title: string;
    category: string;
    fileUrl?: string;
    fileName?: string;
  }>;
}

export function ChatBotSimple() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<{ username: string } | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-' + Date.now(),
      text: `Xin chào! Tôi là trợ lý tư vấn của LawMarriage.

Tôi có thể giúp bạn tìm hiểu về các dịch vụ tư vấn luật hôn nhân và gia đình của chúng tôi:

- Luật Hôn nhân: Thủ tục kết hôn, đăng ký kết hôn
- Ly hôn: Th thuận tình, không thuận tình, chia tài sản
- Quyền con: Nuôi con, cấp dưỡng, giám hộ
- Tài sản: Chia tài sản chung, tài sản riêng
- Dịch vụ: Tư vấn, soạn thảo, đại diện

Bạn quan tâm đến dịch vụ nào của LawMarriage?`,
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const sessionIdRef = useRef<string>(`session-${Date.now()}`);

  // Check user authentication status
  useEffect(() => {
    const checkAuthStatus = () => {
      const token = localStorage.getItem('token');
      const username = localStorage.getItem('username');
      if (token && username) {
        setUser({ username });
      } else {
        setUser(null);
      }
    };

    checkAuthStatus();
    window.addEventListener('storage', checkAuthStatus);
    window.addEventListener('focus', checkAuthStatus);

    return () => {
      window.removeEventListener('storage', checkAuthStatus);
      window.removeEventListener('focus', checkAuthStatus);
    };
  }, []);

  // Load chat history
  useEffect(() => {
    const loadChatHistory = async () => {
      try {
        if (!user) {
          // Load guest chat from localStorage
          const guestData = localStorage.getItem(`chat-guest-${sessionIdRef.current}`);
          if (guestData) {
            const parsed = JSON.parse(guestData);
            if (parsed.messages && parsed.messages.length > 0) {
              const messagesWithDates = parsed.messages.map((msg: any) => ({
                ...msg,
                timestamp: new Date(msg.timestamp)
              }));
              setMessages(messagesWithDates);
              return;
            }
          }
          return;
        }

  
        // Load from localStorage first
        try {
          const localData = localStorage.getItem(`chat-user-${user.username}`);
          if (localData) {
            const parsed = JSON.parse(localData);
            if (parsed.messages && parsed.messages.length > 0) {
              const messagesWithDates = parsed.messages.map((msg: any) => ({
                ...msg,
                timestamp: new Date(msg.timestamp)
              }));
              setMessages(messagesWithDates);
            }
          }
        } catch (error) {
          // Error checking localStorage backup
        }

        // Then load from MongoDB
        const token = localStorage.getItem('token');
        if (token) {
          try {
              const response = await axios.get('/api/chat/history', {
              headers: { Authorization: `Bearer ${token}` },
              timeout: 5000
            });

            if (response.data.success && response.data.messages.length > 0) {
              const serverMessages = response.data.messages.map((msg: any, index: number) => ({
                id: `server-${msg.timestamp || index}-${Date.now()}`,
                text: msg.content,
                isUser: msg.role === 'user',
                timestamp: new Date(msg.timestamp)
              }));

                setMessages(serverMessages);
            }
          } catch (error) {
            // MongoDB loading failed, using localStorage backup
          }
        }
      } catch (error) {
        console.error('Error in loadChatHistory:', error);
      }
    };

    loadChatHistory();
  }, [user]);

  // Save messages to localStorage
  const saveToLocalStorage = (messages: Message[]) => {
    try {
      const storageKey = user ? `chat-user-${user.username}` : `chat-guest-${sessionIdRef.current}`;
      localStorage.setItem(storageKey, JSON.stringify({
        messages,
        isUser: !!user,
        username: user?.username,
        timestamp: Date.now()
      }));
      } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  };

  // Save messages whenever they change
  useEffect(() => {
    saveToLocalStorage(messages);
  }, [messages, user]);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // AI response with RAG support
  const getAIResponse = async (userMessage: string): Promise<{ response: string, sources?: any[] }> => {
    try {
      console.log('🤖 Sending message to AI:', userMessage.substring(0, 50) + '...');

      // Check if query is about legal documents/forms
      const isDocumentQuery = /mẫu đơn|quy trình|khởi kiện|hồ sơ|thủ tục|tải xuống|tài liệu/.test(userMessage.toLowerCase());

      const response = await axios.post('/api/ai/query', {
        query: userMessage,
        useQuickResponse: false,
        useRAG: isDocumentQuery // Use RAG for document queries
      }, {
        timeout: 30000 // 30 second timeout for RAG
      });

      if (response.data.success && response.data.response) {
        console.log('✅ AI response received successfully from:', response.data.source);
        return {
          response: response.data.response,
          sources: response.data.sources || []
        };
      } else {
        throw new Error('Invalid response from AI service');
      }
    } catch (error) {
      console.error('❌ Error getting AI response:', error);

      // Fallback response for network/API errors
      return {
        response: `Xin lỗi, tôi đang gặp sự cố kết nối với AI.

Dịch vụ tư vấn của LawMarriage:
📞 Hotline: 1900.6199
🌐 Website: lawmarriage.vn
📧 Email: info@lawmarriage.vn

Vui lòng gọi hotline để được tư vấn trực tiếp với luật sư của chúng tôi.`
      };
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      text: inputText.trim(),
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const messageText = inputText.trim();
    setInputText('');
    setIsLoading(true);

    try {
      // Get AI response with RAG support
      const aiResult = await getAIResponse(messageText);

      const botMessage: Message = {
        id: `bot-${Date.now()}`,
        text: aiResult.response,
        isUser: false,
        timestamp: new Date(),
        sources: aiResult.sources
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error in handleSendMessage:', error);

      // Fallback message if AI fails
      const fallbackMessage: Message = {
        id: `bot-${Date.now()}`,
        text: `Xin lỗi, tôi đang gặp sự cố kỹ thuật.

Vui lòng thử lại sau hoặc liên hệ trực tiếp:
📞 Hotline: 1900.6199
🌐 Website: lawmarriage.vn`,
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, fallbackMessage]);
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <>
      {/* Chat Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => {
            console.log('Chat button clicked');
            setIsOpen(true);
          }}
          className="fixed bottom-6 right-6 bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-800 hover:to-slate-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 z-50"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-0 right-0 sm:bottom-6 sm:right-6 w-full sm:w-96 h-[100vh] sm:h-auto max-h-[100vh] sm:max-h-[80vh] bg-white sm:rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col" style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-slate-700 to-slate-800 text-white p-4 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center space-x-3">
              <div className="bg-white/20 p-2 rounded-full">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">Tư vấn viên LawMarriage</h3>
                <p className="text-sm text-slate-200">
                  {user ? (
                    <span className="flex items-center space-x-1">
                      <User className="h-3 w-3" />
                      <span>{user.username} • Đã đăng nhập</span>
                    </span>
                  ) : (
                    "Phiên khách • Đăng ký để lưu lịch sử"
                  )}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 p-2 rounded-full transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] p-3 rounded-2xl ${
                  message.isUser
                    ? 'bg-slate-700 text-white'
                    : 'bg-white shadow-md'
                }`}>
                  <p className="text-sm whitespace-pre-wrap break-words overflow-wrap-anywhere" style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>{message.text}</p>

                  {/* Document sources */}
                  {message.sources && message.sources.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <p className="text-xs font-medium text-gray-700 mb-2">📚 Tài liệu tham khảo:</p>
                      <div className="space-y-2">
                        {message.sources.map((source, index) => (
                          <div key={index} className="flex items-center justify-between bg-gray-50 rounded-lg p-2">
                            <div className="flex items-center space-x-2 flex-1 min-w-0">
                              <FileText className="h-4 w-4 text-gray-500 flex-shrink-0" />
                              <div className="min-w-0 flex-1">
                                <p className="text-xs font-medium text-gray-700 truncate">
                                  {source.title}
                                </p>
                                <p className="text-xs text-gray-500 truncate">
                                  {source.category}
                                </p>
                              </div>
                            </div>
                            {source.fileUrl && (
                              <button
                                onClick={() => {
                                  const link = document.createElement('a');
                                  link.href = `http://localhost:5000${source.fileUrl}`;
                                  link.download = source.fileName || source.title;
                                  link.target = '_blank';
                                  document.body.appendChild(link);
                                  link.click();
                                  document.body.removeChild(link);
                                }}
                                className="flex items-center space-x-1 px-2 py-1 bg-blue-100 hover:bg-blue-200 text-blue-700 text-xs rounded transition-colors flex-shrink-0"
                              >
                                <Download className="h-3 w-3" />
                                <span>Tải</span>
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <p className={`text-xs mt-2 ${
                    message.isUser ? 'text-slate-200' : 'text-gray-500'
                  }`}>
                    {(() => {
                      try {
                        const timestamp = new Date(message.timestamp);
                        return timestamp.toLocaleTimeString('vi-VN', {
                          hour: '2-digit',
                          minute: '2-digit'
                        });
                      } catch (error) {
                        console.error('Invalid timestamp:', message.timestamp);
                        return '--:--';
                      }
                    })()}
                  </p>
                </div>
              </div>
            ))}

            {/* Loading indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white shadow-md p-3 rounded-2xl">
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                    <span className="text-xs text-gray-500">Tư vấn viên đang trả lời...</span>
                  </div>
                </div>
              </div>
            )}

            {/* Guest notice */}
            {!user && messages.length > 1 && (
              <div className="flex justify-center">
                <div className="bg-blue-50 border border-blue-200 rounded-lg px-3 py-2">
                  <p className="text-xs text-blue-700">
                    Bạn đang dùng phiên khách • <a href="/login" className="underline hover:text-blue-800">Đăng nhập</a> để lưu lịch sử vĩnh viễn
                  </p>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input */}
          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && !isLoading) {
                    handleSendMessage();
                  }
                }}
                placeholder={isLoading ? "Đang gửi..." : "Nhập câu hỏi về dịch vụ của chúng tôi..."}
                disabled={isLoading}
                className={`flex-1 p-3 border rounded-full focus:outline-none focus:ring-2 transition-colors ${
                  isLoading
                    ? 'border-gray-300 bg-gray-50 text-gray-600 cursor-not-allowed'
                    : 'border-gray-300 focus:ring-blue-800'
                }`}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputText.trim() || isLoading}
                className={`p-3 rounded-full transition-all duration-200 ${
                  isLoading
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-800 hover:to-slate-700 disabled:from-gray-400 disabled:to-gray-500'
                } text-white shadow-lg`}
              >
                {isLoading ? (
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                ) : (
                  <Send className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}