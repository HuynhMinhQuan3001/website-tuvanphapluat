import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Heart, Users, FileText, Briefcase, ArrowRight } from "lucide-react";
import { type DocumentType, documentTypeLabels, documentTypeDescriptions } from "../../shared/document-schema";
import { cn } from "../../lib/utils";

const documentIcons: Record<DocumentType, typeof Heart> = {
  marriage: Heart,
  family: Users,
  civil: FileText,
  labor: Briefcase,
};

interface DocumentTypeCardProps {
  type: DocumentType;
  onSelect: (type: DocumentType) => void;
  selected?: boolean;
}

export function DocumentTypeCard({ type, onSelect, selected }: DocumentTypeCardProps) {
  const Icon = documentIcons[type];
  
  return (
    <Card 
      className={cn(
        "hover-elevate cursor-pointer transition-all duration-200",
        selected && "ring-2 ring-primary"
      )}
      onClick={() => onSelect(type)}
      data-testid={`card-document-type-${type}`}
    >
      <CardContent className="p-6 space-y-4">
        <div className={cn(
          "w-12 h-12 rounded-lg flex items-center justify-center",
          type === "marriage" && "bg-pink-100 dark:bg-pink-900/30",
          type === "family" && "bg-blue-100 dark:bg-blue-900/30",
          type === "civil" && "bg-green-100 dark:bg-green-900/30",
          type === "labor" && "bg-orange-100 dark:bg-orange-900/30"
        )}>
          <Icon className={cn(
            "h-6 w-6",
            type === "marriage" && "text-pink-600 dark:text-pink-400",
            type === "family" && "text-blue-600 dark:text-blue-400",
            type === "civil" && "text-green-600 dark:text-green-400",
            type === "labor" && "text-orange-600 dark:text-orange-400"
          )} />
        </div>
        
        <div className="space-y-2">
          <h3 className="font-semibold text-lg text-foreground">
            {documentTypeLabels[type]}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {documentTypeDescriptions[type]}
          </p>
        </div>

        <Button 
          variant="ghost" 
          className="w-full justify-between group"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(type);
          }}
          data-testid={`button-select-${type}`}
        >
          <span>Tạo đơn</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </CardContent>
    </Card>
  );
}
