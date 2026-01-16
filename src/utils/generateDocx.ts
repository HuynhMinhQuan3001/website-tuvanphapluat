import { Document, Packer, Paragraph, TextRun, HeadingLevel } from "docx";
import { saveAs } from "file-saver";
import { ComplaintFormData } from "../shared/document-schema";
import { format } from "date-fns";
import { vi } from "date-fns/locale";

export const generateDocx = async (data: ComplaintFormData) => {
  try {
    console.log('Generating DOCX with data:', data);
    
    const today = format(new Date(), "dd 'tháng' MM 'năm' yyyy", { locale: vi });

    const doc = new Document({
      sections: [{
        children: [
          new Paragraph({
            alignment: "center",
            children: [
              new TextRun({ text: "CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM", bold: true }),
            ],
          }),
          new Paragraph({
            alignment: "center",
            children: [
              new TextRun({ text: "Độc lập - Tự do - Hạnh phúc", bold: true }),
            ],
          }),
          new Paragraph({
            alignment: "center",
            children: [
              new TextRun({ text: "-----------------", bold: true }),
            ],
          }),
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            alignment: "center",
            children: [new TextRun({ text: "ĐƠN TỐ CÁO", bold: true })],
          }),
          new Paragraph({
            children: [new TextRun({ text: `V/v: ${data.documentType === "marriage" ? "Ly hôn & phân chia tài sản" : "Khiếu nại"}`, italics: true })],
            alignment: "center",
          }),
          new Paragraph({ text: `Kính gửi: Tòa án nhân dân có thẩm quyền`, alignment: "right" }),
          new Paragraph({ children: [new TextRun("")] }), // space

          new Paragraph({
            children: [
              new TextRun({ text: "I. THÔNG TIN NGƯỜI LÀM ĐƠN:", bold: true })
            ]
          }),
          new Paragraph({ text: `Họ và tên: ${data.complainantName || ''}` }),
          new Paragraph({ text: data.complainantDob ? `Ngày sinh: ${format(new Date(data.complainantDob), "dd/MM/yyyy")}` : "" }),
          new Paragraph({ text: data.complainantIdNumber ? `CMND/CCCD: ${data.complainantIdNumber}` : "" }),
          new Paragraph({ text: `Địa chỉ: ${data.complainantAddress || ''}` }),
          new Paragraph({ text: data.complainantPhone ? `Điện thoại: ${data.complainantPhone}` : "" }),

          new Paragraph({ children: [new TextRun("")] }),
          new Paragraph({
            children: [
              new TextRun({ text: "II. THÔNG TIN NGƯỜI BỊ TỐ CÁO:", bold: true })
            ]
          }),
          new Paragraph({ text: `Họ và tên: ${data.accusedName || ''}` }),
          new Paragraph({ text: data.accusedAddress ? `Địa chỉ: ${data.accusedAddress}` : "" }),

          new Paragraph({ children: [new TextRun("")] }),
          new Paragraph({
            children: [
              new TextRun({ text: "III. NỘI DUNG TỐ CÁO:", bold: true })
            ]
          }),
          new Paragraph({ text: data.complaintContent || "" }),

          ...(data.evidence ? [
            new Paragraph({ children: [new TextRun("")] }),
            new Paragraph({
              children: [
                new TextRun({ text: "IV. CHỨNG CỨ KÈM THEO:", bold: true })
              ]
            }),
            new Paragraph({ text: data.evidence })
          ] : []),

          ...(data.evidenceFiles && data.evidenceFiles.length > 0 ? [
            new Paragraph({ children: [new TextRun("")] }),
            new Paragraph({
              children: [
                new TextRun({ text: "V. TỆP ĐÍNH KÈM:", bold: true })
              ]
            }),
            ...data.evidenceFiles.map((file, index) =>
              new Paragraph({
                text: `${index + 1}. ${file.name} (${Math.round(file.size / 1024)} KB)`
              })
            )
          ] : []),

          new Paragraph({ children: [new TextRun("")] }),
          new Paragraph({
            children: [
              new TextRun({ text: "Tôi xin cam đoan nội dung trên là đúng sự thật và chịu trách nhiệm trước pháp luật.", italics: true })
            ]
          }),

          new Paragraph({ children: [new TextRun("")] }),
          new Paragraph({ text: `${today}`, alignment: "right" }),
          new Paragraph({
            alignment: "right",
            children: [
              new TextRun({ text: "NGƯỜI LÀM ĐƠN", bold: true })
            ]
          }),
          new Paragraph({ children: [new TextRun("")] }),
          new Paragraph({ children: [new TextRun("")] }),
          new Paragraph({
            alignment: "right",
            children: [
              new TextRun({ text: data.complainantName || '', bold: true })
            ]
          }),
        ],
      }],
    });

    console.log('Creating blob...');
    const blob = await Packer.toBlob(doc);
    console.log('Saving file...');
    saveAs(blob, `Don-To-Cao-${(data.complainantName || 'unknown').replace(/\s+/g, "_")}.docx`);
    console.log('DOCX generated successfully');
  } catch (error) {
    console.error('Error generating DOCX:', error);
    console.error('Error stack:', (error as Error).stack);
    throw error;
  }
};