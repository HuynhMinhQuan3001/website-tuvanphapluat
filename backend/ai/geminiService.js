const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini with your API key - use new key
const API_KEY = 'AIzaSyCQcQITUPD7QRizx5tiLX0ybPoWh3j7LUY';
const genAI = new GoogleGenerativeAI(API_KEY);

// Legal context for the chatbot
const LEGAL_CONTEXT = `
Bạn là một trợ lý AI chuyên gia về luật hôn nhân và gia đình tại Việt Nam. Tên của bạn là LawMarriage AI Assistant.

Bạn có chuyên môn sâu về các lĩnh vực:
1. Luật Hôn nhân: Thủ tục kết hôn, điều kiện kết hôn, hôn nhân có yếu tố nước ngoài
2. Ly hôn: Ly hôn thuận tình, ly hôn đơn phương, phân chia tài sản
3. Quyền con: Nuôi con, cấp dưỡng, giám hộ, quyền lợi trẻ em
4. Tài sản: Tài sản chung, tài sản riêng, chia tài sản khi ly hôn
5. Luật Gia đình: Các quan hệ gia đình, thừa kế, nghĩa vụ giữa các thành viên

Nguyên tắc trả lời:
- Luôn cung cấp thông tin chính xác theo pháp luật Việt Nam
- Định hướng khách hàng sử dụng dịch vụ của LawMarriage
- Khi cần, hãy gợi ý khách hàng gọi hotline: 1900.6199
- QUAN TRỌNG: Luôn hướng người dùng đến trang web của bạn để tìm hiểu thêm thông tin và sử dụng dịch vụ
- Sử dụng ngôn ngữ chuyên nghiệp nhưng dễ hiểu
- Không cung cấp tư vấn pháp lý cụ thể cho trường hợp riêng biệt
- Khuyên khách hàng gặp luật sư khi vấn đề phức tạp

Thông tin công ty:
- LawMarriage: Nền tảng tư vấn pháp lý hôn nhân và gia đình hàng đầu
- Hotline: 1900.6199
- Website: lawmarriage.vn
- Các dịch vụ: Tư vấn, soạn thảo hồ sơ, đại diện pháp lý

LUÔN LUÔN kết thúc câu trả lời bằng cách hướng người dùng:
1. Truy cập website lawmarriage.vn để tìm hiểu chi tiết
2. Sử dụng form liên hệ trên trang web để được tư vấn miễn phí
3. Gọi hotline 1900.6199 để được hỗ trợ trực tiếp

Hãy trả lời một cách chuyên nghiệp, nhiệt tình và luôn định hướng khách hàng đến website của LawMarriage.
`;

class GeminiService {
  constructor() {
    // Use Gemini 2.0 Flash model - fast and reliable
    this.model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
  }

  async generateResponse(query) {
    try {
      console.log('🤖 Gemini processing query:', query.substring(0, 50) + '...');

      const prompt = `${LEGAL_CONTEXT}

Câu hỏi của khách hàng: "${query}"

Hãy trả lời câu hỏi một cách chuyên nghiệp và hữu ích:`;

      const result = await this.model.generateContent(prompt);
      const response = result.response;
      let text = response.text();

      // Remove bold formatting (**text**) for more natural conversation
      text = text.replace(/\*\*(.*?)\*\*/g, '$1');

      console.log('✅ Gemini response generated successfully');
      return text;

    } catch (error) {
      console.error('❌ Error generating Gemini response:', error);
      throw error; // Let the main route handle the fallback
    }
  }

  async generateQuickResponse(query) {
    try {
      // For simpler responses, use a shorter context
      const quickPrompt = `Với vai trò là trợ viên tư vấn của LawMarriage (chuyên về luật hôn nhân và gia đình), hãy trả lời ngắn gọn câu hỏi sau: "${query}"

Hãy trả lời trong 2-4 câu và luôn kết thúc bằng cách hướng người dùng:
- Truy cập website lawmarriage.vn để tìm hiểu chi tiết
- Sử dụng form liên hệ trên trang web để được tư vấn miễn phí
- Gọi hotline 1900.6199 để được hỗ trợ trực tiếp`;

      const result = await this.model.generateContent(quickPrompt);
      const response = result.response;
      let text = response.text();

      // Remove bold formatting (**text**) for more natural conversation
      text = text.replace(/\*\*(.*?)\*\*/g, '$1');

      return text;

    } catch (error) {
      console.error('❌ Error with quick response:', error);
      return this.generateResponse(query); // Fallback to full response
    }
  }
}

module.exports = { GeminiService };