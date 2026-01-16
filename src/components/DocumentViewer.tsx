import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { LocalComplaintService, type SavedComplaint } from "../services/localComplaintService";
import { documentTypeLabels, type ComplaintFormData, type DocumentType } from "../shared/document-schema";
import { useToast } from "./ui/use-toast";
import {
  ArrowLeft,
  Edit,
  Save,
  X,
  Download,
  FileText,
  User,
  Calendar,
  MapPin,
  Paperclip
} from "lucide-react";
import { ComplaintForm } from "./document-generator/ComplaintForm";
import { DocumentPreview } from "./document-generator/DocumentPreview";
interface DocumentViewerProps {
  complaintId?: string;
  complaint?: SavedComplaint;
  onBack: () => void;
  onEdit?: (complaint: SavedComplaint) => void;
}

export function DocumentViewer({ complaintId, complaint: initialComplaint, onBack, onEdit }: DocumentViewerProps) {
  const [user, setUser] = useState<{ username: string } | null>(null);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    const username = localStorage.getItem('username');
    
    if (userStr) {
      try {
        const userData = JSON.parse(userStr);
        setUser(userData);
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    } else if (username) {
      setUser({ username });
    }
  }, []);
  const [complaint, setComplaint] = useState<SavedComplaint | null>(initialComplaint || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editFormData, setEditFormData] = useState<Partial<ComplaintFormData>>({});
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (complaintId && !initialComplaint) {
      loadComplaint();
    } else if (initialComplaint) {
      // If we have initial complaint data, set it up for editing
      // Use destructuring to exclude fields that aren't part of ComplaintFormData
      const { id, createdAt, updatedAt, ...formData } = initialComplaint;
      setEditFormData(formData);
    }
  }, [complaintId, initialComplaint]);

  const loadComplaint = () => {
    if (!complaintId) return;
 
    try {
      setLoading(true);
      const savedComplaint = LocalComplaintService.getComplaint(complaintId);
      
      if (savedComplaint) {
        setComplaint(savedComplaint);
        // Set form data for editing - ensure all fields are included
        // Use destructuring to exclude fields that aren't part of ComplaintFormData
        const { id, createdAt, updatedAt, ...formData } = savedComplaint;
        setEditFormData(formData);
      } else {
        setError("Không tìm thấy đơn");
      }
    } catch (err) {
      setError("Đã xảy ra lỗi khi tải thông tin đơn");
      console.error('Error loading complaint:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = async (data: ComplaintFormData) => {
    if (!complaint?.id) return;
 
    try {
      setIsSaving(true);
      const updatedComplaint = LocalComplaintService.updateComplaint(complaint.id, data);
      
      if (updatedComplaint) {
        toast({
          title: "Thành công",
          description: "Đơn đã được cập nhật thành công",
        });
        setIsEditing(false);
        // Refresh complaint data
        setComplaint(updatedComplaint);
      } else {
        toast({
          title: "Lỗi",
          description: "Không thể cập nhật đơn",
          variant: "destructive",
        });
      }
    } catch (err) {
      toast({
        title: "Lỗi",
        description: "Đã xảy ra lỗi khi cập nhật đơn",
        variant: "destructive",
      });
      console.error('Error updating complaint:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleDownload = () => {
    if (!complaint) return;
    
    // Import generateDocx dynamically to avoid circular imports
    import("../utils/generateDocx").then(({ generateDocx }) => {
      generateDocx(complaint);
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="p-8 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Đang tải thông tin đơn...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !complaint) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="p-8 text-center">
            <FileText className="h-16 w-16 mx-auto mb-4 text-red-400" />
            <h2 className="text-xl font-semibold mb-2 text-red-600">Đã xảy ra lỗi</h2>
            <p className="text-gray-600 mb-4">{error || "Không tìm thấy thông tin đơn"}</p>
            <Button onClick={onBack}>Quay lại</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Use complaint data directly
  const complaintData = complaint;

  if (isEditing) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={handleCancel}>
              <X className="h-4 w-4 mr-2" />
              Hủy
            </Button>
            <h1 className="text-2xl font-bold">Chỉnh sửa đơn</h1>
          </div>
          <Button 
            onClick={() => handleSave(editFormData as ComplaintFormData)}
            disabled={isSaving}
          >
            <Save className="h-4 w-4 mr-2" />
            {isSaving ? "Đang lưu..." : "Lưu thay đổi"}
          </Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <ComplaintForm
              documentType={complaint.documentType}
              onCreateDocument={handleSave}
              onChange={setEditFormData}
            />
          </div>
          <div>
            <DocumentPreview
              data={{...complaint, ...editFormData}}
              documentType={complaint.documentType}
              onExportDOCX={() => {}}
              onExportPDF={() => {}}
              isExporting={isSaving}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Quay lại
          </Button>
          <h1 className="text-2xl font-bold">
            Đơn tố cáo - {documentTypeLabels[complaint.documentType] || complaint.documentType}
          </h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleDownload}>
            <Download className="h-4 w-4 mr-2" />
            Tải xuống
          </Button>
          {user && (
            <Button variant="outline" onClick={handleEdit}>
              <Edit className="h-4 w-4 mr-2" />
              Chỉnh sửa
            </Button>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Thông tin chung */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Thông tin chung
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary">
                  {documentTypeLabels[complaint.documentType]}
                </Badge>
                <Badge variant="outline">
                  {complaint.evidenceFiles?.length || 0} file đính kèm
                </Badge>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-600">Ngày tạo:</span>
                  <span>{formatDate(complaint.createdAt)}</span>
                </div>
                {complaint.updatedAt !== complaint.createdAt && (
                  <div className="flex items-center gap-2">
                    <Edit className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-600">Cập nhật:</span>
                    <span>{formatDate(complaint.updatedAt)}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Thông tin người tố cáo */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Thông tin người tố cáo
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <span className="text-sm text-gray-600">Họ và tên:</span>
                  <p className="font-medium">{complaintData.complainantName || "Chưa cung cấp"}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Ngày sinh:</span>
                  <p className="font-medium">{complaintData.complainantDob || "Chưa cung cấp"}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Số CMND/CCCD:</span>
                  <p className="font-medium">{complaintData.complainantIdNumber || "Chưa cung cấp"}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Số điện thoại:</span>
                  <p className="font-medium">{complaintData.complainantPhone || "Chưa cung cấp"}</p>
                </div>
              </div>
              <div>
                <span className="text-sm text-gray-600">Địa chỉ:</span>
                <p className="font-medium">{complaintData.complainantAddress || "Chưa cung cấp"}</p>
              </div>
              <div>
                <span className="text-sm text-gray-600">Email:</span>
                <p className="font-medium">{complaintData.complainantEmail || "Chưa cung cấp"}</p>
              </div>
            </CardContent>
          </Card>

          {/* Thông tin người bị tố cáo */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-red-500" />
                Thông tin người bị tố cáo
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <span className="text-sm text-gray-600">Họ và tên:</span>
                  <p className="font-medium">{complaintData.accusedName || "Chưa cung cấp"}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Chức vụ:</span>
                  <p className="font-medium">{complaintData.accusedPosition || "Chưa cung cấp"}</p>
                </div>
              </div>
              <div>
                <span className="text-sm text-gray-600">Cơ quan/Tổ chức:</span>
                <p className="font-medium">{complaintData.accusedOrganization || "Chưa cung cấp"}</p>
              </div>
              <div>
                <span className="text-sm text-gray-600">Địa chỉ:</span>
                <p className="font-medium">{complaintData.accusedAddress || "Chưa cung cấp"}</p>
              </div>
            </CardContent>
          </Card>

          {/* Nội dung tố cáo */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Nội dung tố cáo
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">Ngày xảy ra:</span>
                  <span>{complaintData.incidentDate || "Chưa cung cấp"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">Địa điểm:</span>
                  <span>{complaintData.incidentLocation || "Chưa cung cấp"}</span>
                </div>
              </div>
              
              <div>
                <span className="text-sm text-gray-600">Nội dung chi tiết:</span>
                <div className="mt-2 p-4 bg-gray-50 rounded-lg">
                  <p className="whitespace-pre-wrap">{complaintData.complaintContent || "Chưa cung cấp"}</p>
                </div>
              </div>

              <div>
                <span className="text-sm text-gray-600">Chứng cứ kèm theo:</span>
                <div className="mt-2 p-4 bg-gray-50 rounded-lg">
                  <p className="whitespace-pre-wrap">{complaintData.evidence || "Chưa cung cấp"}</p>
                </div>
              </div>

              <div>
                <span className="text-sm text-gray-600">Yêu cầu giải quyết:</span>
                <div className="mt-2 p-4 bg-gray-50 rounded-lg">
                  <p className="whitespace-pre-wrap">{complaintData.demands || "Chưa cung cấp"}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* File đính kèm */}
          {complaint.evidenceFiles && complaint.evidenceFiles.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Paperclip className="h-5 w-5" />
                  File đính kèm ({complaint.evidenceFiles.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {complaint.evidenceFiles.map((file: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="h-4 w-4 text-gray-400" />
                        <div>
                          <p className="font-medium">{file.name}</p>
                          <p className="text-sm text-gray-500">
                            {(file.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" asChild>
                        <a href={file.url} target="_blank" rel="noopener noreferrer">
                          Xem
                        </a>
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Preview */}
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle>Xem trước</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-gray-600 mb-4">
                Đây là xem trước đơn của bạn. Bạn có thể tải xuống hoặc chỉnh sửa nếu cần.
              </div>
              <DocumentPreview
                data={complaintData}
                documentType={complaint.documentType}
                onExportDOCX={handleDownload}
                onExportPDF={() => window.print()}
                isExporting={false}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}