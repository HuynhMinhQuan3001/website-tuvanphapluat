import React from 'react';
import { Scale, Facebook, Mail, Phone, MapPin, Twitter, Linkedin, Instagram, Youtube, ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="gradient-bg-professional text-white py-16 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-300 rounded-full filter blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4 animate-fade-in-up">
              <div className="flex items-center space-x-2 group">
                <div className="relative">
                  <Scale className="h-8 w-8 text-blue-300 group-hover:animate-pulse-glow" />
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                </div>
                <span className="text-xl font-bold gradient-text">LawMarriage</span>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Đơn vị tư vấn luật hôn nhân hàng đầu với đội ngũ chuyên gia giàu kinh nghiệm và công nghệ AI tiên tiến.
              </p>
              <div className="flex space-x-3">
                <a href="#" className="glass-effect hover:bg-white/20 p-2 rounded-full transition-all duration-300 interactive-scale group">
                  <Facebook className="h-5 w-5 text-blue-300 group-hover:text-blue-200" />
                </a>
                <a href="#" className="glass-effect hover:bg-white/20 p-2 rounded-full transition-all duration-300 interactive-scale group">
                  <Twitter className="h-5 w-5 text-blue-300 group-hover:text-blue-200" />
                </a>
                <a href="#" className="glass-effect hover:bg-white/20 p-2 rounded-full transition-all duration-300 interactive-scale group">
                  <Linkedin className="h-5 w-5 text-blue-300 group-hover:text-blue-200" />
                </a>
                <a href="#" className="glass-effect hover:bg-white/20 p-2 rounded-full transition-all duration-300 interactive-scale group">
                  <Instagram className="h-5 w-5 text-blue-300 group-hover:text-blue-200" />
                </a>
                <a href="#" className="glass-effect hover:bg-white/20 p-2 rounded-full transition-all duration-300 interactive-scale group">
                  <Youtube className="h-5 w-5 text-blue-300 group-hover:text-blue-200" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <h3 className="text-lg font-semibold mb-4 gradient-text-gold">Liên kết nhanh</h3>
              <ul className="space-y-3">
                <li><a href="#services" className="text-gray-300 hover:text-white transition-colors inline-flex items-center group interactive-scale">
                  <span className="w-1 h-1 bg-blue-400 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Dịch vụ
                </a></li>
                <li><a href="#about" className="text-gray-300 hover:text-white transition-colors inline-flex items-center group interactive-scale">
                  <span className="w-1 h-1 bg-blue-400 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Về chúng tôi
                </a></li>
                <li><a href="#contact" className="text-gray-300 hover:text-white transition-colors inline-flex items-center group interactive-scale">
                  <span className="w-1 h-1 bg-blue-400 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Liên hệ
                </a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors inline-flex items-center group interactive-scale">
                  <span className="w-1 h-1 bg-blue-400 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Tin tức
                </a></li>
              </ul>
            </div>

            {/* Services */}
            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-lg font-semibold mb-4 gradient-text-gold">Dịch vụ chính</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors inline-flex items-center group interactive-scale">
                  <span className="w-1 h-1 bg-green-400 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Tư vấn kết hôn
                </a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors inline-flex items-center group interactive-scale">
                  <span className="w-1 h-1 bg-green-400 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Ly hôn
                </a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors inline-flex items-center group interactive-scale">
                  <span className="w-1 h-1 bg-green-400 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Phân chia tài sản
                </a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors inline-flex items-center group interactive-scale">
                  <span className="w-1 h-1 bg-green-400 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Hợp đồng tiền hôn nhân
                </a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <h3 className="text-lg font-semibold mb-4 gradient-text-gold">Thông tin liên hệ</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3 group">
                  <div className="glass-effect p-2 rounded-lg group-hover:bg-white/20 transition-all">
                    <MapPin className="h-5 w-5 text-yellow-300" />
                  </div>
                  <span className="text-gray-300">123 Đường ABC, Quận 1, TP.HCM</span>
                </li>
                <li className="flex items-center space-x-3 group">
                  <div className="glass-effect p-2 rounded-lg group-hover:bg-white/20 transition-all">
                    <Phone className="h-5 w-5 text-yellow-300" />
                  </div>
                  <span className="text-gray-300">0123 456 789</span>
                </li>
                <li className="flex items-center space-x-3 group">
                  <div className="glass-effect p-2 rounded-lg group-hover:bg-white/20 transition-all">
                    <Mail className="h-5 w-5 text-yellow-300" />
                  </div>
                  <span className="text-gray-300">info@lawmarriage.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 mt-12 pt-8 text-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <p className="text-gray-300">
              © 2024 LawMarriage. Tất cả quyền được bảo lưu. |
              <a href="#" className="hover:text-white ml-1 transition-colors interactive-scale">Chính sách bảo mật</a> |
              <a href="#" className="hover:text-white ml-1 transition-colors interactive-scale">Điều khoản sử dụng</a>
            </p>
          </div>
        </div>
      </div>

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className="absolute bottom-8 right-8 glass-effect hover:bg-white/20 p-3 rounded-full transition-all duration-300 interactive-scale group"
        aria-label="Scroll to top"
      >
        <ArrowUp className="h-5 w-5 text-blue-300 group-hover:text-blue-200" />
      </button>
    </footer>
  );
}