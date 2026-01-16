import React, { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  const testimonials = [
    {
      id: 1,
      name: "Nguyễn Thị Mai",
      role: "Doanh nhân",
      avatar: "NT",
      content: "Dịch vụ tư vấn rất chuyên nghiệp. Luật sư đã giúp tôi giải quyết vấn đề hôn nhân một cách nhanh chóng và hiệu quả. Rất hài lòng!",
      rating: 5,
      date: "Tháng 11, 2024"
    },
    {
      id: 2,
      name: "Trần Văn Hùng",
      role: "Kỹ sư",
      avatar: "TV",
      content: "Chatbot AI hỗ trợ 24/7 rất tiện lợi. Tôi đã nhận được tư vấn nhanh chóng cho vấn đề tài sản chung. Cảm ơn LawMarriage!",
      rating: 5,
      date: "Tháng 10, 2024"
    },
    {
      id: 3,
      name: "Lê Thị Hoa",
      role: "Giáo viên",
      avatar: "LH",
      content: "Quy trình tạo đơn pháp lý rất đơn giản và minh bạch. Chi phí hợp lý, đội ngũ luật sư tận tâm. Tôi sẽ giới thiệu cho bạn bè.",
      rating: 5,
      date: "Tháng 9, 2024"
    },
    {
      id: 4,
      name: "Phạm Minh Tuấn",
      role: "Nhà thiết kế",
      avatar: "PM",
      content: "Tôi rất ấn tượng với cách tiếp cận hiện đại kết hợp công nghệ AI. Tư vấn chính xác, giải thích rõ ràng, dễ hiểu.",
      rating: 5,
      date: "Tháng 8, 2024"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 gradient-bg-premium text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-200 rounded-full filter blur-3xl opacity-30 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-200 rounded-full filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-teal-200 rounded-full filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-flex items-center mb-6 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full glass-effect">
              <Star className="h-4 w-4 mr-2 text-yellow-300" />
              <span className="text-sm font-medium text-yellow-300">Đánh giá từ khách hàng</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 text-shadow-lg">
              <span className="gradient-text">Khách Hàng</span>
              <span className="gradient-text-purple"> Nói Gì</span>
            </h2>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Hơn 1000 khách hàng đã tin tưởng và hài lòng với dịch vụ tư vấn của chúng tôi
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Main testimonial card */}
            <div className="glass-effect-dark rounded-2xl p-8 md:p-12 border border-white/10 animate-fade-in-up">
              <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
                {/* Avatar */}
                <div className="flex-shrink-0">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full gradient-bg-ocean flex items-center justify-center text-2xl font-bold text-white shadow-xl">
                      {testimonials[currentTestimonial].avatar}
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <CheckMark className="h-5 w-5 text-white" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 text-center md:text-left">
                  <Quote className="h-8 w-8 text-blue-300 mb-4 inline-block" />
                  
                  <p className="text-lg md:text-xl text-gray-200 mb-6 leading-relaxed italic">
                    {testimonials[currentTestimonial].content}
                  </p>
                  
                  <div className="flex items-center justify-center md:justify-start mb-4">
                    {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-1">
                      {testimonials[currentTestimonial].name}
                    </h4>
                    <p className="text-gray-300 mb-1">{testimonials[currentTestimonial].role}</p>
                    <p className="text-gray-400 text-sm">{testimonials[currentTestimonial].date}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-12 md:-translate-x-16 glass-effect hover:bg-white/20 p-3 rounded-full transition-all duration-300 interactive-scale group"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-6 w-6 text-blue-300 group-hover:text-blue-200" />
            </button>
            
            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-12 md:translate-x-16 glass-effect hover:bg-white/20 p-3 rounded-full transition-all duration-300 interactive-scale group"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-6 w-6 text-blue-300 group-hover:text-blue-200" />
            </button>
          </div>

          {/* Testimonial indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial 
                    ? 'bg-blue-400 w-8' 
                    : 'bg-white/30 hover:bg-white/50'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {[
              { number: '1000+', label: 'Khách hàng tin tưởng', icon: <Users className="h-5 w-5" />, gradient: 'gradient-bg-sunset' },
              { number: '4.9/5', label: 'Đánh giá trung bình', icon: <Star className="h-5 w-5" />, gradient: 'gradient-bg-aurora' },
              { number: '98%', label: 'Khách hàng hài lòng', icon: <Heart className="h-5 w-5" />, gradient: 'gradient-bg-forest' },
              { number: '24/7', label: 'Hỗ trợ tư vấn', icon: <Clock className="h-5 w-5" />, gradient: 'gradient-bg-ocean' }
            ].map((stat, index) => (
              <div key={index} className="text-center group animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className={`${stat.gradient} p-4 rounded-xl mb-4 group-hover:scale-105 transition-all duration-300 mx-auto w-fit`}>
                  <div className="text-white">{stat.icon}</div>
                </div>
                <div className="text-2xl font-bold gradient-text mb-2">{stat.number}</div>
                <div className="text-sm text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// CheckMark icon component
function CheckMark({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
    </svg>
  );
}

// Import missing icons
import { Users, Heart, Clock } from 'lucide-react';