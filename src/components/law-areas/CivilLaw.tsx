import React, { useState } from 'react';
import {
  FileText,
  Home,
  HandCoins,
  Scale,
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
  Building,
  Gavel,
  FileSignature,
  Calculator,
  TrendingUp
} from 'lucide-react';

export function CivilLaw() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    propertyType: '',
    contractValue: '',
    urgent: false,
    message: ''
  });

  const lawyers = [
    {
      id: 1,
      name: "Luật sư Trần Minh Quân",
      specialty: "Chuyên gia hợp đồng và kinh doanh",
      experience: "15+ năm",
      rating: 4.9,
      cases: 400,
      price: "2.000.000 VNĐ/giờ",
      available: true,
      avatar: "👨‍⚖️",
      expertise: ["Hợp đồng", "Kinh doanh", "Đầu tư"]
    },
    {
      id: 2,
      name: "Luật sư Lê Thị Hoa",
      specialty: "Chuyên gia bất động sản",
      experience: "10+ năm",
      rating: 4.8,
      cases: 280,
      price: "1.800.000 VNĐ/giờ",
      available: true,
      avatar: "👩‍⚖️",
      expertise: ["Bất động sản", "Nhà đất", "Xây dựng"]
    },
    {
      id: 3,
      name: "Luật sư Nguyễn Văn An",
      specialty: "Chuyên gia thừa kế và di sản",
      experience: "12+ năm",
      rating: 5.0,
      cases: 320,
      price: "1.500.000 VNĐ/giờ",
      available: false,
      avatar: "👨‍⚖️",
      expertise: ["Thừa kế", "Di sản", "Tài sản"]
    }
  ];

  const faqs = [
    {
      question: "Thủ tục đăng ký sở hữu nhà đất cần những gì?",
      answer: "Cần có: Giấy chứng nhận quyền sử dụng đất, Giấy tờ tùy thân, Hợp đồng mua bán (nếu có), và các giấy tờ liên quan đến nguồn gốc hợp pháp của bất động sản."
    },
    {
      question: "Khi nào hợp đồng được coi là vô hiệu?",
      answer: "Hợp đồng vô hiệu khi: mục đích trái pháp luật, bên ký kết không có năng lực hành vi dân sự, nội dung không xác định hoặc không thể thực hiện."
    },
    {
      question: "Thời hiệu khởi kiện dân sự là bao lâu?",
      answer: "Thời hiệu khởi kiện dân sự thường là 03 năm đối với tranh chấp quyền và lợi ích hợp pháp về tài sản, và 01 năm đối với các yêu cầu bồi thường thiệt hại."
    },
    {
      question: "Di sản thừa kế được phân chia như thế nào?",
      answer: "Di sản thừa kế được phân chia theo các hàng thừa kế theo pháp luật hoặc theo di chúc, đảm bảo quyền lợi của các đối tượng hưởng thừa kế theo quy định."
    }
  ];

  const services = [
    {
      icon: FileSignature,
      title: "Hợp đồng dân sự",
      content: [
        "Soạn thảo và rà soát hợp đồng",
        "Tư vấn hợp đồng mua bán",
        "Hợp đồng cho thuê, vay mượn",
        "Giải quyết tranh chấp hợp đồng"
      ],
      price: "5.000.000 - 20.000.000 VNĐ",
      urgent: false
    },
    {
      icon: Building,
      title: "Bất động sản",
      content: [
        "Giao dịch nhà đất",
        "Quyền sử dụng đất",
        "Xây dựng và cấp phép",
        "Tranh chấp bất động sản"
      ],
      price: "8.000.000 - 30.000.000 VNĐ",
      urgent: true
    },
    {
      icon: HandCoins,
      title: "Thừa kế và di sản",
      content: [
        "Thừa kế theo di chúc và pháp luật",
        "Phân chia di sản thừa kế",
        "Xác định giá trị di sản",
        "Bảo vệ quyền thừa kế"
      ],
      price: "6.000.000 - 25.000.000 VNĐ",
      urgent: false
    },
    {
      icon: Scale,
      title: "Bồi thường thiệt hại",
      content: [
        "Thiệt hại ngoài hợp đồng",
        "Xác định mức thiệt hại",
        "Bồi thường nhân thân",
        "Tranh chấp bồi thường"
      ],
      price: "4.000.000 - 15.000.000 VNĐ",
      urgent: true
    }
  ];

  const testimonials = [
    {
      name: "Anh Nguyễn Văn Hùng",
      content: "Luật sư đã giúp tôi soạn thảo hợp đồng kinh doanh rất chi tiết, bảo vệ quyền lợi của công ty tôi.",
      rating: 5,
      case: "Hợp đồng kinh doanh"
    },
    {
      name: "Chị Trần Thị Mai",
      content: "Cảm ơn đội ngũ luật sư đã hỗ trợ thủ tục mua bán nhà đất, mọi thứ diễn ra suôn sẻ và hợp pháp.",
      rating: 5,
      case: "Giao dịch bất động sản"
    },
    {
      name: "Anh Lê Văn Quân",
      content: "Di sản thừa kế được phân chia công bằng, tất cả các bên đều hài lòng với kết quả.",
      rating: 5,
      case: "Thừa kế di sản"
    }
  ];

  const legalStats = [
    { label: "Hợp đồng đã xử lý", value: "1000+", color: "emerald" },
    { label: "Giao dịch BĐS thành công", value: "500+", color: "teal" },
    { label: "Vụ thừa kế giải quyết", value: "300+", color: "green" },
    { label: "Tiền bồi thường thu về", value: "50 tỷ+", color: "cyan" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 py-12 relative">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjEpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-400 text-transparent bg-clip-text">
              Tư Vấn Luật Dân Sự
            </h1>
            <p className="text-xl text-gray-300">
              Giải pháp pháp lý toàn diện cho mọi vấn đề dân sự và tài sản
            </p>
          </div>

          {/* Legal Stats Dashboard */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {legalStats.map((stat, index) => (
              <div key={index} className={`bg-gradient-to-br from-${stat.color}-600/20 to-${stat.color}-400/20 backdrop-blur-lg rounded-lg p-4 border border-${stat.color}-500/30 text-center`}>
                <div className="text-3xl font-bold text-${stat.color}-400 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Civil Law Services */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-8 text-white">Dịch Vụ Pháp Lý Dân Sự</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <div key={index} className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 hover:shadow-xl hover:shadow-teal-500/20 transition-all border border-gray-700">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-4">
                      <div className="bg-gradient-to-br from-teal-500 to-emerald-600 p-3 rounded-lg">
                        <service.icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                          {service.urgent && (
                            <span className="bg-orange-500/20 border border-orange-500/30 text-orange-400 px-2 py-1 rounded-full text-xs font-semibold">
                              <Clock className="h-3 w-3 inline mr-1" />
                              Khẩn cấp
                            </span>
                          )}
                        </div>
                        <p className="text-lg text-teal-400 font-semibold">{service.price}</p>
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
                  <button className="w-full bg-gradient-to-r from-teal-500 to-emerald-600 text-white font-semibold py-2 px-4 rounded-lg hover:shadow-lg hover:shadow-teal-500/50 transition-all">
                    Tư vấn chi tiết
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Civil Law Experts */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-8 text-white">Chuyên Gia Pháp Lý Dân Sự</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {lawyers.map((lawyer) => (
                <div key={lawyer.id} className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 hover:shadow-xl hover:shadow-teal-500/20 transition-all">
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
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1 justify-center mb-3">
                      {lawyer.expertise.map((skill, idx) => (
                        <span key={idx} className="bg-teal-500/20 border border-teal-500/30 text-teal-400 px-2 py-1 rounded-full text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-semibold text-teal-400 mb-2">{lawyer.price}</p>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${lawyer.available ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                        {lawyer.available ? 'Sẵn sàng' : 'Bận'}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button className="bg-gradient-to-r from-teal-500 to-emerald-600 text-white font-semibold py-2 px-3 rounded-lg hover:shadow-lg hover:shadow-teal-500/50 transition-all text-sm">
                      <MessageSquare className="h-4 w-4 inline mr-1" />
                      Chat
                    </button>
                    <button className="bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold py-2 px-3 rounded-lg hover:shadow-lg hover:shadow-blue-600/50 transition-all text-sm">
                      <Calendar className="h-4 w-4 inline mr-1" />
                      Lịch
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Civil Law Consultation Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">Tư Vấn Pháp Lý Dân Sự</h2>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Họ tên</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-white"
                      placeholder="Nhập họ tên của bạn"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Số điện thoại</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-white"
                      placeholder="09xxxxxxxx"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-white"
                    placeholder="email@example.com"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Loại dịch vụ</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-white"
                    >
                      <option value="">Chọn dịch vụ</option>
                      {services.map((service, index) => (
                        <option key={index} value={service.title}>{service.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Loại tài sản</label>
                    <select
                      value={formData.propertyType}
                      onChange={(e) => setFormData({...formData, propertyType: e.target.value})}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-white"
                    >
                      <option value="">Chọn loại tài sản</option>
                      <option value="bat-dong-san">Bất động sản</option>
                      <option value="dong-san">Động sản</option>
                      <option value="co-phan">Cổ phần</option>
                      <option value="khac">Khác</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Giá trị hợp đồng/vụ việc</label>
                  <input
                    type="text"
                    value={formData.contractValue}
                    onChange={(e) => setFormData({...formData, contractValue: e.target.value})}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-white"
                    placeholder="Ví dụ: 500 triệu VNĐ"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="urgent"
                    checked={formData.urgent}
                    onChange={(e) => setFormData({...formData, urgent: e.target.checked})}
                    className="w-4 h-4 text-teal-600 bg-gray-700 border-gray-600 rounded focus:ring-teal-500"
                  />
                  <label htmlFor="urgent" className="text-sm text-gray-300">
                    Vấn đề cần xử lý gấp
                  </label>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Mô tả vấn đề pháp lý</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    rows={4}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-white"
                    placeholder="Mô tả chi tiết vấn đề của bạn..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-teal-500 to-emerald-600 text-white font-semibold py-3 px-6 rounded-lg hover:shadow-lg hover:shadow-teal-500/50 transition-all"
                >
                  Gửi yêu cầu tư vấn
                </button>
              </form>
            </div>

            {/* FAQ Section */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">Câu Hỏi Về Luật Dân Sự</h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="border border-gray-700 rounded-lg">
                    <button
                      onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                      className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-gray-700/50 transition-colors"
                    >
                      <span className="text-white font-medium">{faq.question}</span>
                      {expandedFaq === index ? (
                        <ChevronUp className="h-5 w-5 text-teal-400" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-teal-400" />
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

              {/* Legal Rights Info */}
              <div className="mt-6 bg-teal-900/20 backdrop-blur-lg rounded-lg p-4 border border-teal-500/30">
                <h3 className="text-lg font-semibold text-teal-400 mb-3 flex items-center">
                  <Gavel className="h-5 w-5 mr-2" />
                  Quyền Cơ Bản Dân Sự
                </h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-400 mr-2 mt-0.5" />
                    <span>Quyền sở hữu tài sản hợp pháp</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-400 mr-2 mt-0.5" />
                    <span>Quyền tự do kinh doanh và hợp đồng</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-400 mr-2 mt-0.5" />
                    <span>Quyền hưởng thừa kế và để lại di sản</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-400 mr-2 mt-0.5" />
                    <span>Quyền được pháp luật bảo vệ</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-8 text-white">Kết Quả Thực Tế</h2>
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
          <div className="bg-gradient-to-br from-teal-900 to-emerald-900 text-white rounded-xl shadow-lg p-8 border border-teal-700/50">
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-emerald-400 to-teal-400 text-transparent bg-clip-text">Bảo Vệ Quyền Lợi Dân Sự Của Bạn</h2>
            <p className="mb-6 text-gray-300">
              Đội ngũ chuyên gia luật dân sự của chúng tôi sẵn sàng tư vấn và giải quyết mọi vấn đề pháp lý về tài sản, hợp đồng và thừa kế.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <a href="#" className="bg-gradient-to-r from-teal-500 to-emerald-600 text-white font-semibold px-6 py-3 rounded-lg text-center hover:shadow-lg hover:shadow-teal-500/50 transition-all duration-300 transform hover:-translate-y-1">
                <Phone className="h-5 w-5 inline mr-2" />
                Gọi ngay
              </a>
              <a href="#" className="bg-gradient-to-r from-cyan-500 to-teal-600 text-white font-semibold px-6 py-3 rounded-lg text-center hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:-translate-y-1">
                <FileSignature className="h-5 w-5 inline mr-2" />
                Soạn hợp đồng
              </a>
              <a href="#" className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold px-6 py-3 rounded-lg text-center hover:shadow-lg hover:shadow-emerald-500/50 transition-all duration-300 transform hover:-translate-y-1">
                <Calculator className="h-5 w-5 inline mr-2" />
                Tính phí tư vấn
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}