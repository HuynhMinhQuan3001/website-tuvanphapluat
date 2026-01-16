import { useState } from "react";
import { DocumentManager } from "./DocumentManager";
import { DocumentViewer } from "./DocumentViewer";
import { type SavedComplaint } from "../services/localComplaintService";

type View = "list" | "detail";

export function DocumentManagementPage() {
  const [currentView, setCurrentView] = useState<View>("list");
  const [selectedComplaint, setSelectedComplaint] = useState<SavedComplaint | null>(null);
  const [selectedComplaintId, setSelectedComplaintId] = useState<string | null>(null);

  const handleViewComplaint = (complaint: SavedComplaint) => {
    setSelectedComplaint(complaint);
    setCurrentView("detail");
  };

  const handleEditComplaint = (complaint: SavedComplaint) => {
    setSelectedComplaint(complaint);
    setCurrentView("detail");
  };

  const handleBack = () => {
    setCurrentView("list");
    setSelectedComplaint(null);
    setSelectedComplaintId(null);
  };

  if (currentView === "detail") {
    return (
      <DocumentViewer
        complaint={selectedComplaint || undefined}
        complaintId={selectedComplaintId || undefined}
        onBack={handleBack}
        onEdit={handleEditComplaint}
      />
    );
  }

  return (
    <DocumentManager
      onViewComplaint={handleViewComplaint}
      onEditComplaint={handleEditComplaint}
    />
  );
}