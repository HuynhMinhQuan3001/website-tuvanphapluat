import { DocumentTypeCard } from "./DocumentTypeCard";
import { DocumentType } from "../../shared/document-schema";

const types: DocumentType[] = ["marriage", "family", "civil", "labor"];

interface Props {
  onSelect: (type: DocumentType) => void;
}

export function DocumentTypeSelector({ onSelect }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
      {types.map((type) => (
        <DocumentTypeCard key={type} type={type} onSelect={onSelect} />
      ))}
    </div>
  );
}