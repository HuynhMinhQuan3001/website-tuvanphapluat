import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { ScrollArea } from "../ui/scroll-area";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Search, MessageSquare } from "lucide-react";
import { type Conversation, type Lawyer, sampleLawyers } from "../../shared/schema";
import { cn } from "../../lib/utils";
import { format, isToday, isYesterday } from "date-fns";
import { vi } from "date-fns/locale";
import { useState } from "react";

interface ConversationListProps {
  conversations: Conversation[];
  selectedConversationId?: string;
  onSelectConversation: (id: string) => void;
  onStartNewChat: (lawyerId?: string) => void;
}

export function ConversationList({
  conversations,
  selectedConversationId,
  onSelectConversation,
  onStartNewChat,
}: ConversationListProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const formatTime = (date?: Date) => {
    if (!date) return "";
    const d = new Date(date);
    if (isToday(d)) {
      return format(d, "HH:mm", { locale: vi });
    }
    if (isYesterday(d)) {
      return "Hôm qua";
    }
    return format(d, "dd/MM", { locale: vi });
  };

  const filteredConversations = conversations.filter((conv) =>
    conv.participantNames.some((name) =>
      name.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  const getLawyer = (participantIds: string[]): Lawyer | undefined => {
    return sampleLawyers.find((l) => participantIds.includes(l.id));
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <MessageSquare className="h-5 w-5 text-primary" />
          Cuộc hội thoại
        </CardTitle>
        <div className="relative mt-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Tìm kiếm cuộc hội thoại..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
            data-testid="input-search-conversations"
          />
        </div>
      </CardHeader>

      <CardContent className="flex-1 p-0">
        <ScrollArea className="h-full px-4 pb-4">
          <div className="space-y-2">
            {filteredConversations.length === 0 ? (
              <div className="text-center py-8">
                <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground text-sm">
                  {searchQuery
                    ? "Không tìm thấy cuộc hội thoại"
                    : "Chưa có cuộc hội thoại nào"}
                </p>
              </div>
            ) : (
              filteredConversations.map((conv) => {
                const lawyer = getLawyer(conv.participantIds);
                const isSelected = conv.id === selectedConversationId;
                const initials = conv.participantNames[0]
                      ?.split(" ")
                      .slice(-2)
                      .map((n) => n[0])
                      .join("");

                return (
                  <button
                    key={conv.id}
                    onClick={() => onSelectConversation(conv.id)}
                    className={cn(
                      "w-full flex items-start gap-3 p-3 rounded-lg text-left transition-colors hover-elevate",
                      isSelected
                        ? "bg-secondary"
                        : "hover:bg-muted"
                    )}
                    data-testid={`conversation-${conv.id}`}
                  >
                    <div className="relative shrink-0">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback
                          className={cn(
                            "font-semibold",
                            "bg-primary/10 text-primary"
                          )}
                        >
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      {lawyer && (
                        <span
                          className={cn(
                            "absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background",
                            lawyer.isOnline
                              ? "bg-status-online"
                              : "bg-status-offline"
                          )}
                        />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium truncate">
                          {conv.participantNames[0]}
                        </span>
                        <span className="text-xs text-muted-foreground shrink-0">
                          {formatTime(conv.lastMessageTime)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 mt-1">
                        <p className="text-sm text-muted-foreground truncate">
                          {conv.lastMessage || "Bắt đầu cuộc trò chuyện"}
                        </p>
                        {conv.unreadCount > 0 && (
                          <Badge className="h-5 min-w-5 px-1.5 text-xs">
                            {conv.unreadCount}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
