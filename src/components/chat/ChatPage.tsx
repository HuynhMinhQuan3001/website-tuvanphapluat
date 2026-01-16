import { useState, useEffect, useCallback } from "react";
import { useSearchParams, useLocation } from "react-router-dom";
import { ConversationList } from "./ConversationList";
import { ChatInterface } from "./ChatInterface";
import { LawyerCard } from "./LawyerCard";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { ScrollArea } from "../ui/scroll-area";
import { MessageCircle, Users, ArrowLeft } from "lucide-react";
import {
  type ChatMessage,
  type Conversation,
  type Lawyer,
  sampleLawyers,
} from "../../shared/schema";
import { useToast } from "../ui/use-toast";

export default function ChatPage() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const { toast } = useToast();

  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [activeTab, setActiveTab] = useState<"conversations" | "lawyers">("conversations");
  const [showMobileChat, setShowMobileChat] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      console.log("No token found, user not authenticated");
      return;
    }

    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${protocol}//${window.location.host}/ws`;
    const ws = new WebSocket(wsUrl);

    ws.onopen = () => {
      console.log("WebSocket connected");
      
      // Authenticate user with token
      ws.send(JSON.stringify({
        type: 'auth',
        token,
        role: 'user',
        userName: localStorage.getItem('username') || 'User',
        userId: 'user-1'
      }));
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        
        // Handle authentication response
        if (data.type === 'auth_success') {
          console.log("User authenticated successfully");
          return;
        }
        
        // Handle chat messages
        if (data.type === "message") {
          const newMessage: ChatMessage = {
            id: data.id || `msg-${Date.now()}`,
            conversationId: data.conversationId,
            senderId: data.senderId,
            senderName: data.senderName,
            senderRole: data.senderRole,
            content: data.content,
            timestamp: new Date(data.timestamp),
          };
          setMessages((prev) => [...prev, newMessage]);
          setIsLoading(false);

          setConversations((prev) =>
            prev.map((conv) =>
              conv.id === data.conversationId
                ? {
                    ...conv,
                    lastMessage: data.content,
                    lastMessageTime: new Date(data.timestamp),
                  }
                : conv
            )
          );
        }
        
        // Handle conversation history
        if (data.type === 'conversation_history') {
          setMessages(data.messages || []);
        }
      } catch (error) {
        console.error("Error parsing message:", error);
      }
    };

    ws.onclose = () => {
      console.log("WebSocket disconnected");
    };

    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    setSocket(ws);

    return () => {
      ws.close();
    };
  }, []);

  // Auto-join conversation when socket is connected and a conversation is selected
  useEffect(() => {
    if (socket && socket.readyState === WebSocket.OPEN && selectedConversationId) {
      socket.send(JSON.stringify({
        type: 'join_conversation',
        conversationId: selectedConversationId
      }));
    }
  }, [socket, selectedConversationId]);

  useEffect(() => {
    const lawyerId = searchParams.get("lawyer");
    if (lawyerId) {
      handleStartChatWithLawyer(lawyerId);
    }
  }, [searchParams]);

  const handleStartChatWithLawyer = (lawyerId: string) => {
    const lawyer = sampleLawyers.find((l) => l.id === lawyerId);
    if (!lawyer) return;

    if (!lawyer.isOnline) {
      toast({
        title: "Luật sư không khả dụng",
        description: "Luật sư hiện đang ngoại tuyến. Vui lòng thử lại sau.",
        variant: "destructive",
      });
      return;
    }

    const existingConv = conversations.find(
      (c) => c.participantIds.includes(lawyerId)
    );

    if (existingConv) {
      setSelectedConversationId(existingConv.id);
      setShowMobileChat(true);
      return;
    }

    const newConv: Conversation = {
      id: `conv-${Date.now()}`,
      participantIds: ["user-1", lawyerId],
      participantNames: [lawyer.name],
      unreadCount: 0,
    };

    setConversations((prev) => [newConv, ...prev]);
    setSelectedConversationId(newConv.id);
    setMessages([]);
    setShowMobileChat(true);
    setActiveTab("conversations");
  };

  const handleStartNewChat = (lawyerId?: string) => {
    if (lawyerId) {
      handleStartChatWithLawyer(lawyerId);
      return;
    }
    // Removed AI chat functionality
  };

  const handleSelectConversation = (id: string) => {
    setSelectedConversationId(id);
    setShowMobileChat(true);
    const conv = conversations.find((c) => c.id === id);
    if (conv) {
      setConversations((prev) =>
        prev.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c))
      );
      
      // Join conversation in WebSocket if connected
      if (socket && socket.readyState === WebSocket.OPEN) {
        socket.send(JSON.stringify({
          type: 'join_conversation',
          conversationId: id
        }));
      }
    }
  };

  const handleSendMessage = useCallback(
    (content: string) => {
      if (!selectedConversationId || !socket) return;

      const conv = conversations.find((c) => c.id === selectedConversationId);
      if (!conv) return;

      const userMessage: ChatMessage = {
        id: `msg-${Date.now()}`,
        conversationId: selectedConversationId,
        senderId: "user-1",
        senderName: "Bạn",
        senderRole: "user",
        content,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);

      setConversations((prev) =>
        prev.map((c) =>
          c.id === selectedConversationId
            ? { ...c, lastMessage: content, lastMessageTime: new Date() }
            : c
        )
      );

      if (socket.readyState === WebSocket.OPEN) {
        socket.send(
          JSON.stringify({
            type: "message",
            conversationId: selectedConversationId,
            content,
          })
        );
      }
    },
    [selectedConversationId, socket, conversations]
  );

  const selectedConversation = conversations.find(
    (c) => c.id === selectedConversationId
  );
  const selectedLawyer = selectedConversation
    ? sampleLawyers.find((l) =>
        selectedConversation.participantIds.includes(l.id)
      )
    : undefined;

  const conversationMessages = messages.filter(
    (m) => m.conversationId === selectedConversationId
  );

  return (
    <div className="h-[calc(100vh-4rem)] flex">
      <div
        className={`w-full md:w-80 lg:w-96 border-r flex-shrink-0 ${
          showMobileChat ? "hidden md:flex" : "flex"
        } flex-col`}
      >
        <Tabs
          value={activeTab}
          onValueChange={(v: string) => setActiveTab(v as "conversations" | "lawyers")}
          className="flex flex-col h-full"
        >
          <div className="border-b p-4">
            <TabsList className="w-full">
              <TabsTrigger value="conversations" className="flex-1 gap-2">
                <MessageCircle className="h-4 w-4" />
                Hội thoại
              </TabsTrigger>
              <TabsTrigger value="lawyers" className="flex-1 gap-2">
                <Users className="h-4 w-4" />
                Luật sư
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="conversations" className="flex-1 mt-0 p-0">
            <ConversationList
              conversations={conversations}
              selectedConversationId={selectedConversationId || undefined}
              onSelectConversation={handleSelectConversation}
              onStartNewChat={handleStartNewChat}
            />
          </TabsContent>

          <TabsContent value="lawyers" className="flex-1 mt-0">
            <ScrollArea className="h-full p-4">
              <div className="space-y-4">
                {sampleLawyers.map((lawyer) => (
                  <LawyerCard
                    key={lawyer.id}
                    lawyer={lawyer}
                    onStartChat={handleStartChatWithLawyer}
                  />
                ))}
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </div>

      <div
        className={`flex-1 flex flex-col ${
          !showMobileChat ? "hidden md:flex" : "flex"
        }`}
      >
        {showMobileChat && (
          <div className="md:hidden border-b p-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowMobileChat(false)}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Quay lại
            </Button>
          </div>
        )}

        {selectedConversationId ? (
          <ChatInterface
            messages={conversationMessages}
            onSendMessage={handleSendMessage}
            isLoading={isLoading}
            lawyer={selectedLawyer}
          />
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <Card className="max-w-md text-center">
              <CardContent className="p-8">
                <MessageCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">
                  Chọn cuộc hội thoại
                </h3>
                <p className="text-muted-foreground mb-4">
                  Chọn một cuộc hội thoại từ danh sách hoặc bắt đầu chat mới với
                  luật sư.
                </p>
                <p className="text-muted-foreground text-sm">
                  Vui lòng chọn một luật sư từ tab "Luật sư" để bắt đầu cuộc trò chuyện.
                </p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
