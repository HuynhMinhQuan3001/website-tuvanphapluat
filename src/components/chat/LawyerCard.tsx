import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Star, MessageCircle } from "lucide-react";
import { type Lawyer } from "../../shared/schema";
import { cn } from "../../lib/utils";

interface LawyerCardProps {
  lawyer: Lawyer;
  onStartChat: (lawyerId: string) => void;
}

export function LawyerCard({ lawyer, onStartChat }: LawyerCardProps) {
  const initials = lawyer.name
    .split(" ")
    .slice(-2)
    .map((n) => n[0])
    .join("");

  return (
    <Card className="hover-elevate" data-testid={`card-lawyer-${lawyer.id}`}>
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="relative">
            <Avatar className="h-14 w-14">
              <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <span
              className={cn(
                "absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-background",
                lawyer.isOnline ? "bg-status-online" : "bg-status-offline"
              )}
            />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-foreground truncate">
                {lawyer.name}
              </h3>
              <Badge
                variant={lawyer.isOnline ? "default" : "secondary"}
                className="text-xs"
              >
                {lawyer.isOnline ? "Trực tuyến" : "Ngoại tuyến"}
              </Badge>
            </div>

            <p className="text-sm text-muted-foreground mt-1">
              {lawyer.specialization}
            </p>

            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-accent text-accent" />
                <span className="text-sm font-medium">{lawyer.rating}</span>
              </div>
              <span className="text-sm text-muted-foreground">
                ({lawyer.reviewCount} đánh giá)
              </span>
            </div>

            <p className="text-sm text-muted-foreground mt-1">
              {lawyer.experience}
            </p>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mt-4 line-clamp-2">
          {lawyer.description}
        </p>

        <Button
          className="w-full mt-4 gap-2"
          onClick={() => onStartChat(lawyer.id)}
          disabled={!lawyer.isOnline}
          data-testid={`button-chat-${lawyer.id}`}
        >
          <MessageCircle className="h-4 w-4" />
          {lawyer.isOnline ? "Bắt đầu chat" : "Hiện không khả dụng"}
        </Button>
      </CardContent>
    </Card>
  );
}
