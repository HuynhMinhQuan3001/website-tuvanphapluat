// src/pages/DocumentGenerator.tsx
import React, { useState } from 'react';
import { ComplaintForm } from './document-generator/ComplaintForm';
import { DocumentPreview } from './document-generator/DocumentPreview';
import { DocumentTypeCard } from './document-generator/DocumentTypeCard';
import { Button } from './ui/button';
import { ArrowLeft, FileText } from 'lucide-react';
import { type DocumentType, type ComplaintFormData } from '../shared/document-schema';
import { useToast } from './ui/use-toast';
import { saveAs } from 'file-saver';
import { Packer, Document, Paragraph, TextRun, HeadingLevel } from 'docx';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

type Step = 'select' | 'form' | 'preview';

export default function DocumentGenerator() {
  const [step, setStep] = useState<Step>('select');
  const [selectedType, setSelectedType] = useState<DocumentType | null>(null);
  const [formData, setFormData] = useState<Partial<ComplaintFormData>>({});
  const [isExporting, setIsExporting] = useState(false);
  const { toast } = useToast();

  // Lấy thông tin user nếu đã đăng nhập
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const handleSelectType = (type: DocumentType) => {
    setSelectedType(type);
    setFormData(prev => ({ ...prev, documentType: type }));
    // Tự động điền thông tin nếu đã đăng nhập
    if (user) {
      setFormData(prev => ({
        ...prev,
        complainantName: user.fullName || user.username || '',
        complainantEmail: user.email || '',
        complainantPhone: user.phone || '',
      }));
    }
    setStep('form');
  };

  const handleFormSubmit = (data: ComplaintFormData) => {
    setFormData(data);
    setStep('preview');
  };

  const generateDOCX = async () => {
    if (!formData.complainantName || !formData.complainantAddress) {
      toast({ title: "Thiếu thông tin", description: "Vui lòng nhập đầy đủ thông tin người làm đơn", variant: "destructive" });
      return;
    }

    setIsExporting(true);
    try {
      const doc = new Document({
        sections: [{
          children: [
            new Paragraph({
              alignment: "center",
              children: [
                new TextRun({ text: "CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM", bold: true }),
                new Paragraph({ text: "Độc lập - Tự do - Hạnh phúc", bold: true, alignment: "center" }),
                new Paragraph({ text: "-----------------", alignment: "center" }),
              ]
            }),
            new Paragraph({
              heading: HeadingLevel.HEADING_1,
              alignment: "center",
              children: [new TextRun({ text: "ĐƠN TỐ CÁO / ĐƠN YÊU CẦU", bold: true })]
            }),
            new Paragraph({
              children: [new TextRun({ text: `V/v: ${formData.documentType === 'marriage' ? 'Ly hôn & phân chia tài sản' : formData.documentType === 'family' ? 'Cấp dưỡng con cái' : formData.documentType === 'civil' ? 'Tranh chấp dân sự' : 'Tranh chấp lao động'}`, italics: true })]
            }),
            new Paragraph({ text: "" }),
            new Paragraph({ text: "Kính gửi: Tòa án nhân dân có thẩm quyền", bold: true }),
            new Paragraph({ text: "" }),
            new Paragraph({ text: "I. THÔNG TIN NGƯỜI LÀM ĐƠN:", bold: true }),
            new Paragraph(`- Họ và tên: ${formData.complainantName}`),
            formData.complainantDob && new Paragraph(`- Ngày sinh: ${format(new Date(formData.complainantDob), 'dd/MM/yyyy')}`),
            formData.complainantIdNumber && new Paragraph(`- CMND/CCCD: ${formData.complainantIdNumber}`),
            new Paragraph(`- Địa chỉ: ${formData.complainantAddress}`),
            formData.complainantPhone && new Paragraph(`- Điện thoại: ${formData.complainantPhone}`),
            new Paragraph({ text: "" }),
            new Paragraph({ text: "II. NỘI DUNG VỤ VIỆC:", bold: true }),
            new Paragraph({ text: formData.complaintContent || "..." }),
            new Paragraph({ text: "" }),
            new Paragraph({ text: "III. YÊU CẦU GIẢI QUYẾT:", bold: true }),
            new Paragraph({ text: formData.demands || "..." }),
            new Paragraph({ text: "" }),
            new Paragraph({ text: "Tôi xin cam kết những nội dung trên là hoàn toàn đúng sự thật và chịu trách nhiệm trước pháp luật." }),
            new Paragraph({ text: "" }),
            new Paragraph({
              alignment: "right",
              children: [
                new TextRun({ text: `Ngày ${format(new Date(), 'dd', { locale: vi })} tháng ${format(new Date(), 'MM', { locale: vi })} năm ${format(new Date(), 'yyyy')}`, italics: true }),
                new Paragraph({ text: "NGƯỜI LÀM ĐƠN", bold: true, alignment: "right" }),
                new Paragraph({ text: formData.complainantName || "", alignment: "right" }),
              ]
            }),
          ]
        }]
      });

      const blob = await Packer.toBlob(doc);
      saveAs(blob, `Don_${formData.documentType === 'marriage' ? 'LyHon' : formData.documentType === 'family' ? 'CapDuong' : formData.documentType === 'civil' ? 'DanSu' : 'LaoDong'}_${formData.complainantName || 'Khach'}_${format(new Date(), 'ddMMYYYY')}.docx`);

      toast({ title: "Thành công!", description: "Đã tải file DOCX về máy" });
    } catch (err) {
      toast({ title: "Lỗi", description: "Không thể tạo file DOCX", variant: "destructive" });
    } finally {
      setIsExporting(false);
    }
  };

  const generatePDF = () => {
    toast({ title: "Sắp có!", description: "Tính năng xuất PDF đang phát triển", variant: "default" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-teal-400">
            <FileText className="inline-block h-12 w-12 mr-3" />
            Tạo Đơn Pháp Lý Tự Động
          </h1>
          <p className="text-xl text-gray-300">Chỉ 3 bước: Chọn loại đơn → Nhập thông tin → Tải về ngay!</p>
        </div>

        {step === 'select' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <DocumentTypeCard type="marriage" onSelect={handleSelectType} />
            <DocumentTypeCard type="family" onSelect={handleSelectType} />
            <DocumentTypeCard type="civil" onSelect={handleSelectType} />
            <DocumentTypeCard type="labor" onSelect={handleSelectType} />
          </div>
        )}

        {step === 'form' && selectedType && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Button
                variant="ghost"
                onClick={() => setStep('select')}
                className="mb-6 text-white hover:bg-white/10"
              >
                <ArrowLeft className="mr-2 h-4 w-4" /> Quay lại chọn loại đơn
              </Button>
              <ComplaintForm
                documentType={selectedType}
                onCreateDocument={handleFormSubmit}
                onChange={setFormData}
              />
            </div>
            <div className="hidden lg:block">
              <DocumentPreview
                data={formData}
                documentType={selectedType}
                onExportDOCX={generateDOCX}
                onExportPDF={generatePDF}
                isExporting={isExporting}
              />
            </div>
          </div>
        )}

        {step === 'preview' && selectedType && (
          <div className="max-w-5xl mx-auto">
            <Button
              variant="ghost"
              onClick={() => setStep('form')}
              className="mb-6 text-white hover:bg-white/10"
            >
              <ArrowLeft className="mr-2 h-4 w-4" /> Sửa lại thông tin
            </Button>
            <DocumentPreview
              data={formData}
              documentType={selectedType}
              onExportDOCX={generateDOCX}
              onExportPDF={generatePDF}
              isExporting={isExporting}
            />
          </div>
        )}
      </div>
    </div>
  );
}