import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Separator } from "../ui/separator";
import { FileUpload, type FileWithPreview } from "../ui/file-upload";
import {
  complaintFormSchema,
  type ComplaintFormData,
  type DocumentType,
  documentTypeLabels,
} from "../../shared/document-schema";
import { User, UserX, FileText, Calendar, Paperclip } from "lucide-react";
import { useToast } from "../ui/use-toast";

interface ComplaintFormProps {
  documentType: DocumentType;
  onChange?: (data: Partial<ComplaintFormData>) => void;
  onFilesChange?: (files: FileWithPreview[]) => void;
  onCreateDocument?: (data: ComplaintFormData) => void;
  isSubmitting?: boolean;
  // → XÓA HOÀN TOÀN prop onSubmit
}

export function ComplaintForm({ 
  documentType, 
  onChange, 
  onFilesChange, 
  onCreateDocument,
  isSubmitting = false 
}: ComplaintFormProps) {
  const [evidenceFiles, setEvidenceFiles] = useState<FileWithPreview[]>([]);
  const { toast } = useToast();

  const form = useForm<ComplaintFormData>({
    resolver: zodResolver(complaintFormSchema),
    defaultValues: {
      documentType,
      complainantName: "",
      complainantDob: "",
      complainantIdNumber: "",
      complainantAddress: "",
      complainantPhone: "",
      complainantEmail: "",
      accusedName: "",
      accusedAddress: "",
      accusedPosition: "",
      accusedOrganization: "",
      incidentDate: "",
      incidentLocation: "",
      complaintContent: "",
      evidence: "",
      evidenceFiles: [],
      demands: "",
      marriageDate: "",
      divorceReason: "",
      childrenInfo: "",
      propertyInfo: "",
      childName: "",
      childDob: "",
      relationshipToChild: "",
      supportAmount: "",
      contractNumber: "",
      contractDate: "",
      damageAmount: "",
      companyName: "",
      jobPosition: "",
      employmentStartDate: "",
      employmentEndDate: "",
      salaryInfo: "",
      laborViolation: "",
    },
  });

  const watchedValues = form.watch();

  const handleFormChange = () => {
    if (onChange) {
      onChange(watchedValues);
    }
  };

  const handleFilesChange = (files: FileWithPreview[]) => {
    setEvidenceFiles(files);
    // Convert files to the format expected by the schema
    const evidenceFilesData = files.map(file => ({
      name: file.name,
      url: "", // Will be populated after upload
      size: file.size,
      type: file.type
    }));
    form.setValue("evidenceFiles", evidenceFilesData);
    if (onChange) {
      onChange({ ...watchedValues, evidenceFiles: evidenceFilesData });
    }
    if (onFilesChange) {
      onFilesChange(files);
    }
  };

  // const handleSubmit = (data: ComplaintFormData) => {
const handleFormSubmit = (data: ComplaintFormData) => {
  // Cập nhật preview realtime
  if (onChange) {
    onChange(data);
  }

  // Chỉ gọi khi người dùng bấm "Tạo đơn"
  if (onCreateDocument) {
    onCreateDocument(data);
  }
};

  return (
    <Form {...form}>
      <form
      onSubmit={form.handleSubmit(handleFormSubmit)}
        // onSubmit={form.handleSubmit(handleSubmit)}
        onChange={handleFormChange}
        className="space-y-6"
        data-testid="form-complaint"
      >
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <User className="h-5 w-5 text-primary" />
              Thông tin người tố cáo
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="complainantName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Họ và tên *</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Nhập họ và tên"
                        {...field}
                        data-testid="input-complainant-name"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="complainantDob"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ngày sinh</FormLabel>
                    <FormControl>
                      <Input
                        type="date"
                        {...field}
                        data-testid="input-complainant-dob"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="complainantIdNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Số CMND/CCCD</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Nhập số CMND/CCCD"
                        {...field}
                        data-testid="input-complainant-id"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="complainantPhone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Số điện thoại</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Nhập số điện thoại"
                        {...field}
                        data-testid="input-complainant-phone"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="complainantAddress"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Địa chỉ *</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Nhập địa chỉ thường trú"
                      {...field}
                      data-testid="input-complainant-address"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="complainantEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="Nhập địa chỉ email"
                      {...field}
                      data-testid="input-complainant-email"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <UserX className="h-5 w-5 text-destructive" />
              Thông tin người bị tố cáo
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="accusedName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Họ và tên *</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Nhập họ và tên người bị tố cáo"
                        {...field}
                        data-testid="input-accused-name"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="accusedPosition"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Chức vụ</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Nhập chức vụ (nếu có)"
                        {...field}
                        data-testid="input-accused-position"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="accusedOrganization"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Cơ quan/Tổ chức</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Nhập tên cơ quan/tổ chức"
                      {...field}
                      data-testid="input-accused-organization"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="accusedAddress"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Địa chỉ</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Nhập địa chỉ người bị tố cáo"
                      {...field}
                      data-testid="input-accused-address"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        {documentType === "marriage" && (
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="h-5 w-5 text-pink-500" />
                Thông tin hôn nhân
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="marriageDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ngày đăng ký kết hôn</FormLabel>
                      <FormControl>
                        <Input
                          type="date"
                          {...field}
                          data-testid="input-marriage-date"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="divorceReason"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Lý do ly hôn/tranh chấp</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Mô tả lý do"
                        className="min-h-[80px]"
                        {...field}
                        data-testid="input-divorce-reason"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="childrenInfo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Thông tin con chung (nếu có)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Họ tên, ngày sinh, hiện đang ở với ai..."
                        className="min-h-[80px]"
                        {...field}
                        data-testid="input-children-info"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="propertyInfo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Thông tin tài sản chung</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Liệt kê tài sản chung cần phân chia..."
                        className="min-h-[80px]"
                        {...field}
                        data-testid="input-property-info"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
        )}

        {documentType === "family" && (
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="h-5 w-5 text-blue-500" />
                Thông tin gia đình & trẻ em
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="childName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Họ tên trẻ em</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Nhập họ tên trẻ em"
                          {...field}
                          data-testid="input-child-name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="childDob"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ngày sinh của trẻ</FormLabel>
                      <FormControl>
                        <Input
                          type="date"
                          {...field}
                          data-testid="input-child-dob"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="relationshipToChild"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Quan hệ với trẻ em</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="VD: Cha/Mẹ, Ông/Bà, Người giám hộ..."
                        {...field}
                        data-testid="input-relationship"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="supportAmount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mức cấp dưỡng yêu cầu</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="VD: 5.000.000 VNĐ/tháng"
                        {...field}
                        data-testid="input-support-amount"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
        )}

        {documentType === "civil" && (
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="h-5 w-5 text-green-500" />
                Thông tin hợp đồng/tranh chấp dân sự
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="contractNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Số hợp đồng</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Nhập số hợp đồng"
                          {...field}
                          data-testid="input-contract-number"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="contractDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ngày ký hợp đồng</FormLabel>
                      <FormControl>
                        <Input
                          type="date"
                          {...field}
                          data-testid="input-contract-date"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="damageAmount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mức thiệt hại yêu cầu bồi thường</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="VD: 50.000.000 VNĐ"
                        {...field}
                        data-testid="input-damage-amount"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
        )}

        {documentType === "labor" && (
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="h-5 w-5 text-orange-500" />
                Thông tin lao động
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="companyName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tên công ty/doanh nghiệp</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Nhập tên công ty"
                          {...field}
                          data-testid="input-company-name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="jobPosition"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Vị trí công việc</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Nhập vị trí công việc"
                          {...field}
                          data-testid="input-job-position"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="employmentStartDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ngày bắt đầu làm việc</FormLabel>
                      <FormControl>
                        <Input
                          type="date"
                          {...field}
                          data-testid="input-employment-start"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="employmentEndDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ngày kết thúc (nếu có)</FormLabel>
                      <FormControl>
                        <Input
                          type="date"
                          {...field}
                          data-testid="input-employment-end"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="salaryInfo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Thông tin lương</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="VD: 15.000.000 VNĐ/tháng"
                        {...field}
                        data-testid="input-salary-info"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="laborViolation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Hành vi vi phạm lao động</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Mô tả hành vi vi phạm của công ty..."
                        className="min-h-[80px]"
                        {...field}
                        data-testid="input-labor-violation"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <FileText className="h-5 w-5 text-primary" />
              Nội dung tố cáo
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="incidentDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ngày xảy ra sự việc</FormLabel>
                    <FormControl>
                      <Input
                        type="date"
                        {...field}
                        data-testid="input-incident-date"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="incidentLocation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Địa điểm xảy ra</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Nhập địa điểm xảy ra sự việc"
                        {...field}
                        data-testid="input-incident-location"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="complaintContent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nội dung tố cáo *</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Trình bày chi tiết nội dung tố cáo, hành vi vi phạm pháp luật..."
                      className="min-h-[150px]"
                      {...field}
                      data-testid="input-complaint-content"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="evidence"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mô tả chứng cứ, tài liệu kèm theo</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Mô tả chi tiết các chứng cứ, tài liệu bạn có..."
                      className="min-h-[80px]"
                      {...field}
                      data-testid="input-evidence"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Tạm thời ẩn tính năng upload file để tránh lỗi */}
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
              <p className="text-sm text-yellow-800">
                <strong>Lưu ý:</strong> Tính năng tải lên tệp chứng cứ đang tạm thời vô hiệu hóa để cải thiện hệ thống.
                Bạn có thể mô tả chi tiết các chứng cứ trong phần "Mô tả chứng cứ, tài liệu kèm theo" ở trên.
              </p>
            </div>

            <FormField
              control={form.control}
              name="demands"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Yêu cầu giải quyết</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Nêu rõ các yêu cầu, đề nghị của bạn..."
                      className="min-h-[80px]"
                      {...field}
                      data-testid="input-demands"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <div className="flex justify-end gap-4 pt-6">
  <Button
    type="button"
    variant="outline"
    size="lg"
    onClick={async () => {
      const valid = await form.trigger();
      if (valid && onChange) onChange(form.getValues());
    }}
  >
    Xem trước đơn
  </Button>

  <Button type="submit" size="lg" disabled={isSubmitting}>
    {isSubmitting ? "Đang tạo..." : "Tạo đơn"}
  </Button>
</div>
      </form>
    </Form>
  );
}
