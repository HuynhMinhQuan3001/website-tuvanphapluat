import React, { useState } from 'react';
import {
  Users,
  Heart,
  Shield,
  Book,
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
  Baby,
  Home,
  AlertTriangle,
  Award
} from 'lucide-react';

export function FamilyLaw() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    childAge: '',
    urgent: false,
    message: ''
  });

  const lawyers = [
    {
      id: 1,
      name: "Luật sư Nguyễn Thị Mai",
      specialty: "Chuyên gia quyền trẻ em",
      experience: "12+ năm",
      rating: 4.9,
      cases: 250,
      price: "1.500.000 VNĐ/giờ",
      available: true,
      avatar: "👩‍⚖️",
      expertise: ["Nuôi con", "Cấp dưỡng", "Bảo vệ trẻ em"]
    },
    {
      id: 2,
      name: "Luật sư Trần Văn Hùng",
      specialty: "Chuyên gia giám hộ và thừa kế",
      experience: "8+ năm",
      rating: 4.8,
      cases: 180,
      price: "1.200.000 VNĐ/giờ",
      available: true,
      avatar: "👨‍⚖️",
      expertise: ["Giám hộ", "Thừa kế", "Quan hệ họ hàng"]
    },
    {
      id: 3,
      name: "Luật sư Lê Thu Trang",
      specialty: "Chuyên gia bạo lực gia đình",
      experience: "15+ năm",
      rating: 5.0,
      cases: 350,
      price: "1.800.000 VNĐ/giờ",
      available: false,
      avatar: "👩‍⚖️",
      expertise: ["Bảo vệ phụ nữ", "Bạo lực gia đình", "Restraining order"]
    }
  ];

  const faqs = [
    {
      question: "Khi nào cha mẹ mất quyền nuôi con?",
      answer: "Cha mẹ có thể bị tước quyền nuôi con khi có hành vi ngược đãi, xâm hại sức khỏe, nhân phẩm của con; có hành vi kích động con hư hỏng; hoặc vi phạm nghiêm trọng nghĩa vụ nuôi dưỡng, chăm sóc con."
    },
    {
      question: "Mức cấp dưỡng cho con được xác định như thế nào?",
      answer: "Mức cấp dưỡng được xác định dựa trên nhu cầu thực tế của con và khả năng kinh tế của người có nghĩa vụ cấp dưỡng, thường từ 20-30% thu nhập của cha mẹ."
    },
    {
      question: "Thủ tục giám hộ cần những giấy tờ gì?",
      answer: "Cần có đơn đăng ký giám hộ, giấy tờ tùy thân, giấy xác nhận nơi cư trú, và các giấy tờ chứng minh điều kiện làm giám hộ theo quy định pháp luật."
    },
    {
      question: "Trẻ em dưới 18 tuổi có những quyền gì?",
      answer: "Trẻ em có quyền được sống cùng cha mẹ, được chăm sóc, nuôi dưỡng, giáo dục, được bảo vệ sức khỏe, được phát triển toàn diện về thể chất, trí tuệ và tinh thần."
    }
  ];

  const services = [
    {
      icon: Users,
      title: "Quyền và nghĩa vụ của cha mẹ",
      content: [
        "Quyền nuôi con sau ly hôn",
        "Nghĩa vụ cấp dưỡng",
        "Thay đổi người trực tiếp nuôi con",
        "Quyền thăm nom con"
      ],
      price: "3.000.000 - 8.000.000 VNĐ",
      urgent: true
    },
    {
      icon: Baby,
      title: "Bảo vệ quyền lợi trẻ em",
      content: [
        "Quyền được chăm sóc, nuôi dưỡng",
        "Quyền học tập và phát triển",
        "Bảo vệ khỏi bạo lực, xâm hại",
        "Quyền được tôn trọng ý kiến"
      ],
      price: "2.000.000 - 10.000.000 VNĐ",
      urgent: true
    },
    {
      icon: Heart,
      title: "Quan hệ họ hàng",
      content: [
        "Nghĩa vụ cấp dưỡng giữa anh chị em",
        "Quyền và nghĩa vụ của ông bà",
        "Mối quan hệ với họ hàng bên nội, ngoại",
        "Thừa kế theo pháp luật"
      ],
      price: "2.500.000 - 7.000.000 VNĐ",
      urgent: false
    },
    {
      icon: Shield,
      title: "Giám hộ và chăm sóc",
      content: [
        "Điều kiện làm người giám hộ",
        "Quyền và nghĩa vụ của người giám hộ",
        "Chấm dứt giám hộ",
        "Bảo vệ người được giám hộ"
      ],
      price: "3.500.000 - 9.000.000 VNĐ",
      urgent: false
    }
  ];

  const testimonials = [
    {
      name: "Chị Hoàng Thị Lan",
      content: "Cảm ơn luật sư đã giúp tôi giành được quyền nuôi con và đảm bảo cha em bé đóng cấp dưỡng đầy đủ.",
      rating: 5,
      case: "Tranh chấp nuôi con"
    },
    {
      name: "Anh Nguyễn Mạnh Hùng",
      content: "Luật sư đã hướng dẫn tôi hoàn tất thủ tục giám hộ cho cháu mồ côi một cách nhanh chóng và hợp pháp.",
      rating: 5,
      case: "Giám hộ cháu nhỏ"
    },
    {
      name: "Chị Trần Thu An",
      content: "Với sự giúp đỡ của luật sư, tôi đã được tòa án bảo vệ khỏi hành vi bạo lực của chồng và đảm bảo an toàn cho các con.",
      rating: 5,
      case: "Bảo vệ phụ nữ và trẻ em"
    }
  ];

  const childProtectionStats = [
    { label: "Trẻ em được bảo vệ", value: "200+", color: "blue" },
    { label: "Vụ việc bạo lực gia đình", value: "50+", color: "red" },
    { label: "Thủ tục giám hộ hoàn thành", value: "80+", color: "green" },
    { label: "Tranh chấp nuôi con giải quyết", value: "120+", color: "purple" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 py-12 relative">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjEpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-teal-500 to-cyan-400 text-transparent bg-clip-text">
              Luật Gia Đình và Trẻ Em
            </h1>
            <p className="text-xl text-gray-300">
              Bảo vệ quyền lợi chính đáng của trẻ em và giải quyết tranh chấp gia đình
            </p>
          </div>

          {/* Emergency Alert */}
          <div className="bg-gradient-to-r from-slate-600/20 to-slate-700/20 backdrop-blur-lg rounded-xl p-6 mb-8 border border-slate-500/30">
            <div className="flex items-center space-x-4">
              <div className="bg-red-500/20 p-3 rounded-full">
                <AlertTriangle className="h-8 w-8 text-red-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-red-400 mb-1">Hỗ Trợ Khẩn Cấp 24/7</h3>
                <p className="text-gray-300 mb-2">Nếu bạn hoặc trẻ em đang trong tình trạng nguy hiểm, hãy liên hệ ngay:</p>
                <div className="flex flex-wrap gap-4">
                  <a href="tel:111" className="bg-red-500/20 border border-red-500/30 text-red-400 px-4 py-2 rounded-lg hover:bg-red-500/30 transition-colors">
                    <Phone className="h-4 w-4 inline mr-2" />
                    Tổng đài Quốc gia Bảo vệ trẻ em: 111
                  </a>
                  <a href="tel:19001990" className="bg-orange-500/20 border border-orange-500/30 text-orange-400 px-4 py-2 rounded-lg hover:bg-orange-500/30 transition-colors">
                    <Phone className="h-4 w-4 inline mr-2" />
                    Hotline pháp lý khẩn cấp: 19001990
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Child Protection Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {childProtectionStats.map((stat, index) => (
              <div key={index} className={`bg-gradient-to-br from-${stat.color}-600/20 to-${stat.color}-400/20 backdrop-blur-lg rounded-lg p-4 border border-${stat.color}-500/30 text-center`}>
                <div className="text-3xl font-bold text-${stat.color}-400 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Services with Urgent Badge */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-8 text-white">Dịch Vụ Bảo Vệ Gia Đình</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <div key={index} className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 hover:shadow-xl hover:shadow-blue-500/20 transition-all border border-gray-700">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-4">
                      <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-3 rounded-lg">
                        <service.icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                          {service.urgent && (
                            <span className="bg-red-500/20 border border-red-500/30 text-red-400 px-2 py-1 rounded-full text-xs font-semibold">
                              <AlertTriangle className="h-3 w-3 inline mr-1" />
                              Khẩn cấp
                            </span>
                          )}
                        </div>
                        <p className="text-lg text-blue-400 font-semibold">{service.price}</p>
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
                  <button className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold py-2 px-4 rounded-lg hover:shadow-lg hover:shadow-blue-600/50 transition-all">
                    Tư vấn ngay
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Family Law Experts */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-8 text-white">Chuyên Gia Pháp Lý Gia Đình</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {lawyers.map((lawyer) => (
                <div key={lawyer.id} className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 hover:shadow-xl hover:shadow-indigo-500/20 transition-all">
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
                        <span key={idx} className="bg-blue-500/20 border border-blue-500/30 text-blue-400 px-2 py-1 rounded-full text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-semibold text-blue-400 mb-2">{lawyer.price}</p>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${lawyer.available ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                        {lawyer.available ? 'Sẵn sàng' : 'Bận'}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button className="bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold py-2 px-3 rounded-lg hover:shadow-lg hover:shadow-blue-600/50 transition-all text-sm">
                      <MessageSquare className="h-4 w-4 inline mr-1" />
                      Chat
                    </button>
                    <button className="bg-gradient-to-r from-slate-600 to-slate-700 text-white font-semibold py-2 px-3 rounded-lg hover:shadow-lg hover:shadow-slate-600/50 transition-all text-sm">
                      <Phone className="h-4 w-4 inline mr-1" />
                      Gọi
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Child Consultation Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">Tư Vấn Trẻ Em & Gia Đình</h2>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Họ tên phụ huynh</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                      placeholder="Nhập họ tên"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Số điện thoại</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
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
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                    placeholder="email@example.com"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Vấn đề cần tư vấn</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                    >
                      <option value="">Chọn vấn đề</option>
                      {services.map((service, index) => (
                        <option key={index} value={service.title}>{service.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Độ tuổi trẻ em</label>
                    <select
                      value={formData.childAge}
                      onChange={(e) => setFormData({...formData, childAge: e.target.value})}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                    >
                      <option value="">Chọn độ tuổi</option>
                      <option value="0-3">0-3 tuổi</option>
                      <option value="4-6">4-6 tuổi</option>
                      <option value="7-12">7-12 tuổi</option>
                      <option value="13-16">13-16 tuổi</option>
                      <option value="17-18">17-18 tuổi</option>
                    </select>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="urgent"
                    checked={formData.urgent}
                    onChange={(e) => setFormData({...formData, urgent: e.target.checked})}
                    className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="urgent" className="text-sm text-gray-300">
                    Vấn đề cần xử lý gấp (bạo lực, nguy hiểm...)
                  </label>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Mô tả chi tiết</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    rows={4}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                    placeholder="Mô tả tình huống của bạn..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all"
                >
                  Gửi yêu cầu tư vấn
                </button>
              </form>
            </div>

            {/* FAQ Section */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">Câu Hỏi Về Quyền Trẻ Em</h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="border border-gray-700 rounded-lg">
                    <button
                      onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                      className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-gray-700/50 transition-colors"
                    >
                      <span className="text-white font-medium">{faq.question}</span>
                      {expandedFaq === index ? (
                        <ChevronUp className="h-5 w-5 text-blue-400" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-blue-400" />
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

              {/* Child Rights Info */}
              <div className="mt-6 bg-blue-900/20 backdrop-blur-lg rounded-lg p-4 border border-blue-500/30">
                <h3 className="text-lg font-semibold text-blue-400 mb-3 flex items-center">
                  <Baby className="h-5 w-5 mr-2" />
                  Quyền Cơ Bản Của Trẻ Em
                </h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-400 mr-2 mt-0.5" />
                    <span>Quyền được sống, được chăm sóc và nuôi dưỡng</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-400 mr-2 mt-0.5" />
                    <span>Quyền được giáo dục và phát triển toàn diện</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-400 mr-2 mt-0.5" />
                    <span>Quyền được bảo vệ khỏi xâm hại và bạo lực</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-400 mr-2 mt-0.5" />
                    <span>Quyền được tham gia vào các quyết định liên quan</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-8 text-white">Câu Chuyện Thành Công</h2>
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
          <div className="bg-gradient-to-br from-blue-900 to-indigo-900 text-white rounded-xl shadow-lg p-8 border border-blue-700/50">
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-indigo-400 text-transparent bg-clip-text">Bảo Vệ Tương Lai Của Trẻ Em</h2>
            <p className="mb-6 text-gray-300">
              Đội ngũ chuyên gia của chúng tôi luôn sẵn sàng bảo vệ quyền lợi hợp pháp của trẻ em và giải quyết mọi tranh chấp gia đình.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <a href="tel:111" className="bg-gradient-to-r from-red-500 to-orange-600 text-white font-semibold px-6 py-3 rounded-lg text-center hover:shadow-lg hover:shadow-red-500/50 transition-all duration-300 transform hover:-translate-y-1">
                <AlertTriangle className="h-5 w-5 inline mr-2" />
                Khẩn cấp: 111
              </a>
              <a href="#" className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold px-6 py-3 rounded-lg text-center hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:-translate-y-1">
                <MessageSquare className="h-5 w-5 inline mr-2" />
                Chat ẩn danh
              </a>
              <a href="#" className="bg-gradient-to-r from-green-500 to-teal-600 text-white font-semibold px-6 py-3 rounded-lg text-center hover:shadow-lg hover:shadow-green-500/50 transition-all duration-300 transform hover:-translate-y-1">
                <Calendar className="h-5 w-5 inline mr-2" />
                Đặt lịch tư vấn
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}