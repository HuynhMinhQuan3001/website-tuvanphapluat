import { useState, useEffect } from "react";
import { DocumentTypeSelector } from "./DocumentTypeSelector";
import { ComplaintForm } from "./ComplaintForm";
import { DocumentPreview } from "./DocumentPreview";
import { generateDocx } from "../../utils/generateDocx";
import { ComplaintFormData, type DocumentType } from "../../shared/document-schema";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { ArrowLeft, FileText } from "lucide-react";
import { FileUploadService } from "../../services/fileUploadService";
import { LocalComplaintService } from "../../services/localComplaintService";
import { useToast } from "../ui/use-toast";
import { type FileWithPreview } from "../ui/file-upload";

export function DocumentGenerator() {
  const [selectedType, setSelectedType] = useState<DocumentType | null>(null);
  const [formData, setFormData] = useState<Partial<ComplaintFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [evidenceFiles, setEvidenceFiles] = useState<FileWithPreview[]>([]);
  const [user, setUser] = useState<{ username: string } | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    const username = localStorage.getItem('username');
    if (userStr) {
      try {
        setUser(JSON.parse(userStr));
      } catch {
        username && setUser({ username });
      }
    } else if (username) {
      setUser({ username });
    }
  }, []);

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="p-8 text-center">
            <FileText className="h-16 w-16 mx-auto mb-4 text-gray-400" />
            <h2 className="text-2xl font-semibold mb-2">Yêu cầu đăng nhập</h2>
            <p className="text-gray-600 mb-6">Bạn cần đăng nhập để tạo đơn tố cáo</p>
            <Button onClick={() => window.location.href = '/login'}>
              Đăng nhập ngay
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleFilesChange = (files: FileWithPreview[]) => {
    setEvidenceFiles(files);
  };

  const handleCreateDocument = async (data: ComplaintFormData) => {
    setIsSubmitting(true);

    // Show initial loading toast
    toast({
      title: "Đang xử lý...",
      description: "Vui lòng đợi trong giây lát. Đang tạo đơn tố cáo của bạn.",
    });

    try {
      console.log('Starting document creation with localStorage');
      
      // Lưu đơn vào localStorage thay vì gọi API
      const savedComplaint = LocalComplaintService.saveComplaint(data);
      
      console.log('Document saved to localStorage:', savedComplaint);

      // Show success toast
      toast({
        title: "Thành công!",
        description: "Đơn tố cáo đã được tạo và lưu thành công!",
      });

      setTimeout(() => {
        window.location.href = '/don-da-tao';
      }, 2000);
    } catch (error: any) {
      console.error('Lỗi tạo đơn:', error);
      
      // Show error toast
      toast({
        title: "Lỗi",
        description: error.message || "Không thể tạo đơn. Vui lòng thử lại.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleExportDOCX = async () => {
    if (!formData || !selectedType) {
      toast({ title: "Thiếu dữ liệu", description: "Vui lòng điền đầy đủ thông tin.", variant: "destructive" });
      return;
    }
    try {
      await generateDocx({ ...formData, documentType: selectedType } as ComplaintFormData);
      toast({ title: "Thành công", description: "File DOCX đã được tải xuống!" });
    } catch (error) {
      toast({ title: "Lỗi", description: "Không thể tạo file DOCX.", variant: "destructive" });
    }
  };

  if (!selectedType) {
    return (
      <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-white mb-4">Tạo Đơn Tố Cáo Tự Động</h1>
            <p className="text-xl text-gray-300">Chọn loại đơn bạn muốn tạo</p>
          </div>
          <DocumentTypeSelector onSelect={setSelectedType} />
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 min-h-screen">
      <div className="container mx-auto px-4">
        <Button
          variant="ghost"
          onClick={() => setSelectedType(null)}
          className="mb-8 text-white hover:bg-white/10"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Quay lại chọn loại đơn
        </Button>

        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <ComplaintForm
              documentType={selectedType}
              onChange={setFormData}
              onFilesChange={handleFilesChange}
              onCreateDocument={handleCreateDocument}
              isSubmitting={isSubmitting}
            />
          </div>
          <div className="sticky top-6">
            <DocumentPreview
              data={formData}
              documentType={selectedType}
              onExportDOCX={handleExportDOCX}
              onExportPDF={() => window.print()}
              isExporting={isSubmitting}
            />
          </div>
        </div>
      </div>
    </section>
  );
}