# LawMarriage - Nền Tảng Tư Vấn Pháp Lý Trực Tuyến

## Giới Thiệu

LawMarriage là nền tảng tư vấn pháp lý trực tuyến toàn diện, chuyên sâu về các lĩnh vực Luật Hôn nhân, Luật Gia đình, Luật Dân sự và Luật Lao động. Với công nghệ AI tiên tiến và đội ngũ luật sư chuyên môn, chúng tôi mang đến giải pháp pháp lý tiện lợi, nhanh chóng và hiệu quả cho mọi khách hàng.

##  Tính Năng Nổi Bật

###  Trò Chuyện & Tư Vấn Trực Tuyến
- Chatbot AI thông minh: Tư vấn pháp lý 24/7 với công nghệ RAG (Retrieval-Augmented Generation)
- Kết nối với luật sư: Trò chuyện trực tiếp với đội ngũ luật sư chuyên môn
- Lịch sử trò chuyện: Lưu trữ toàn bộ cuộc hội thoại để tham khảo sau này
- Tư vấn đa lĩnh vực: Hỗ trợ các vấn đề về hôn nhân, gia đình, dân sự và lao động

###  Tạo Đơn Pháp Lý Tự Động
- Tạo đơn tố cáo: Tự động tạo các loại đơn tố cáo pháp lý
- Tạo đơn khiếu nại: Hỗ trợ soạn thảo đơn khiếu nại chuyên nghiệp
- Xem trước và chỉnh sửa: Xem trước trực tiếp trước khi xuất file
- Xuất file đa định dạng: Tải xuống file DOCX hoặc PDF
- Lưu trữ an toàn: Lưu trữ đơn đã tạo vào tài khoản người dùng

###  Quản Lý Hành Chính Toàn Diện
- Dashboard quản trị: Giao diện quản lý trực quan cho admin
- Quản lý người dùng: Theo dõi và quản lý toàn bộ người dùng hệ thống
- Quản lý tài liệu: Tổ chức và quản lý các tài liệu pháp lý
- Theo dõi yêu cầu: Quản lý trạng thái các yêu cầu tư vấn
- Thống kê và báo cáo: Phân tích dữ liệu và tạo báo cáo tự động

###  Tìm Kiếm Pháp Lý Thông Minh
- Tìm kiếm theo ngữ nghĩa: Tìm kiếm tài liệu pháp lý bằng AI
- Phân loại tài liệu: Sắp xếp tài liệu theo lĩnh vực, loại, và mức độ liên quan
- Gợi ý tài liệu: Đề xuất tài liệu liên quan dựa trên nội dung truy vấn
- Tải tài liệu: Xem và tải xuống các tài liệu pháp lý cần thiết


## Công Nghệ

### Frontend
- React 18 với TypeScript
- Tailwind CSS responsive design
- Vite build system
- Lucide React icons
- React Router navigation

### Backend
- Node.js với Express
- MongoDB database
- JWT authentication
- Google Generative AI (Gemini 2.0 Flash)
- RAG (Retrieval-Augmented Generation) cho tìm kiếm thông minh

### AI & Machine Learning
- Xenova Transformers cho xử lý ngôn ngữ tự nhiên
- Vector embeddings cho tìm kiếm ngữ nghĩa
- Cosine similarity cho so khớp tài liệu
- Natural language processing với thư viện natural.js

##  Cấu Trúc Dự Án

```
src/
├── components/
│   ├── chat/                     # Giao diện trò chuyện
│   │   ├── ChatInterface.tsx     # Giao diện chat chính
│   │   ├── ChatPage.tsx          # Trang chat
│   │   └── ConversationList.tsx  # Danh sách cuộc trò chuyện
│   ├── document-generator/       # Tạo đơn pháp lý
│   │   ├── DocumentGenerator.tsx # Component chính
│   │   ├── ComplaintForm.tsx     # Form tạo đơn
│   │   └── DocumentPreview.tsx   # Xem trước đơn
│   ├── law-areas/                # Các lĩnh vực luật
│   │   ├── MarriageLaw.tsx       # Luật Hôn nhân
│   │   ├── FamilyLaw.tsx         # Luật Gia đình
│   │   ├── CivilLaw.tsx          # Luật Dân sự
│   │   └── LaborLaw.tsx          # Luật Lao động
│   ├── AdminDashboard.tsx        # Dashboard quản trị
│   └── ui/                       # UI components
backend/
├── services/
│   ├── ragService.js             # Dịch vụ RAG cho AI
│   └── notificationService.js    # Dịch vụ thông báo
├── routes/
│   ├── auth.js                   # Xác thực người dùng
│   ├── chat.js                   # API chat
│   └── documents.js              # API quản lý tài liệu
└── models/
    ├── User.js                   # Model người dùng
    ├── LegalDocument.js          # Model tài liệu pháp lý
    └── Message.js                # Model tin nhắn
```

## API Chính

### Authentication
- `POST /api/auth/register` - Đăng ký người dùng mới
- `POST /api/auth/login` - Đăng nhập
- `POST /api/auth/logout` - Đăng xuất

### Chat & AI
- `POST /api/chat/message` - Gửi tin nhắn đến AI
- `GET /api/chat/history` - Lấy lịch sử trò chuyện
- `POST /api/ai/query` - Truy vấn AI với RAG

### Documents
- `POST /api/documents` - Tạo tài liệu mới
- `GET /api/documents` - Lấy danh sách tài liệu
- `GET /api/documents/search` - Tìm kiếm tài liệu
- `PUT /api/documents/:id` - Cập nhật tài liệu

### Admin
- `GET /api/admin/dashboard` - Thống kê dashboard
- `GET /api/admin/users` - Quản lý người dùng
- `PUT /api/admin/requests/:id/status` - Cập nhật trạng thái yêu cầu

##  Bảo Mật

- Mã hóa mật khẩu với bcrypt
- JWT token cho xác thực
- CORS protection chống tấn công cross-origin
- Input validation chống injection
- Rate limiting chống DDoS


##  Cài Đặt & Triển Khai

### Yêu cầu
- Node.js 16+
- MongoDB 4.4+
- npm hoặc yarn

### Cài đặt Backend
```bash
cd backend
npm install
# Tạo file .env với các biến môi trường
MONGODB_URI=mongodb://localhost:27017/lawmarriage
JWT_SECRET=your_jwt_secret_key
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
npm start
```

### Cài đặt Frontend
```bash
npm install
npm run dev
```

### Biến Môi Trường

#### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/lawmarriage
JWT_SECRET=your_super_secret_jwt_key
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
NODE_ENV=production
```

#### Frontend (.env)

VITE_API_URL=http://localhost:5000






