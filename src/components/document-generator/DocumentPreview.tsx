import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import { ScrollArea } from "../ui/scroll-area";
import { FileText, Download, Paperclip, File, Image as ImageIcon } from "lucide-react";
import {
  type ComplaintFormData,
  type DocumentType,
  documentTypeLabels,
} from "../../shared/document-schema";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { FileUploadService } from "../../services/fileUploadService";

interface DocumentPreviewProps {
  data: Partial<ComplaintFormData>;
  documentType: DocumentType;
  onExportPDF: () => void;
  onExportDOCX: () => void;
  isExporting?: boolean;
}

export function DocumentPreview({
  data,
  documentType,
  onExportPDF,
  onExportDOCX,
  isExporting,
}: DocumentPreviewProps) {
  const today = format(new Date(), "dd 'tháng' MM 'năm' yyyy", { locale: vi });

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "";
    try {
      return format(new Date(dateStr), "dd/MM/yyyy");
    } catch {
      return dateStr;
    }
  };

  return (
    <Card className="sticky top-20">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <CardTitle className="flex items-center gap-2 text-lg">
            <FileText className="h-5 w-5 text-primary" />
            Xem trước đơn
          </CardTitle>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onExportDOCX}
              disabled={isExporting}
              className="gap-1"
              data-testid="button-export-docx"
            >
              <Download className="h-4 w-4" />
              DOCX
            </Button>
            <Button
              size="sm"
              onClick={onExportPDF}
              disabled={isExporting}
              className="gap-1"
              data-testid="button-export-pdf"
            >
              <Download className="h-4 w-4" />
              PDF
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[600px] pr-4">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-lg border text-sm leading-relaxed space-y-4 font-serif">
            <div className="text-center space-y-2">
              <p className="font-bold">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</p>
              <p className="font-semibold">Độc lập - Tự do - Hạnh phúc</p>
              <div className="w-24 h-0.5 bg-foreground mx-auto my-2" />
            </div>

            <div className="text-center mt-6">
              <h2 className="text-lg font-bold uppercase">ĐƠN TỐ CÁO</h2>
              <p className="text-muted-foreground">
                (Về việc: {documentTypeLabels[documentType]})
              </p>
            </div>

            <div className="text-right mt-4">
              <p className="italic">Kính gửi: Cơ quan có thẩm quyền</p>
            </div>

            <Separator className="my-4" />

            <div className="space-y-3">
              <p className="font-semibold">I. NGƯỜI TỐ CÁO:</p>
              <p>Họ và tên: {data.complainantName || "_______________"}</p>
              <p>Ngày sinh: {formatDate(data.complainantDob) || "_______________"}</p>
              <p>Số CMND/CCCD: {data.complainantIdNumber || "_______________"}</p>
              <p>Địa chỉ: {data.complainantAddress || "_______________"}</p>
              <p>Số điện thoại: {data.complainantPhone || "_______________"}</p>
              <p>Email: {data.complainantEmail || "_______________"}</p>
            </div>

            <div className="space-y-3">
              <p className="font-semibold">II. NGƯỜI BỊ TỐ CÁO:</p>
              <p>Họ và tên: {data.accusedName || "_______________"}</p>
              <p>Chức vụ: {data.accusedPosition || "_______________"}</p>
              <p>Cơ quan/Tổ chức: {data.accusedOrganization || "_______________"}</p>
              <p>Địa chỉ: {data.accusedAddress || "_______________"}</p>
            </div>

            {documentType === "marriage" && (
              <div className="space-y-3">
                <p className="font-semibold">III. THÔNG TIN HÔN NHÂN:</p>
                <p>Ngày đăng ký kết hôn: {formatDate(data.marriageDate) || "_______________"}</p>
                <p>Lý do tranh chấp: {data.divorceReason || "_______________"}</p>
                <p>Thông tin con chung: {data.childrenInfo || "_______________"}</p>
                <p>Tài sản chung: {data.propertyInfo || "_______________"}</p>
              </div>
            )}

            {documentType === "family" && (
              <div className="space-y-3">
                <p className="font-semibold">III. THÔNG TIN GIA ĐÌNH & TRẺ EM:</p>
                <p>Họ tên trẻ em: {data.childName || "_______________"}</p>
                <p>Ngày sinh của trẻ: {formatDate(data.childDob) || "_______________"}</p>
                <p>Quan hệ với trẻ: {data.relationshipToChild || "_______________"}</p>
                <p>Mức cấp dưỡng yêu cầu: {data.supportAmount || "_______________"}</p>
              </div>
            )}

            {documentType === "civil" && (
              <div className="space-y-3">
                <p className="font-semibold">III. THÔNG TIN HỢP ĐỒNG:</p>
                <p>Số hợp đồng: {data.contractNumber || "_______________"}</p>
                <p>Ngày ký: {formatDate(data.contractDate) || "_______________"}</p>
                <p>Mức thiệt hại yêu cầu bồi thường: {data.damageAmount || "_______________"}</p>
              </div>
            )}

            {documentType === "labor" && (
              <div className="space-y-3">
                <p className="font-semibold">III. THÔNG TIN LAO ĐỘNG:</p>
                <p>Công ty: {data.companyName || "_______________"}</p>
                <p>Vị trí: {data.jobPosition || "_______________"}</p>
                <p>
                  Ngày bắt đầu làm việc:{" "}
                  {formatDate(data.employmentStartDate) || "_______________"}
                </p>
                <p>Ngày kết thúc: {formatDate(data.employmentEndDate) || "_______________"}</p>
                <p>Mức lương: {data.salaryInfo || "_______________"}</p>
                <p>Vi phạm lao động: {data.laborViolation || "_______________"}</p>
              </div>
            )}

            <div className="space-y-3">
              <p className="font-semibold">
                {documentType === "marriage" ||
                documentType === "family" ||
                documentType === "civil" ||
                documentType === "labor"
                  ? "IV"
                  : "III"}
                . NỘI DUNG TỐ CÁO:
              </p>
              <p>Ngày xảy ra sự việc: {formatDate(data.incidentDate) || "_______________"}</p>
              <p>Địa điểm: {data.incidentLocation || "_______________"}</p>
              <p className="whitespace-pre-wrap">
                {data.complaintContent ||
                  "Nội dung tố cáo sẽ được hiển thị ở đây..."}
              </p>
            </div>

            <div className="space-y-3">
              <p className="font-semibold">CHỨNG CỨ KÈM THEO:</p>
              <p className="whitespace-pre-wrap">{data.evidence || "_______________"}</p>
            </div>

            {data.evidenceFiles && data.evidenceFiles.length > 0 && (
              <div className="space-y-3">
                <p className="font-semibold flex items-center gap-2">
                  <Paperclip className="h-4 w-4" />
                  TỆP ĐÍNH KÈM:
                </p>
                <div className="space-y-2">
                  {data.evidenceFiles.map((file, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 bg-muted rounded">
                      {file.type.startsWith('image/') ? (
                        <ImageIcon className="h-4 w-4 text-blue-500" />
                      ) : (
                        <File className="h-4 w-4 text-gray-500" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{file.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {FileUploadService.formatFileSize(file.size)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-3">
              <p className="font-semibold">YÊU CẦU GIẢI QUYẾT:</p>
              <p className="whitespace-pre-wrap">{data.demands || "_______________"}</p>
            </div>

            <div className="mt-8 space-y-4">
              <p>
                Tôi xin cam đoan những nội dung tố cáo trên đây là đúng sự thật
                và xin chịu trách nhiệm trước pháp luật về nội dung tố cáo của
                mình.
              </p>
              <p>
                Kính đề nghị quý cơ quan xem xét và giải quyết theo quy định của
                pháp luật.
              </p>
            </div>

            <div className="mt-8 flex justify-between">
              <div className="text-center">
                <p className="font-semibold">TÀI LIỆU KÈM THEO</p>
                <p className="text-muted-foreground text-xs mt-1">
                  (Nếu có)
                </p>
                {data.evidenceFiles && data.evidenceFiles.length > 0 && (
                  <div className="mt-2 text-xs text-left max-w-[200px]">
                    {data.evidenceFiles.map((file, index) => (
                      <p key={index} className="truncate">- {file.name}</p>
                    ))}
                  </div>
                )}
              </div>
              <div className="text-center">
                <p className="italic">_______, ngày {today}</p>
                <p className="font-semibold mt-2">NGƯỜI TỐ CÁO</p>
                <p className="text-muted-foreground text-xs mt-1">
                  (Ký và ghi rõ họ tên)
                </p>
                <p className="mt-12 font-medium">
                  {data.complainantName || "_______________"}
                </p>
              </div>
            </div>
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
