// JSX runtime (React 17+) is used, explicit default React import not required
import { useState } from 'react';
import { Scale, Menu, X, Heart, Users, Briefcase, User, LogIn, Shield, MessageCircle, Sparkles } from 'lucide-react';
import { ThemeSwitcher } from './ui/theme-switcher';

interface HeaderProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  user?: { username: string } | null;
  onLogout?: () => void;
}

export function Header({ isMenuOpen, setIsMenuOpen, user, onLogout }: HeaderProps) {

  return (
    <header className="glass-effect-dark sticky top-0 z-40 border-b border-white/10 backdrop-blur-xl transition-all duration-300">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <a href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity group">
            <div className="relative">
              <Scale className="h-8 w-8 text-blue-400 group-hover:animate-pulse-glow" />
              <Sparkles className="h-4 w-4 text-yellow-300 absolute -top-1 -right-1 animate-pulse" />
            </div>
            <span className="text-xl font-bold gradient-text-gold animate-wave-text">
              <span>L</span><span>a</span><span>w</span><span>M</span><span>a</span><span>r</span><span>r</span><span>i</span><span>a</span><span>g</span><span>e</span>
            </span>
          </a>
          
          <nav className="hidden md:flex items-center space-x-8">
            <div className="relative group">
              <button className="text-gray-300 hover:text-blue-400 transition-colors flex items-center interactive-scale">
                Dịch vụ
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute left-0 mt-2 w-56 rounded-md shadow-lg glass-effect-dark ring-1 ring-blue-500/20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="py-2">
                  <a href="/marriage-law" className="block px-4 py-2 text-gray-300 hover:bg-white/10 hover:text-blue-400 transition-all">
                    <Heart className="inline h-4 w-4 mr-2" />
                    Luật Hôn nhân
                  </a>
                  <a href="/family-law" className="block px-4 py-2 text-gray-300 hover:bg-white/10 hover:text-blue-400 transition-all">
                    <Users className="inline h-4 w-4 mr-2" />
                    Luật Gia đình và Trẻ em
                  </a>
                  <a href="/civil-law" className="block px-4 py-2 text-gray-300 hover:bg-white/10 hover:text-blue-400 transition-all">
                    <Scale className="inline h-4 w-4 mr-2" />
                    Luật Dân sự
                  </a>
                  <a href="/labor-law" className="block px-4 py-2 text-gray-300 hover:bg-white/10 hover:text-blue-400 transition-all">
                    <Briefcase className="inline h-4 w-4 mr-2" />
                    Luật Lao động
                  </a>
                </div>
              </div>
            </div>
            <a href="/chat" className="btn-hover-glow px-4 py-2 gradient-bg-gold text-white rounded-lg hover:shadow-lg hover:shadow-yellow-600/20 transition-all flex items-center gap-2 interactive-scale">
              <MessageCircle className="h-4 w-4" />
              Chat Luật sư
            </a>
            <a href="/tao-don" className="btn-hover-glow px-4 py-2 gradient-bg-navy text-white rounded-lg hover:shadow-lg hover:shadow-blue-600/20 transition-all interactive-scale">Tạo Đơn</a>
            {user && (
              <a href="/don-da-tao" className="btn-hover-glow px-4 py-2 gradient-bg-silver text-white rounded-lg hover:shadow-lg hover:shadow-purple-600/20 transition-all interactive-scale">Đơn đã tạo</a>
            )}
            <a href="#about" className="text-gray-300 hover:text-blue-400 transition-colors interactive-scale">Về chúng tôi</a>
            <a href="#contact" className="text-gray-300 hover:text-blue-400 transition-colors interactive-scale">Liên hệ</a>
            <div className="flex items-center space-x-4">
              {user ? (
                <>
                  {/* Admin Dashboard Link - only for admin user */}
                  {user.username === 'admin' && (
                    <a href="/admin" className="text-amber-400 hover:text-amber-300 transition-colors flex items-center space-x-1 bg-amber-500/10 px-3 py-2 rounded-lg hover:bg-amber-500/20 interactive-scale">
                      <Shield className="h-4 w-4" />
                      <span>Admin</span>
                    </a>
                  )}
                  <a href="/account" className="text-blue-300 hover:text-blue-200 transition-colors flex items-center space-x-1 interactive-scale">
                    <User className="h-4 w-4" />
                    <span>{user.username}</span>
                  </a>
                  <button onClick={onLogout} className="btn-hover-glow px-4 py-2 bg-gradient-to-r from-slate-600 to-slate-700 text-white rounded-lg hover:shadow-lg hover:shadow-slate-600/20 transition-all interactive-scale">Đăng xuất</button>
                </>
              ) : (
                <>
                  <a href="/login" className="btn-hover-glow px-4 py-2 gradient-bg-ocean text-white rounded-lg hover:shadow-lg hover:shadow-blue-600/20 transition-all interactive-scale">Đăng nhập</a>
                  <a href="/signup" className="btn-hover-glow px-4 py-2 gradient-bg-aurora text-white rounded-lg hover:shadow-lg hover:shadow-cyan-600/20 transition-all interactive-scale">Đăng ký</a>
                </>
              )}
            </div>
          </nav>

          <div className="flex items-center space-x-4">
            {/* Theme Switcher */}
            <div className="hidden md:block">
              <ThemeSwitcher />
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-300 hover:text-blue-400 interactive-scale"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden glass-effect-dark border-t border-white/10 absolute top-full left-0 right-0 shadow-2xl animate-slide-in-down">
          <div className="px-4 py-6 space-y-6 max-h-[80vh] overflow-y-auto">
            {/* Mobile Theme Switcher */}
            <div className="flex justify-center">
              <ThemeSwitcher />
            </div>
            <div className="space-y-3">
              <div className="font-semibold gradient-text text-lg mb-3">Dịch vụ</div>
              <a href="/marriage-law" className="block py-3 pl-4 text-gray-300 hover:text-blue-400 hover:bg-white/10 rounded-lg transition-all duration-200 interactive-scale">
                <div className="flex items-center space-x-3">
                  <Heart className="h-4 w-4 text-pink-400" />
                  <span>Luật Hôn nhân</span>
                </div>
              </a>
              <a href="/family-law" className="block py-3 pl-4 text-gray-300 hover:text-blue-400 hover:bg-white/10 rounded-lg transition-all duration-200 interactive-scale">
                <div className="flex items-center space-x-3">
                  <Users className="h-4 w-4 text-cyan-400" />
                  <span>Luật Gia đình và Trẻ em</span>
                </div>
              </a>
              <a href="/civil-law" className="block py-3 pl-4 text-gray-300 hover:text-blue-400 hover:bg-white/10 rounded-lg transition-all duration-200 interactive-scale">
                <div className="flex items-center space-x-3">
                  <Scale className="h-4 w-4 text-green-400" />
                  <span>Luật Dân sự</span>
                </div>
              </a>
              <a href="/labor-law" className="block py-3 pl-4 text-gray-300 hover:text-blue-400 hover:bg-white/10 rounded-lg transition-all duration-200 interactive-scale">
                <div className="flex items-center space-x-3">
                  <Briefcase className="h-4 w-4 text-purple-400" />
                  <span>Luật Lao động</span>
                </div>
              </a>
              <a href="/chat" className="block py-3 pl-4 text-gray-300 hover:text-blue-400 hover:bg-white/10 rounded-lg transition-all duration-200 interactive-scale">
                <div className="flex items-center space-x-3">
                  <MessageCircle className="h-4 w-4 text-blue-400" />
                  <span>Chat với Luật sư</span>
                </div>
              </a>
              <a href="/tao-don" className="block py-3 pl-4 text-gray-300 hover:text-blue-400 hover:bg-white/10 rounded-lg transition-all duration-200 interactive-scale">
                <div className="flex items-center space-x-3">
                  <svg className="h-4 w-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                  </svg>
                  <span>Tạo Đơn Pháp Lý</span>
                </div>
              </a>
              {user && (
                <a href="/don-da-tao" className="block py-3 pl-4 text-gray-300 hover:text-blue-400 hover:bg-white/10 rounded-lg transition-all duration-200 interactive-scale">
                  <div className="flex items-center space-x-3">
                    <svg className="h-4 w-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span>Đơn đã tạo</span>
                  </div>
                </a>
              )}
            </div>

            <div className="border-t border-white/10 pt-4 space-y-3">
              <a href="#about" className="block py-3 text-gray-300 hover:text-blue-400 hover:bg-white/10 rounded-lg transition-all duration-200 interactive-scale">
                Về chúng tôi
              </a>
              <a href="#contact" className="block py-3 text-gray-300 hover:text-blue-400 hover:bg-white/10 rounded-lg transition-all duration-200 interactive-scale">
                Liên hệ
              </a>
            </div>

            {user ? (
              <div className="border-t border-white/10 pt-4">
                <div className="glass-effect rounded-lg p-4 mb-4 animate-fade-in-up">
                  <div className="flex items-center space-x-3">
                    <div className="gradient-bg-ocean p-2 rounded-full">
                      <User className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <div className="text-blue-300 font-medium">{user.username}</div>
                      <div className="text-gray-400 text-sm">Đã đăng nhập</div>
                    </div>
                  </div>
                </div>
                {/* Admin Dashboard Link for mobile - only for admin user */}
                {user.username === 'admin' && (
                  <a
                    href="/admin"
                    className="w-full mb-3 btn-hover-glow px-4 py-3 gradient-bg-sunset text-white rounded-lg hover:shadow-lg hover:shadow-pink-600/20 transition-all duration-200 transform hover:scale-[1.02] flex items-center justify-center space-x-2 interactive-scale"
                  >
                    <Shield className="h-4 w-4" />
                    <span>Admin Dashboard</span>
                  </a>
                )}
                <a
                  href="/account"
                  className="w-full mb-3 btn-hover-glow px-4 py-3 gradient-bg-ocean text-white rounded-lg hover:shadow-lg hover:shadow-blue-600/20 transition-all duration-200 transform hover:scale-[1.02] flex items-center justify-center space-x-2 interactive-scale"
                >
                  <User className="h-4 w-4" />
                  <span>Tài khoản của tôi</span>
                </a>
                {/* Nút đăng xuất cho tất cả users */}
                <button
                  onClick={onLogout}
                  className="w-full btn-hover-glow px-4 py-3 bg-gradient-to-r from-slate-600 to-slate-700 text-white rounded-lg hover:shadow-lg hover:shadow-slate-600/20 transition-all duration-200 transform hover:scale-[1.02] flex items-center justify-center space-x-2 interactive-scale"
                >
                  <LogIn className="h-4 w-4" />
                  <span>Đăng xuất</span>
                </button>
              </div>
            ) : (
              <div className="border-t border-white/10 pt-4 space-y-3">
                <a href="/login" className="block btn-hover-glow px-4 py-3 gradient-bg-ocean text-white rounded-lg hover:shadow-lg hover:shadow-blue-600/20 transition-all duration-200 transform hover:scale-[1.02] text-center interactive-scale">
                  Đăng nhập
                </a>
                <a href="/signup" className="block btn-hover-glow px-4 py-3 gradient-bg-aurora text-white rounded-lg hover:shadow-lg hover:shadow-cyan-600/20 transition-all duration-200 transform hover:scale-[1.02] text-center interactive-scale">
                  Đăng ký
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}