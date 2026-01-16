export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderRole: "user" | "lawyer";
  content: string;
  timestamp: Date;
}

export interface Conversation {
  id: string;
  participantIds: string[];
  participantNames: string[];
  lastMessage?: string;
  lastMessageTime?: Date;
  unreadCount: number;
  userName?: string;
  userId?: string;
  lawyerId?: string;
  lawyerName?: string;
  lastActivity?: Date;
}

export interface Lawyer {
  id: string;
  name: string;
  specialization: string;
  rating: number;
  reviewCount: number;
  experience: string;
  description: string;
  isOnline: boolean;
}

export const sampleLawyers: Lawyer[] = [
  {
    id: "lawyer-1",
    name: "Luật sư Nguyễn Văn An",
    specialization: "Luật Hôn nhân và Gia đình",
    rating: 4.8,
    reviewCount: 127,
    experience: "10 năm kinh nghiệm",
    description: "Chuyên tư vấn các vấn đề về ly hôn, chia tài sản, quyền nuôi con và các vấn đề liên quan đến luật hôn nhân gia đình.",
    isOnline: true,
  },
  {
    id: "lawyer-2",
    name: "Luật sư Trần Thị Bình",
    specialization: "Luật Dân sự và Lao động",
    rating: 4.7,
    reviewCount: 95,
    experience: "8 năm kinh nghiệm",
    description: "Chuyên tư vấn các vấn đề về hợp đồng, tranh chấp dân sự, khiếu nại lao động và bảo vệ quyền lợi người lao động.",
    isOnline: true,
  },
  {
    id: "lawyer-3",
    name: "Luật sư Lê Văn Cường",
    specialization: "Luật Hình sự và Hành chính",
    rating: 4.9,
    reviewCount: 203,
    experience: "15 năm kinh nghiệm",
    description: "Chuyên tư vấn các vấn đề về luật hình sự, tố tụng hình sự, khiếu nại quyết định hành chính và các vấn đề liên quan.",
    isOnline: false,
  },
  {
    id: "lawyer-4",
    name: "Luật sư Phạm Thị Dung",
    specialization: "Luật Doanh nghiệp và Đầu tư",
    rating: 4.6,
    reviewCount: 78,
    experience: "12 năm kinh nghiệm",
    description: "Chuyên tư vấn các vấn đề về thành lập doanh nghiệp, hợp đồng đầu tư, mua bán công ty và giải quyết tranh chấp thương mại.",
    isOnline: true,
  },
];