import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Users,
  MessageSquare,
  Calendar,
  Star,
  Shield,
  ChevronRight,
  Headphones,
  Video,
  Building
} from 'lucide-react';
import axios from 'axios';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    urgency: 'normal',
    preferredTime: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [currentUser, setCurrentUser] = useState<any>(null);

  // Load current user data on component mount
  useEffect(() => {
    const userStr = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (userStr && token) {
      try {
        const user = JSON.parse(userStr);
        setCurrentUser(user);
        
        // Pre-fill form with user data
        setFormData(prev => ({
          ...prev,
          name: user.displayName || user.username || '',
          email: user.email || '',
          phone: user.phone || ''
        }));
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }
  }, []);

  const services = [
    { id: 'marriage', name: 'Tư vấn kết hôn', icon: '💑' },
    { id: 'divorce', name: 'Ly hôn & phân chia tài sản', icon: '⚖️' },
    { id: 'child', name: 'Quyền nuôi con & cấp dưỡng', icon: '👶' },
    { id: 'property', name: 'Tài sản hôn nhân', icon: '💰' },
    { id: 'contract', name: 'Hợp đồng tiền hôn nhân', icon: '📝' },
    { id: 'inheritance', name: 'Thừa kế & di sản', icon: '🏛️' }
  ];

  const consultationTypes = [
    {
      title: 'Tư vấn trực tiếp',
      icon: <Users className="h-8 w-8" />,
      description: 'Gặp mặt trực tiếp tại văn phòng',
      duration: '60-90 phút',
      features: ['Phân tích chi tiết', 'Tài liệu pháp lý', 'Lập kế hoạch']
    },
    {
      title: 'Tư vấn trực tuyến',
      icon: <Video className="h-8 w-8" />,
      description: 'Video call hoặc điện thoại',
      duration: '45-60 phút',
      features: ['Tiết kiệm thời gian', 'Linh hoạt', 'Ghi âm cuộc gọi']
    },
    {
      title: 'Tư vấn khẩn cấp',
      icon: <Headphones className="h-8 w-8" />,
      description: 'Hỗ trợ 24/7',
      duration: '15-30 phút',
      features: ['Ưu tiên cao', 'Nhanh chóng', 'Đánh giá tình huống']
    }
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Include current user information in the request
      const requestData = {
        ...formData,
        userId: currentUser?.id || currentUser?._id,
        username: currentUser?.username || currentUser?.email,
        isAuthenticated: !!currentUser
      };

      // Send to backend API
      await axios.post('/api/contact', requestData);
      setSubmitStatus('success');

      // Reset form after successful submission (keep user data)
      setFormData(prev => ({
        ...prev,
        service: '',
        urgency: 'normal',
        preferredTime: '',
        message: ''
      }));
    } catch (error) {
      console.error('Contact form error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);

      // Reset status after 5 seconds
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="gradient-bg-professional text-white py-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full filter blur-3xl opacity-5"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-300 rounded-full filter blur-3xl opacity-5"></div>
        <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-purple-300 rounded-full filter blur-3xl opacity-5 animate-float"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-flex items-center mb-6 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full glass-effect">
              <MessageSquare className="h-4 w-4 mr-2 text-yellow-300" />
              <span className="text-sm font-medium text-yellow-300">Liên hệ tư vấn</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 text-shadow-lg">
              <span className="gradient-text">Liên Hệ</span>
              <br />
              <span className="gradient-text-purple">Tư Vấn Pháp Lý</span>
            </h2>
            
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Đội ngũ luật sư chuyên môn cao sẵn sàng hỗ trợ bạn 24/7.
              Đặt lịch tư vấn ngay để được giải đáp các vấn đề pháp lý.
            </p>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[
              { number: '1000+', label: 'Vụ việc thành công', icon: <Star className="h-5 w-5" />, gradient: 'gradient-bg-sunset' },
              { number: '15+', label: 'Luật sư kinh nghiệm', icon: <Users className="h-5 w-5" />, gradient: 'gradient-bg-aurora' },
              { number: '99%', label: 'Khách hàng hài lòng', icon: <Shield className="h-5 w-5" />, gradient: 'gradient-bg-forest' },
              { number: '24/7', label: 'Hỗ trợ khách hàng', icon: <Headphones className="h-5 w-5" />, gradient: 'gradient-bg-ocean' }
            ].map((stat, index) => (
              <div key={index} className="glass-effect-dark rounded-xl p-6 text-center group hover:bg-white/10 transition-all duration-300 card-hover-3d animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className={`${stat.gradient} p-3 rounded-lg mb-4 group-hover:animate-pulse-glow transition-all duration-300 mx-auto w-fit`}>
                  <div className="text-white">{stat.icon}</div>
                </div>
                <div className="text-3xl font-bold gradient-text mb-2">{stat.number}</div>
                <div className="text-gray-300 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2 animate-slide-in-left">
              <div className="glass-effect-dark rounded-2xl p-8 border border-white/10">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 gradient-bg-ocean rounded-full mb-4">
                    <Calendar className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-2">
                    <span className="gradient-text">Đặt Lịch</span>
                    <span className="gradient-text-purple">Tư Vấn</span>
                  </h3>
                  <p className="text-gray-300">Điền thông tin và chúng tôi sẽ liên hệ lại sớm nhất</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white font-medium mb-2">
                        Họ và tên *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full p-3 glass-effect border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="Nhập họ và tên"
                      />
                    </div>

                    <div>
                      <label className="block text-white font-medium mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full p-3 glass-effect border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="example@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white font-medium mb-2">
                      Số điện thoại *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full p-3 glass-effect border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="0123 456 789"
                    />
                  </div>

                  <div>
                    <label className="block text-white font-medium mb-2">
                      Dịch vụ cần tư vấn *
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full p-3 glass-effect border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    >
                      <option value="" className="bg-gray-800">Chọn dịch vụ</option>
                      {services.map(service => (
                        <option key={service.id} value={service.id} className="bg-gray-800">
                          {service.icon} {service.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white font-medium mb-2">
                        Mức độ ưu tiên
                      </label>
                      <select
                        name="urgency"
                        value={formData.urgency}
                        onChange={handleChange}
                        className="w-full p-3 glass-effect border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      >
                        <option value="normal" className="bg-gray-800">Bình thường (24-48h)</option>
                        <option value="urgent" className="bg-gray-800">Khẩn cấp (trong 24h)</option>
                        <option value="emergency" className="bg-gray-800">Đặc biệt khẩn cấp (trong 2h)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-white font-medium mb-2">
                        Thời gian mong muốn
                      </label>
                      <input
                        type="datetime-local"
                        name="preferredTime"
                        value={formData.preferredTime}
                        onChange={handleChange}
                        className="w-full p-3 glass-effect border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white font-medium mb-2">
                      Mô tả chi tiết vấn đề
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full p-3 glass-effect border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Vui lòng mô tả chi tiết tình huống pháp lý của bạn..."
                    ></textarea>
                  </div>

                  {/* Submit Status Messages */}
                  {submitStatus === 'success' && (
                    <div className="bg-green-500/20 border border-green-500/50 rounded-lg p-4 text-green-300 animate-fade-in-up">
                      ✅ Yêu cầu của bạn đã được gửi thành công! Chúng tôi sẽ liên hệ lại trong thời gian sớm nhất.
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 text-red-300 animate-fade-in-up">
                      ❌ Có lỗi xảy ra. Vui lòng thử lại hoặc liên hệ trực tiếp qua hotline.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-hover-glow w-full gradient-bg-ocean text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed interactive-scale"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Đang xử lý...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        <span>Gửi Yêu Cầu Tư Vấn</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6 animate-slide-in-right">
              {/* Consultation Types */}
              <div className="glass-effect-dark rounded-2xl p-6 border border-white/10">
                <h4 className="text-xl font-bold gradient-text mb-4">Hình Thức Tư Vấn</h4>
                <div className="space-y-4">
                  {consultationTypes.map((type, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-white/10 transition-all duration-300 cursor-pointer card-hover interactive-scale">
                      <div className="gradient-bg-ocean p-2 rounded-lg">
                        <div className="text-white">{type.icon}</div>
                      </div>
                      <div>
                        <h5 className="font-semibold text-white">{type.title}</h5>
                        <p className="text-gray-300 text-sm">{type.description}</p>
                        <div className="text-gray-400 text-xs mt-1">{type.duration}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Info */}
              <div className="glass-effect-dark rounded-2xl p-6 border border-white/10">
                <h4 className="text-xl font-bold gradient-text mb-4">Thông Tin Liên Hệ</h4>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 group">
                    <div className="gradient-bg-sunset p-3 rounded-lg group-hover:animate-pulse-glow transition-all">
                      <Phone className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-medium">Hotline</p>
                      <p className="gradient-text-gold font-bold text-lg">1900 1234</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 group">
                    <div className="gradient-bg-aurora p-3 rounded-lg group-hover:animate-pulse-glow transition-all">
                      <Mail className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-medium">Email</p>
                      <p className="text-gray-300">info@lawmarriage.vn</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 group">
                    <div className="gradient-bg-forest p-3 rounded-lg group-hover:animate-pulse-glow transition-all">
                      <MapPin className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-medium">Văn phòng</p>
                      <p className="text-gray-300">123 Nguyễn Huệ, Q.1, TP.HCM</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 group">
                    <div className="gradient-bg-ocean p-3 rounded-lg group-hover:animate-pulse-glow transition-all">
                      <Clock className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-medium">Giờ làm việc</p>
                      <p className="text-gray-300">24/7 (Hỗ trợ khẩn cấp)</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick CTA */}
              <div className="gradient-bg-sunset rounded-2xl p-6 text-center animate-pulse-glow">
                <MessageSquare className="h-12 w-12 text-white mx-auto mb-3 animate-bounce-slow" />
                <h4 className="text-xl font-bold text-white mb-2">Tư Vấn Miễn Phí!</h4>
                <p className="text-white/90 text-sm mb-4">
                  Đăng ký tài khoản để nhận 30 phút tư vấn miễn phí
                </p>
                <a
                  href="/signup"
                  className="btn-hover-glow inline-flex items-center bg-white text-orange-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-all interactive-scale"
                >
                  Đăng Ký Ngay
                  <ChevronRight className="ml-1 h-4 w-4" />
                </a>
              </div>

              {/* User Chat Access */}
              {currentUser && (
                <div className="gradient-bg-ocean rounded-2xl p-6 text-center animate-pulse-glow">
                  <MessageSquare className="h-12 w-12 text-white mx-auto mb-3 animate-bounce-slow" />
                  <h4 className="text-xl font-bold text-white mb-2">Truy Cập Chat</h4>
                  <p className="text-white/90 text-sm mb-4">
                    Nếu bạn đã có lịch hẹn, hãy truy cập chat để tư vấn trực tiếp
                  </p>
                  <a
                    href="/user/consultation-chat"
                    className="btn-hover-glow inline-flex items-center bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-all interactive-scale"
                  >
                    Vào Chat Ngay
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}