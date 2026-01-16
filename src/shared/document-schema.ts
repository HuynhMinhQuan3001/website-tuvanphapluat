import { z } from "zod";

export type DocumentType = "marriage" | "family" | "civil" | "labor";

export const documentTypeLabels: Record<DocumentType, string> = {
  marriage: "Ly hôn & Tài sản hôn nhân",
  family: "Cấp dưỡng & Quyền nuôi con",
  civil: "Tranh chấp hợp đồng dân sự",
  labor: "Khiếu nại lao động",
};

export const documentTypeDescriptions: Record<DocumentType, string> = {
  marriage: "Tạo đơn ly hôn thuận tình, đơn phương, chia tài sản, cấp dưỡng...",
  family: "Đơn yêu cầu cấp dưỡng, thay đổi người trực tiếp nuôi con...",
  civil: "Đơn khởi kiện tranh chấp hợp đồng, bồi thường thiệt hại...",
  labor: "Đơn khiếu nại vi phạm quyền lợi người lao động...",
};

export const complaintFormSchema = z.object({
  documentType: z.enum(["marriage", "family", "civil", "labor"]),
  complainantName: z.string().min(1, "Bắt buộc"),
  complainantDob: z.string().optional(),
  complainantIdNumber: z.string().optional(),
  complainantAddress: z.string().min(1, "Bắt buộc"),
  complainantPhone: z.string().optional(),
  complainantEmail: z.string().email().optional().or(z.literal("")),
  accusedName: z.string().min(1, "Bắt buộc"),
  accusedAddress: z.string().optional(),
  accusedPosition: z.string().optional(),
  accusedOrganization: z.string().optional(),
  incidentDate: z.string().optional(),
  incidentLocation: z.string().optional(),
  complaintContent: z.string().min(10, "Nội dung quá ngắn"),
  evidence: z.string().optional(),
  evidenceFiles: z.array(z.object({
    name: z.string(),
    url: z.string(),
    size: z.number(),
    type: z.string()
  })).optional(),
  demands: z.string().optional(),
  marriageDate: z.string().optional(),
  divorceReason: z.string().optional(),
  childrenInfo: z.string().optional(),
  propertyInfo: z.string().optional(),
  childName: z.string().optional(),
  childDob: z.string().optional(),
  relationshipToChild: z.string().optional(),
  supportAmount: z.string().optional(),
  contractNumber: z.string().optional(),
  contractDate: z.string().optional(),
  damageAmount: z.string().optional(),
  companyName: z.string().optional(),
  jobPosition: z.string().optional(),
  employmentStartDate: z.string().optional(),
  employmentEndDate: z.string().optional(),
  salaryInfo: z.string().optional(),
  laborViolation: z.string().optional(),
});

export type ComplaintFormData = z.infer<typeof complaintFormSchema>;