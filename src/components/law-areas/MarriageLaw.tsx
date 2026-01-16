import React, { useState } from 'react';
import {
  BookOpen,
  FileCheck,
  Scale,
  AlertCircle,
  Calendar,
  Clock,
  Star,
  Phone,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  User,
  CheckCircle,
  DollarSign,
  Shield,
  MapPin
} from 'lucide-react';

export function MarriageLaw() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [selectedService, setSelectedService] = useState<string>('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    message: ''
  });

  const lawyers = [
    {
      id: 1,
      name: "Luật sư Nguyễn Văn A",
      specialty: "Chuyên gia ly hôn và tài sản",
      experience: "10+ năm",
      rating: 4.9,
      cases: 200,
      price: "1.500.000 VNĐ/giờ",
      available: true,
      avatar: "👨‍⚖️"
    },
    {
      id: 2,
      name: "Luật sư Trần Thị B",
      specialty: "Chuyên gia kết hôn có yếu tố nước ngoài",
      experience: "8+ năm",
      rating: 4.8,
      cases: 150,
      price: "1.200.000 VNĐ/giờ",
      available: true,
      avatar: "👩‍⚖️"
    },
    {
      id: 3,
      name: "Luật sư Lê Văn C",
      specialty: "Chuyên gia bảo vệ quyền phụ nữ",
      experience: "12+ năm",
      rating: 5.0,
      cases: 300,
      price: "1.800.000 VNĐ/giờ",
      available: false,
      avatar: "👨‍⚖️"
    }
  ];

  const faqs = [
    {
      question: "Thủ tục đăng ký kết hôn cần những giấy tờ gì?",
      answer: "Cần có: Giấy khai sinh, Căn cước công dân, Giấy xác nhận tình trạng hôn nhân (của UBND xã/phường), và hai người phải cùng trực tiếp đến đăng ký."
    },
    {
      question: "Thời gian ly hôn thuận tình là bao lâu?",
      answer: "Tại Tòa án, thời gian giải quyết ly hôn thuận tình là khoảng 1-2 tháng kể từ ngày nộp đơn, nếu không có tranh chấp về con cái và tài sản."
    },
    {
      question: "Tài sản nào được coi là tài sản chung của vợ chồng?",
      answer: "Tài sản chung bao gồm: tài sản do vợ, chồng tạo ra, thu nhập do lao động, hoạt động sản xuất, kinh doanh và những thu nhập hợp pháp khác trong thời kỳ hôn nhân."
    },
    {
      question: "Khi nào có thể ly hôn đơn phương?",
      answer: "Khi một bên muốn ly hôn mà bên kia không đồng ý, hoặc khi có căn cứ về hành vi bạo lực gia đình, vi phạm nghiêm trọng nghĩa vụ vợ chồng..."
    }
  ];

  const services = [
    {
      icon: BookOpen,
      title: "Thủ tục đăng ký kết hôn",
      content: [
        "Điều kiện đăng ký kết hôn",
        "Hồ sơ và giấy tờ cần thiết",
        "Quy trình đăng ký",
        "Trường hợp có yếu tố nước ngoài"
      ],
      price: "2.000.000 - 5.000.000 VNĐ"
    },
    {
      icon: Scale,
      title: "Quy định về ly hôn",
      content: [
        "Ly hôn thuận tình",
        "Ly hôn đơn phương",
        "Phân chia tài sản",
        "Thỏa thuận về con cái"
      ],
      price: "5.000.000 - 15.000.000 VNĐ"
    },
    {
      icon: FileCheck,
      title: "Tài sản vợ chồng",
      content: [
        "Tài sản chung",
        "Tài sản riêng",
        "Thỏa thuận tài sản",
        "Quản lý và định đoạt"
      ],
      price: "3.000.000 - 10.000.000 VNĐ"
    },
    {
      icon: AlertCircle,
      title: "Các vấn đề phổ biến",
      content: [
        "Hôn nhân không đăng ký",
        "Kết hôn trái pháp luật",
        "Mâu thuẫn vợ chồng",
        "Bạo lực gia đình"
      ],
      price: "2.000.000 - 8.000.000 VNĐ"
    }
  ];

  const testimonials = [
    {
      name: "Chị Nguyễn Thị Lan",
      content: "Cảm ơn luật sự đã giúp tôi giải quyết vụ ly hôn thuận tình nhanh chóng và bảo vệ quyền lợi cho con cái.",
      rating: 5,
      case: "Ly hôn thuận tình"
    },
    {
      name: "Anh Trần Mạnh Hùng",
      content: "Dịch vụ tư vấn rất chuyên nghiệp, đã giúp tôi hiểu rõ về phân chia tài sản khi ly hôn.",
      rating: 5,
      case: "Phân chia tài sản"
    },
    {
      name: "Chị Phạm Thu An",
      content: "Luật sư tận tình và đã giúp tôi thắng kiện vụ bạo lực gia đình, bảo vệ tôi và các con.",
      rating: 5,
      case: "Bảo vệ quyền phụ nữ"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 py-12 relative">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjEpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-teal-500 to-cyan-400 text-transparent bg-clip-text">
              Tư Vấn Luật Hôn Nhân
            </h1>
            <p className="text-xl text-gray-300">
              Giải pháp pháp lý toàn diện cho mọi vấn đề hôn nhân và gia đình
            </p>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="bg-gradient-to-br from-blue-600/20 to-teal-600/20 backdrop-blur-lg rounded-lg p-4 border border-blue-500/30 text-center">
              <div className="text-3xl font-bold text-blue-400 mb-1">500+</div>
              <div className="text-sm text-gray-300">Vụ việc thành công</div>
            </div>
            <div className="bg-gradient-to-br from-blue-600/20 to-indigo-600/20 backdrop-blur-lg rounded-lg p-4 border border-blue-500/30 text-center">
              <div className="text-3xl font-bold text-blue-400 mb-1">15+</div>
              <div className="text-sm text-gray-300">Luật sư chuyên môn</div>
            </div>
            <div className="bg-gradient-to-br from-slate-600/20 to-slate-700/20 backdrop-blur-lg rounded-lg p-4 border border-slate-500/30 text-center">
              <div className="text-3xl font-bold text-slate-400 mb-1">98%</div>
              <div className="text-sm text-gray-300">Khách hàng hài lòng</div>
            </div>
            <div className="bg-gradient-to-br from-amber-600/20 to-orange-700/20 backdrop-blur-lg rounded-lg p-4 border border-amber-500/30 text-center">
              <div className="text-3xl font-bold text-amber-400 mb-1">24/7</div>
              <div className="text-sm text-gray-300">Hỗ trợ khẩn cấp</div>
            </div>
          </div>

          {/* Services with Pricing */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-8 text-white">Dịch Vụ Của Chúng Tôi</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <div key={index} className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 hover:shadow-xl hover:shadow-purple-500/20 transition-all border border-gray-700">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-4">
                      <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-3 rounded-lg">
                        <service.icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">{service.title}</h3>
                        <p className="text-lg text-purple-400 font-semibold">{service.price}</p>
                      </div>
                    </div>
                  </div>
                  <ul className="space-y-2 mb-4">
                    {service.content.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-center text-gray-300">
                        <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => setSelectedService(service.title)}
                    className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold py-2 px-4 rounded-lg hover:shadow-lg hover:shadow-blue-600/50 transition-all"
                  >
                    Chọn dịch vụ này
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Lawyers Section */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-8 text-white">Đội Ngũ Luật Sư Chuyên Môn</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {lawyers.map((lawyer) => (
                <div key={lawyer.id} className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 hover:shadow-xl hover:shadow-blue-500/20 transition-all">
                  <div className="text-center mb-4">
                    <div className="text-6xl mb-3">{lawyer.avatar}</div>
                    <h3 className="text-xl font-semibold text-white mb-1">{lawyer.name}</h3>
                    <p className="text-sm text-gray-400 mb-2">{lawyer.specialty}</p>
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`h-4 w-4 ${i < Math.floor(lawyer.rating) ? 'text-yellow-400 fill-current' : 'text-gray-600'}`} />
                        ))}
                      </div>
                      <span className="text-sm text-gray-300">{lawyer.rating}</span>
                    </div>
                    <p className="text-sm text-gray-400">{lawyer.experience} • {lawyer.cases} vụ việc</p>
                  </div>
                  <div className="text-center mb-4">
                    <p className="text-lg font-semibold text-purple-400">{lawyer.price}</p>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${lawyer.available ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                      {lawyer.available ? 'Sẵn sàng' : 'Bận'}
                    </span>
                  </div>
                  <div className="flex space-x-2">
                    <button className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-2 px-3 rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all text-sm">
                      <MessageSquare className="h-4 w-4 inline mr-1" />
                      Chat
                    </button>
                    <button className="flex-1 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold py-2 px-3 rounded-lg hover:shadow-lg hover:shadow-blue-600/50 transition-all text-sm">
                      <Calendar className="h-4 w-4 inline mr-1" />
                      Đặt lịch
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Consultation Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">Tư Vấn Nhanh</h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Họ tên</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white"
                    placeholder="Nhập họ tên của bạn"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white"
                      placeholder="email@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Số điện thoại</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white"
                      placeholder="09xxxxxxxx"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Dịch vụ cần tư vấn</label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white"
                  >
                    <option value="">Chọn dịch vụ</option>
                    {services.map((service, index) => (
                      <option key={index} value={service.title}>{service.title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Nội dung cần tư vấn</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    rows={4}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white"
                    placeholder="Mô tả vấn đề của bạn..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold py-3 px-6 rounded-lg hover:shadow-lg hover:shadow-blue-600/50 transition-all"
                >
                  Gửi yêu cầu tư vấn
                </button>
              </form>
            </div>

            {/* FAQ Section */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">Câu Hỏi Thường Gặp</h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="border border-gray-700 rounded-lg">
                    <button
                      onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                      className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-gray-700/50 transition-colors"
                    >
                      <span className="text-white font-medium">{faq.question}</span>
                      {expandedFaq === index ? (
                        <ChevronUp className="h-5 w-5 text-purple-400" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-purple-400" />
                      )}
                    </button>
                    {expandedFaq === index && (
                      <div className="px-4 py-3 border-t border-gray-700">
                        <p className="text-gray-300">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-8 text-white">Khách Hàng Nói Gì Về Chúng Tôi</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-4 italic">"{testimonial.content}"</p>
                  <div className="border-t border-gray-700 pt-4">
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-gray-400">{testimonial.case}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-br from-slate-900 to-blue-900 text-white rounded-xl shadow-lg p-8 border border-slate-700/50">
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-teal-400 text-transparent bg-clip-text">Sẵn Sàng Giải Quyết Vấn Đề Của Bạn?</h2>
            <p className="mb-6 text-gray-300">
              Đội ngũ luật sư chuyên nghiệp của chúng tôi sẵn sàng hỗ trợ bạn 24/7
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <a href="#contact" className="bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold px-6 py-3 rounded-lg text-center hover:shadow-lg hover:shadow-blue-600/50 transition-all duration-300 transform hover:-translate-y-1">
                <Phone className="h-5 w-5 inline mr-2" />
                Gọi ngay
              </a>
              <a href="#" className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-semibold px-6 py-3 rounded-lg text-center hover:shadow-lg hover:shadow-teal-600/50 transition-all duration-300 transform hover:-translate-y-1">
                <MessageSquare className="h-5 w-5 inline mr-2" />
                Chat trực tuyến
              </a>
              <a href="#" className="bg-gradient-to-r from-slate-600 to-slate-700 text-white font-semibold px-6 py-3 rounded-lg text-center hover:shadow-lg hover:shadow-slate-600/50 transition-all duration-300 transform hover:-translate-y-1">
                <Calendar className="h-5 w-5 inline mr-2" />
                Đặt lịch hẹn
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}