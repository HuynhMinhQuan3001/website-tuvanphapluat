import React from 'react';
import { FileText, Gavel, Heart, UserCheck, Sparkles, ArrowRight, CheckCircle } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: Heart,
      title: "Tư Vấn Kết Hôn",
      description: "Hướng dẫn thủ tục đăng ký kết hôn, điều kiện và giấy tờ cần thiết",
      features: ["Thủ tục đăng ký", "Điều kiện kết hôn", "Giấy tờ cần thiết"],
      gradient: "gradient-bg-sunset",
      iconColor: "text-pink-400"
    },
    {
      icon: Gavel,
      title: "Ly Hôn & Phân Chia Tài Sản",
      description: "Hỗ trợ thủ tục ly hôn, phân chia tài sản và quyền nuôi con",
      features: ["Thủ tục ly hôn", "Phân chia tài sản", "Quyền nuôi con"],
      gradient: "gradient-bg-aurora",
      iconColor: "text-cyan-400"
    },
    {
      icon: FileText,
      title: "Hợp Đồng Tiền Hôn Nhân",
      description: "Soạn thảo và tư vấn hợp đồng tài chính trước khi kết hôn",
      features: ["Soạn thảo hợp đồng", "Tư vấn pháp lý", "Bảo vệ quyền lợi"],
      gradient: "gradient-bg-forest",
      iconColor: "text-green-400"
    },
    {
      icon: UserCheck,
      title: "Quyền & Nghĩa Vụ Vợ Chồng",
      description: "Tư vấn về quyền và nghĩa vụ của vợ chồng theo pháp luật",
      features: ["Quyền lợi vợ chồng", "Nghĩa vụ pháp lý", "Bảo vệ quyền"],
      gradient: "gradient-bg-ocean",
      iconColor: "text-blue-400"
    }
  ];

  return (
    <section id="services" className="py-20 gradient-bg-professional text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjEpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30 animate-gradient"></div>
        
        {/* Floating elements */}
        <div className="absolute top-20 left-10 w-16 h-16 bg-blue-500 rounded-full opacity-10 animate-float"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-purple-500 rounded-full opacity-10 animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-teal-500 rounded-full opacity-10 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center mb-6 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full glass-effect">
            <Sparkles className="h-4 w-4 mr-2 text-yellow-300" />
            <span className="text-sm font-medium text-yellow-300">Dịch vụ chuyên sâu</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 text-shadow-lg">
            <span className="gradient-text">Dịch Vụ Tư Vấn</span>
            <br />
            <span className="gradient-text-purple">Luật Hôn Nhân</span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Chúng tôi cung cấp các dịch vụ tư vấn luật hôn nhân toàn diện,
            từ kết hôn đến ly hôn và các vấn đề pháp lý liên quan
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div key={index} className="glass-effect-dark rounded-2xl p-8 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 transform hover:-translate-y-3 border border-white/10 card-hover-3d animate-fade-in-up group relative overflow-hidden" style={{ animationDelay: `${index * 0.1}s` }}>
              {/* Background decoration on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="flex items-start space-x-4">
                  <div className={`${service.gradient} p-4 rounded-xl group-hover:animate-glow-pulse transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-3`}>
                    <service.icon className={`h-6 w-6 text-white ${service.iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-3 text-shadow group-hover:animate-neon-glow">{service.title}</h3>
                    <p className="text-gray-300 mb-4 leading-relaxed group-hover:text-white transition-colors">{service.description}</p>
                    <ul className="space-y-3">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center text-sm text-gray-300 group hover:translate-x-2 transition-transform duration-200">
                          <CheckCircle className="h-4 w-4 text-green-400 mr-3 flex-shrink-0 animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                          <span className="group-hover:text-white transition-colors">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                {/* Interactive button overlay */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                  <button className="w-full py-2 px-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30 rounded-lg text-white font-medium hover:from-blue-500/30 hover:to-purple-500/30 transition-all duration-300">
                    Tìm hiểu thêm
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <a
            href="/contact"
            className="btn-hover-glow inline-flex items-center px-8 py-4 gradient-bg-gold text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-yellow-600/50 transition-all duration-300 transform hover:scale-105 interactive-scale"
          >
            <span>Tư Vấn Ngay</span>
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}