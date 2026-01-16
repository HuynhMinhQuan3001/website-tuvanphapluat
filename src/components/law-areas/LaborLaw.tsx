import React, { useState } from 'react';
import {
  Briefcase,
  Heart,
  Shield,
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
  Users,
  Baby,
  AlertTriangle,
  Award,
  FileText,
  TrendingUp
} from 'lucide-react';

export function LaborLaw() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    companyType: '',
    employees: '',
    urgent: false,
    message: ''
  });

  const lawyers = [
    {
      id: 1,
      name: "Luật sư Trần Thị Mai",
      specialty: "Chuyên gia lao động nữ và gia đình",
      experience: "12+ năm",
      rating: 4.9,
      cases: 350,
      price: "1.500.000 VNĐ/giờ",
      available: true,
      avatar: "👩‍⚖️",
      expertise: ["Lao động nữ", "Thai sản", "Bình đẳng giới"]
    },
    {
      id: 2,
      name: "Luật sư Nguyễn Văn Hùng",
      specialty: "Chuyên gia tranh chấp lao động",
      experience: "10+ năm",
      rating: 4.8,
      cases: 280,
      price: "1.200.000 VNĐ/giờ",
      available: true,
      avatar: "👨‍⚖️",
      expertise: ["Tranh chấp", "Hợp đồng", "Lương thưởng"]
    },
    {
      id: 3,
      name: "Luật sư Lê Thu Trang",
      specialty: "Chuyên gia BHXH và phúc lợi",
      experience: "15+ năm",
      rating: 5.0,
      cases: 420,
      price: "1.800.000 VNĐ/giờ",
      available: false,
      avatar: "👩‍⚖️",
      expertise: ["BHXH", "BHYT", "Phúc lợi"]
    }
  ];

  const faqs = [
    {
      question: "Quyền nghỉ thai sản của lao động nữ là gì?",
      answer: "Lao động nữ được nghỉ trước và sau khi sinh con 06 tháng. Trong thời gian nghỉ thai sản, người lao động được hưởng chế độ thai sản từ quỹ BHXH."
    },
    {
      question: "Khi nào có thể sa thải người lao động?",
      answer: "Người sử dụng lao động có quyền sa thải khi: người lao động vi phạm kỷ luật lao động, đơn phương chấm dứt hợp đồng đúng pháp luật, hoặc hoàn thành công việc."
    },
    {
      question: "Lương tối thiểu vùng được quy định như thế nào?",
      answer: "Lương tối thiểu vùng được quy định theo từng vùng và áp dụng cho lao động làm việc trong doanh nghiệp tại vùng đó, đảm bảo mức sống tối thiểu cho người lao động."
    },
    {
      question: "Khiếu nại tranh chấp lao động cần làm gì?",
      answer: "Cần chuẩn bị hồ sơ, chứng cứ và tiến hành thương lượng, hòa giải tại cơ quan có thẩm quyền. Nếu không thành, có thể khởi kiện tại Tòa án."
    }
  ];

  const services = [
    {
      icon: Briefcase,
      title: "Quyền lợi lao động",
      content: [
        "Hợp đồng lao động",
        "Lương và phụ cấp",
        "Bảo hiểm xã hội",
        "Thời giờ làm việc và nghỉ ngơi"
      ],
      price: "3.000.000 - 8.000.000 VNĐ",
      urgent: false
    },
    {
      icon: Heart,
      title: "Bảo vệ lao động nữ",
      content: [
        "Thai sản và nuôi con nhỏ",
        "Chế độ làm việc đặc thù",
        "Chống phân biệt đối xử",
        "Quyền bình đẳng trong công việc"
      ],
      price: "4.000.000 - 10.000.000 VNĐ",
      urgent: true
    },
    {
      icon: Users,
      title: "Hỗ trợ gia đình và phúc lợi",
      content: [
        "Chế độ nghỉ chăm sóc con",
        "Hỗ trợ gia đình khó khăn",
        "Trợ cấp thất nghiệp",
        "Bảo hiểm y tế gia đình"
      ],
      price: "2.500.000 - 7.000.000 VNĐ",
      urgent: false
    },
    {
      icon: Scale,
      title: "Tranh chấp & Khiếu nại",
      content: [
        "Tranh chấp lao động",
        "Khiếu nại về lương thưởng",
        "Vi phạm hợp đồng",
        "Bồi thường thiệt hại"
      ],
      price: "5.000.000 - 15.000.000 VNĐ",
      urgent: true
    }
  ];

  const testimonials = [
    {
      name: "Chị Nguyễn Thị Lan",
      content: "Luật sư đã giúp tôi khởi kiện công ty vì không trả lương thai sản đầy đủ, tôi đã nhận được toàn bộ quyền lợi.",
      rating: 5,
      case: "Tranh chấp thai sản"
    },
    {
      name: "Anh Trần Mạnh Hùng",
      content: "Cảm ơn luật sư đã tư vấn hợp đồng lao động khi bị sa thải không đúng luật, tôi đã được bồi thường xứng đáng.",
      rating: 5,
      case: "Sa thải trái luật"
    },
    {
      name: "Chị Hoàng Thị Mai",
      content: "Với sự giúp đỡ của luật sư, công ty tôi đã xây dựng chính sách nhân sự phù hợp, tránh nhiều tranh chấp lao động.",
      rating: 5,
      case: "Tư vấn doanh nghiệp"
    }
  ];

  const laborStats = [
    { label: "Tranh chấp giải quyết", value: "400+", color: "amber" },
    { label: "Người lao động được bảo vệ", value: "1000+", color: "orange" },
    { label: "Doanh nghiệp tư vấn", value: "150+", color: "yellow" },
    { label: "Tiền lương thu về", value: "20 tỷ+", color: "red" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 py-12 relative">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjEpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-teal-500 to-cyan-400 text-transparent bg-clip-text">
              Luật Lao Động và Quyền Lợi Gia Đình
            </h1>
            <p className="text-xl text-gray-300">
              Bảo vệ quyền lợi người lao động và hỗ trợ các vấn đề gia đình
            </p>
          </div>

          {/* Labor Rights Hotline */}
          <div className="bg-gradient-to-r from-blue-600/20 to-teal-600/20 backdrop-blur-lg rounded-xl p-6 mb-8 border border-blue-500/30">
            <div className="flex items-center space-x-4">
              <div className="bg-amber-500/20 p-3 rounded-full">
                <AlertTriangle className="h-8 w-8 text-amber-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-amber-400 mb-1">Hotline Bảo Vệ Lao Động</h3>
                <p className="text-gray-300 mb-2">Nếu bạn đang bị vi phạm quyền lợi lao động, hãy liên hệ ngay:</p>
                <div className="flex flex-wrap gap-4">
                  <a href="tel:19006100" className="bg-amber-500/20 border border-amber-500/30 text-amber-400 px-4 py-2 rounded-lg hover:bg-amber-500/30 transition-colors">
                    <Phone className="h-4 w-4 inline mr-2" />
                    Tổng đài LĐĐXHN: 1900.6100
                  </a>
                  <a href="tel:111" className="bg-red-500/20 border border-red-500/30 text-red-400 px-4 py-2 rounded-lg hover:bg-red-500/30 transition-colors">
                    <Phone className="h-4 w-4 inline mr-2" />
                    Bảo vệ trẻ em: 111
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Labor Rights Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {laborStats.map((stat, index) => (
              <div key={index} className={`bg-gradient-to-br from-${stat.color}-600/20 to-${stat.color}-400/20 backdrop-blur-lg rounded-lg p-4 border border-${stat.color}-500/30 text-center`}>
                <div className="text-3xl font-bold text-${stat.color}-400 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Labor Law Services */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-8 text-white">Dịch Vụ Pháp Lý Lao Động</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <div key={index} className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 hover:shadow-xl hover:shadow-amber-500/20 transition-all border border-gray-700">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-4">
                      <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-3 rounded-lg">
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
                        <p className="text-lg text-amber-400 font-semibold">{service.price}</p>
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

          {/* Labor Law Experts */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-8 text-white">Chuyên Gia Pháp Lý Lao Động</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {lawyers.map((lawyer) => (
                <div key={lawyer.id} className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 hover:shadow-xl hover:shadow-orange-500/20 transition-all">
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
                        <span key={idx} className="bg-amber-500/20 border border-amber-500/30 text-amber-400 px-2 py-1 rounded-full text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-semibold text-amber-400 mb-2">{lawyer.price}</p>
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

          {/* Labor Consultation Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">Tư Vấn Lao Động & Gia Đình</h2>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Họ tên</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-white"
                      placeholder="Nhập họ tên của bạn"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Số điện thoại</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-white"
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
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-white"
                    placeholder="email@example.com"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Vấn đề cần tư vấn</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-white"
                    >
                      <option value="">Chọn vấn đề</option>
                      {services.map((service, index) => (
                        <option key={index} value={service.title}>{service.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Loại hình công ty</label>
                    <select
                      value={formData.companyType}
                      onChange={(e) => setFormData({...formData, companyType: e.target.value})}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-white"
                    >
                      <option value="">Chọn loại hình</option>
                      <option value="doanh-nghiep-tu-nhan">Doanh nghiệp tư nhân</option>
                      <option value="công-ty-tnhh">Công ty TNHH</option>
                      <option value="công-ty-cổ-phan">Công ty cổ phần</option>
                      <option value="nhà-nước">Doanh nghiệp nhà nước</option>
                      <option value="khac">Khác</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Số lượng nhân viên</label>
                  <input
                    type="text"
                    value={formData.employees}
                    onChange={(e) => setFormData({...formData, employees: e.target.value})}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-white"
                    placeholder="Ví dụ: 50-100 nhân viên"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="urgent"
                    checked={formData.urgent}
                    onChange={(e) => setFormData({...formData, urgent: e.target.checked})}
                    className="w-4 h-4 text-amber-600 bg-gray-700 border-gray-600 rounded focus:ring-amber-500"
                  />
                  <label htmlFor="urgent" className="text-sm text-gray-300">
                    Vấn đề cần xử lý gấp (sa thải, không trả lương...)
                  </label>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Mô tả chi tiết</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    rows={4}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-white"
                    placeholder="Mô tả tình huống của bạn..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold py-3 px-6 rounded-lg hover:shadow-lg hover:shadow-amber-500/50 transition-all"
                >
                  Gửi yêu cầu tư vấn
                </button>
              </form>
            </div>

            {/* FAQ Section */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">Câu Hỏi Về Luật Lao Động</h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="border border-gray-700 rounded-lg">
                    <button
                      onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                      className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-gray-700/50 transition-colors"
                    >
                      <span className="text-white font-medium">{faq.question}</span>
                      {expandedFaq === index ? (
                        <ChevronUp className="h-5 w-5 text-amber-400" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-amber-400" />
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

              {/* Labor Rights Info */}
              <div className="mt-6 bg-amber-900/20 backdrop-blur-lg rounded-lg p-4 border border-amber-500/30">
                <h3 className="text-lg font-semibold text-amber-400 mb-3 flex items-center">
                  <Award className="h-5 w-5 mr-2" />
                  Quyền Lợi Cơ Bản Lao Động
                </h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-400 mr-2 mt-0.5" />
                    <span>Quyền được trả lương đúng hạn và đầy đủ</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-400 mr-2 mt-0.5" />
                    <span>Quyền nghỉ ngơi, nghỉ lễ, nghỉ phép</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-400 mr-2 mt-0.5" />
                    <span>Quyền tham gia BHXH, BHYT, BHTN</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-400 mr-2 mt-0.5" />
                    <span>Quyền được làm việc trong môi trường an toàn</span>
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
          <div className="bg-gradient-to-br from-amber-900 to-orange-900 text-white rounded-xl shadow-lg p-8 border border-amber-700/50">
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-amber-400 to-orange-400 text-transparent bg-clip-text">Bảo Vệ Quyền Lợi Lao Động Của Bạn</h2>
            <p className="mb-6 text-gray-300">
              Đội ngũ chuyên gia luật lao động của chúng tôi luôn sẵn sàng bảo vệ quyền lợi chính đáng cho người lao động và tư vấn cho doanh nghiệp.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <a href="tel:19006100" className="bg-gradient-to-r from-orange-500 to-amber-600 text-white font-semibold px-6 py-3 rounded-lg text-center hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300 transform hover:-translate-y-1">
                <Phone className="h-5 w-5 inline mr-2" />
                Hotline LĐĐXHN
              </a>
              <a href="#" className="bg-gradient-to-r from-amber-500 to-yellow-600 text-white font-semibold px-6 py-3 rounded-lg text-center hover:shadow-lg hover:shadow-amber-500/50 transition-all duration-300 transform hover:-translate-y-1">
                <FileText className="h-5 w-5 inline mr-2" />
                Kiểm tra hợp đồng
              </a>
              <a href="#" className="bg-gradient-to-r from-yellow-500 to-amber-600 text-white font-semibold px-6 py-3 rounded-lg text-center hover:shadow-lg hover:shadow-yellow-500/50 transition-all duration-300 transform hover:-translate-y-1">
                <TrendingUp className="h-5 w-5 inline mr-2" />
                Tính lương & BHXH
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}