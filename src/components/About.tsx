import React from 'react';
import { Users, Award, Clock, CheckCircle, Sparkles, TrendingUp, Shield, Zap, Target } from 'lucide-react';

export function About() {
  const stats = [
    { icon: Users, number: "500+", label: "Khách hàng tin tưởng", gradient: "gradient-bg-sunset" },
    { icon: Award, number: "15+", label: "Năm kinh nghiệm", gradient: "gradient-bg-aurora" },
    { icon: CheckCircle, number: "1000+", label: "Vụ việc thành công", gradient: "gradient-bg-forest" },
    { icon: Clock, number: "24/7", label: "Hỗ trợ tư vấn", gradient: "gradient-bg-ocean" }
  ];

  const features = [
    {
      icon: Shield,
      title: "Chuyên nghiệp và uy tín",
      description: "Đội ngũ luật sư được cấp phép hành nghề, có kinh nghiệm lâu năm",
      gradient: "gradient-bg-sunset"
    },
    {
      icon: Zap,
      title: "Công nghệ AI tiên tiến",
      description: "Chatbot AI hỗ trợ tư vấn 24/7, phản hồi nhanh chóng và chính xác",
      gradient: "gradient-bg-aurora"
    },
    {
      icon: Shield,
      title: "Bảo mật thông tin",
      description: "Cam kết bảo mật tuyệt đối thông tin cá nhân và hồ sơ pháp lý",
      gradient: "gradient-bg-forest"
    },
    {
      icon: Target,
      title: "Chi phí minh bạch",
      description: "Báo giá rõ ràng, không phát sinh chi phí ngoài dự tính",
      gradient: "gradient-bg-ocean"
    }
  ];

  return (
    <section id="about" className="py-20 gradient-bg-premium text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-200 rounded-full filter blur-3xl opacity-30 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-200 rounded-full filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-teal-200 rounded-full filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-flex items-center mb-6 px-4 py-2 bg-blue-100 rounded-full">
              <Sparkles className="h-4 w-4 mr-2 text-blue-600" />
              <span className="text-sm font-medium text-blue-600">Về chúng tôi</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-shadow-lg">
              <span className="gradient-text">Về</span>
              <span className="gradient-text-purple"> LawMarriage</span>
            </h2>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Chúng tôi là đội ngũ luật sư chuyên nghiệp với nhiều năm kinh nghiệm
              trong lĩnh vực luật hôn nhân và gia đình
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6 animate-slide-in-left">
              <h3 className="text-3xl font-bold text-gray-900 mb-8 text-shadow">
                Tại sao <span className="gradient-text">chọn chúng tôi?</span>
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <div key={index} className="group">
                    <div className="flex items-start space-x-4 p-4 rounded-xl hover:bg-white/50 transition-all duration-300 card-hover interactive-scale">
                      <div className={`${feature.gradient} p-3 rounded-lg group-hover:animate-pulse-glow transition-all duration-300`}>
                        <feature.icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">{feature.title}</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="glass-effect p-8 rounded-2xl animate-slide-in-right">
              <div className="text-center mb-8">
                <TrendingUp className="h-12 w-12 text-blue-600 mx-auto mb-4 animate-pulse-glow" />
                <h3 className="text-2xl font-bold text-gray-900 text-shadow">
                  Thống kê <span className="gradient-text">hoạt động</span>
                </h3>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center group animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className={`${stat.gradient} p-6 rounded-xl mb-4 group-hover:scale-105 transition-all duration-300 card-hover`}>
                      <stat.icon className="h-8 w-8 text-white mx-auto" />
                    </div>
                    <div className="text-3xl font-bold gradient-text mb-2">{stat.number}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}