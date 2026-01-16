// import React, { useState, useEffect } from 'react';
// import { Shield, Users, Clock, Award, Heart, Baby, Scale, Briefcase, Sparkles, Zap, Moon, Sun, Play } from 'lucide-react';

// export function Hero() {
//   const [isDarkMode, setIsDarkMode] = useState(false);
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
//   const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

//   useEffect(() => {
//     const handleMouseMove = (e: MouseEvent) => {
//       setMousePosition({ x: e.clientX, y: e.clientY });
//     };
//     window.addEventListener('mousemove', handleMouseMove);
//     return () => window.removeEventListener('mousemove', handleMouseMove);
//   }, []);

//   useEffect(() => {
//     // Countdown timer for special offer
//     const targetDate = new Date();
//     targetDate.setDate(targetDate.getDate() + 7); // 7 days from now
    
//     const timer = setInterval(() => {
//       const now = new Date().getTime();
//       const distance = targetDate.getTime() - now;
      
//       if (distance > 0) {
//         setCountdown({
//           days: Math.floor(distance / (1000 * 60 * 60 * 24)),
//           hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
//           minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
//           seconds: Math.floor((distance % (1000 * 60)) / 1000)
//         });
//       }
//     }, 1000);
    
//     return () => clearInterval(timer);
//   }, []);

//   const toggleDarkMode = () => {
//     setIsDarkMode(!isDarkMode);
//     document.documentElement.classList.toggle('dark');
//   };

//   return (
//     <section className={`gradient-bg-professional text-white py-16 md:py-20 relative overflow-hidden transition-all duration-500 ${isDarkMode ? 'dark' : ''}`}>
//       {/* Enhanced animated background with mouse tracking */}
//       <div className="absolute inset-0">
//         <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjUwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjUwIiBoZWlnaHQ9IjUwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDUwIDAgTCAwIDAgMCA1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20 animate-gradient"></div>
        
//         {/* Mouse-following light effect */}
//         <div
//           className="absolute w-96 h-96 rounded-full pointer-events-none transition-opacity duration-300"
//           style={{
//             background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
//             left: mousePosition.x - 192,
//             top: mousePosition.y - 192,
//             opacity: isDarkMode ? 0.3 : 0.1
//           }}
//         />
        
//         {/* Enhanced floating elements */}
//         <div className="absolute top-10 left-10 w-20 h-20 bg-blue-400 rounded-full opacity-20 animate-float"></div>
//         <div className="absolute top-20 right-20 w-32 h-32 bg-purple-400 rounded-full opacity-10 animate-float" style={{ animationDelay: '1s' }}></div>
//         <div className="absolute bottom-20 left-20 w-16 h-16 bg-teal-400 rounded-full opacity-15 animate-float" style={{ animationDelay: '2s' }}></div>
//         <div className="absolute bottom-10 right-10 w-24 h-24 bg-indigo-400 rounded-full opacity-10 animate-float" style={{ animationDelay: '3s' }}></div>
        
//         {/* Animated particles */}
//         {[...Array(20)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
//             style={{
//               left: `${Math.random() * 100}%`,
//               top: `${Math.random() * 100}%`,
//               animationDelay: `${Math.random() * 3}s`,
//               animationDuration: `${2 + Math.random() * 2}s`
//             }}
//           />
//         ))}
        
//         {/* Sparkle effects */}
//         <div className="absolute top-1/4 left-1/4 animate-pulse">
//           <Sparkles className="h-6 w-6 text-yellow-300" />
//         </div>
//         <div className="absolute top-1/3 right-1/3 animate-pulse" style={{ animationDelay: '0.5s' }}>
//           <Sparkles className="h-8 w-8 text-yellow-200" />
//         </div>
//         <div className="absolute bottom-1/3 left-1/3 animate-pulse" style={{ animationDelay: '1s' }}>
//           <Sparkles className="h-5 w-5 text-yellow-400" />
//         </div>
//       </div>

//       {/* Dark mode toggle */}
//       <div className="absolute top-4 right-4 z-20">
//         <button
//           onClick={toggleDarkMode}
//           className="glass-effect hover:bg-white/20 p-3 rounded-full transition-all duration-300 interactive-scale group"
//           aria-label="Toggle dark mode"
//         >
//           {isDarkMode ? (
//             <Sun className="h-5 w-5 text-yellow-300 group-hover:text-yellow-200" />
//           ) : (
//             <Moon className="h-5 w-5 text-blue-300 group-hover:text-blue-200" />
//           )}
//         </button>
//       </div>
      
//       <div className="container mx-auto px-4 relative z-10">
//         <div className="max-w-4xl mx-auto text-center">
//           {/* Special offer countdown */}
//           <div className="mb-8 animate-fade-in-down">
//             <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-red-500/20 to-orange-500/20 backdrop-blur-sm rounded-full glass-effect border border-red-500/30">
//               <Zap className="h-4 w-4 mr-2 text-yellow-300 animate-pulse" />
//               <span className="text-sm font-medium text-yellow-300">Ưu đãi đặc biệt - Giảm 30% trong:</span>
//               <div className="ml-4 flex space-x-2">
//                 <div className="px-2 py-1 bg-red-500/30 rounded">
//                   <span className="text-xs font-bold">{String(countdown.days).padStart(2, '0')}</span>
//                   <span className="text-xs ml-1">ngày</span>
//                 </div>
//                 <div className="px-2 py-1 bg-red-500/30 rounded">
//                   <span className="text-xs font-bold">{String(countdown.hours).padStart(2, '0')}</span>
//                   <span className="text-xs ml-1">giờ</span>
//                 </div>
//                 <div className="px-2 py-1 bg-red-500/30 rounded">
//                   <span className="text-xs font-bold">{String(countdown.minutes).padStart(2, '0')}</span>
//                   <span className="text-xs ml-1">phút</span>
//                 </div>
//                 <div className="px-2 py-1 bg-red-500/30 rounded">
//                   <span className="text-xs font-bold">{String(countdown.seconds).padStart(2, '0')}</span>
//                   <span className="text-xs ml-1">giây</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="animate-fade-in-down" style={{ animationDelay: '0.2s' }}>
//             <div className="inline-flex items-center mb-6 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full glass-effect">
//               <Sparkles className="h-4 w-4 mr-2 text-yellow-300" />
//               <span className="text-sm font-medium text-yellow-300">AI-Powered Legal Solutions</span>
//             </div>
            
//             <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-shadow-lg">
//               <span className="gradient-text animate-pulse-glow">Tư Vấn Luật</span>
//               <span className="gradient-text-purple animate-pulse-glow" style={{ animationDelay: '0.5s' }}> Hôn Nhân</span>
//               <br />
//               <span className="text-blue-300">Chuyên Nghiệp</span>
//             </h1>
            
//             <p className="text-lg md:text-xl lg:text-2xl mb-8 text-gray-200 leading-relaxed animate-text-shimmer">
//               Đội ngũ luật sư giàu kinh nghiệm, hỗ trợ tư vấn 24/7 với công nghệ AI hiện đại
//             </p>
//           </div>
          
//           <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
//             <a
//               href="/tao-don"
//               className="btn-hover-glow px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-lg font-semibold rounded-xl hover:shadow-xl hover:shadow-blue-600/30 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-3 interactive-scale group relative overflow-hidden"
//             >
//               <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//               <svg className="w-6 h-6 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
//               </svg>
//               <span className="relative z-10">Tạo Đơn Pháp Lý</span>
//               <div className="absolute -top-2 -right-2 px-2 py-1 bg-red-500 text-white text-xs rounded-full animate-pulse">
//                 Hot
//               </div>
//             </a>
            
//             <a
//               href="/chat"
//               className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white text-lg font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-3 glass-effect interactive-scale group relative overflow-hidden"
//             >
//               <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//               <svg className="w-6 h-6 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
//               </svg>
//               <span className="relative z-10">Chat Luật Sư</span>
//               <div className="absolute -top-2 -right-2 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
//             </a>
//           </div>

//           {/* Video introduction section */}
//           <div className="mb-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
//             <div className="glass-effect-dark rounded-2xl p-6 max-w-2xl mx-auto group hover:bg-white/10 transition-all duration-300">
//               <div className="flex items-center space-x-4">
//                 <div className="gradient-bg-ocean p-4 rounded-full group-hover:animate-pulse-glow transition-all duration-300">
//                   <Play className="h-8 w-8 text-white" />
//                 </div>
//                 <div className="text-left">
//                   <h3 className="text-xl font-semibold text-white mb-1">Xem video giới thiệu</h3>
//                   <p className="text-gray-300">Tìm hiểu thêm về dịch vụ tư vấn của chúng tôi</p>
//                 </div>
//               </div>
//             </div>
//           </div>
          
//           <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8 mb-12 max-w-7xl mx-auto">
//             <a href="/marriage-law" className="block group animate-fade-in-up card-hover-3d" style={{ animationDelay: '0.1s' }} aria-label="Tìm hiểu về Luật Hôn nhân">
//               <div className="gradient-bg-gold rounded-xl aspect-square p-3 md:p-4 lg:p-6 transition-all duration-300 hover:shadow-xl hover:shadow-yellow-600/50 hover:scale-105 flex flex-col items-center justify-center text-center relative overflow-hidden">
//                 <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
//                 <Heart className="h-6 w-6 md:h-8 md:w-8 mb-2 text-white animate-bounce-slow" />
//                 <h3 className="text-sm md:text-base lg:text-lg xl:text-xl font-bold text-white leading-tight text-shadow">
//                   Luật Hôn nhân
//                 </h3>
//               </div>
//             </a>

//             <a href="/family-law" className="block group animate-fade-in-up card-hover-3d" style={{ animationDelay: '0.2s' }} aria-label="Tìm hiểu về Luật Gia đình và Trẻ em">
//               <div className="gradient-bg-navy rounded-xl aspect-square p-3 md:p-4 lg:p-6 transition-all duration-300 hover:shadow-xl hover:shadow-blue-800/50 hover:scale-105 flex flex-col items-center justify-center text-center relative overflow-hidden">
//                 <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
//                 <Users className="h-6 w-6 md:h-8 md:w-8 mb-2 text-white animate-bounce-slow" style={{ animationDelay: '0.3s' }} />
//                 <h3 className="text-sm md:text-base lg:text-lg xl:text-xl font-bold text-white leading-tight text-shadow">
//                   Luật Gia đình và Trẻ em
//                 </h3>
//               </div>
//             </a>

//             <a href="/civil-law" className="block group animate-fade-in-up card-hover-3d" style={{ animationDelay: '0.3s' }} aria-label="Tìm hiểu về Luật Dân sự">
//               <div className="gradient-bg-silver rounded-xl aspect-square p-3 md:p-4 lg:p-6 transition-all duration-300 hover:shadow-xl hover:shadow-purple-600/50 hover:scale-105 flex flex-col items-center justify-center text-center relative overflow-hidden">
//                 <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
//                 <Scale className="h-6 w-6 md:h-8 md:w-8 mb-2 text-white animate-bounce-slow" style={{ animationDelay: '0.6s' }} />
//                 <h3 className="text-sm md:text-base lg:text-lg xl:text-xl font-bold text-white leading-tight text-shadow">
//                   Luật Dân sự
//                 </h3>
//               </div>
//             </a>

//             <a href="/labor-law" className="block group animate-fade-in-up card-hover-3d" style={{ animationDelay: '0.4s' }} aria-label="Tìm hiểu về Luật Lao động và Quyền lợi Phụ nữ/Gia đình">
//               <div className="gradient-bg-burgundy rounded-xl aspect-square p-3 md:p-4 lg:p-6 transition-all duration-300 hover:shadow-xl hover:shadow-red-800/50 hover:scale-105 flex flex-col items-center justify-center text-center relative overflow-hidden">
//                 <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
//                 <Briefcase className="h-6 w-6 md:h-8 md:w-8 mb-2 text-white animate-bounce-slow" style={{ animationDelay: '0.9s' }} />
//                 <h3 className="text-sm md:text-base lg:text-lg xl:text-xl font-bold text-white leading-tight text-shadow">
//                   Luật Lao động
//                 </h3>
//               </div>
//             </a>
//           </div>

//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 lg:gap-8 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
//             <div className="text-center group interactive-scale">
//               <div className="glass-effect-colored rounded-xl p-4 mb-3 transition-all duration-300 group-hover:bg-white/20 group-hover:scale-105 group-hover:animate-pulse-glow">
//                 <Shield className="h-8 w-8 mx-auto mb-2 text-yellow-400" />
//               </div>
//               <h3 className="font-semibold mb-1 text-white">Bảo Mật</h3>
//               <p className="text-sm text-blue-200">Thông tin tuyệt đối bảo mật</p>
//             </div>
//             <div className="text-center group interactive-scale">
//               <div className="glass-effect-colored rounded-xl p-4 mb-3 transition-all duration-300 group-hover:bg-white/20 group-hover:scale-105 group-hover:animate-pulse-glow">
//                 <Users className="h-8 w-8 mx-auto mb-2 text-yellow-400" />
//               </div>
//               <h3 className="font-semibold mb-1 text-white">Chuyên Gia</h3>
//               <p className="text-sm text-blue-200">Luật sư giàu kinh nghiệm</p>
//             </div>
//             <div className="text-center group interactive-scale">
//               <div className="glass-effect-colored rounded-xl p-4 mb-3 transition-all duration-300 group-hover:bg-white/20 group-hover:scale-105 group-hover:animate-pulse-glow">
//                 <Clock className="h-8 w-8 mx-auto mb-2 text-yellow-400" />
//               </div>
//               <h3 className="font-semibold mb-1 text-white">24/7</h3>
//               <p className="text-sm text-blue-200">Hỗ trợ mọi lúc mọi nơi</p>
//             </div>
//             <div className="text-center group interactive-scale">
//               <div className="glass-effect-colored rounded-xl p-4 mb-3 transition-all duration-300 group-hover:bg-white/20 group-hover:scale-105 group-hover:animate-pulse-glow">
//                 <Award className="h-8 w-8 mx-auto mb-2 text-amber-400" />
//               </div>
//               <h3 className="font-semibold mb-1 text-white">Uy Tín</h3>
//               <p className="text-sm text-blue-200">Hơn 1000 vụ việc thành công</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


import React from 'react';
import { Shield, Users, Clock, Award, Heart, Baby, Scale, Briefcase } from 'lucide-react'; // Giữ icons cho visual

export function Hero() {
  return (
    <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white py-16 md:py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjUwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjUwIiBoZWlnaHQ9IjUwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDUwIDAgTCAwIDAgMCA1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in-down">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-300 via-cyan-300 to-teal-300">
              Tư Vấn Luật <span className="text-blue-400">Hôn Nhân</span>
              <br />Chuyên Nghiệp
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl mb-8 text-gray-300 leading-relaxed">
              Đội ngũ luật sư giàu kinh nghiệm, hỗ trợ tư vấn 24/7 với công nghệ AI hiện đại
            </p>
          </div>
          
          <div className="flex justify-center mb-12 animate-fade-in-up" style={{ animationDelay: '0.05s' }}>
            <a
              href="/tao-don"
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white text-lg font-semibold rounded-xl hover:shadow-xl hover:shadow-blue-600/30 transition-all duration-300 transform hover:scale-105 flex items-center space-x-3"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
              </svg>
              <span>Tạo Đơn Pháp Lý</span>
            </a>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8 mb-12 max-w-7xl mx-auto">
            <a href="/marriage-law" className="block group animate-fade-in-up" style={{ animationDelay: '0.1s' }} aria-label="Tìm hiểu về Luật Hôn nhân">
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl aspect-square p-3 md:p-4 lg:p-6 transition-all duration-300 hover:shadow-xl hover:shadow-blue-600/50 hover:scale-105 flex flex-col items-center justify-center text-center relative overflow-hidden card-hover">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <Heart className="h-6 w-6 md:h-8 md:w-8 mb-2 text-white animate-bounce-slow" />
                <h3 className="text-sm md:text-base lg:text-lg xl:text-xl font-bold text-white leading-tight">
                  Luật Hôn nhân
                </h3>
              </div>
            </a>

            <a href="/family-law" className="block group animate-fade-in-up" style={{ animationDelay: '0.2s' }} aria-label="Tìm hiểu về Luật Gia đình và Trẻ em">
              <div className="bg-gradient-to-br from-teal-600 to-cyan-700 rounded-xl aspect-square p-3 md:p-4 lg:p-6 transition-all duration-300 hover:shadow-xl hover:shadow-teal-600/50 hover:scale-105 flex flex-col items-center justify-center text-center relative overflow-hidden card-hover">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <Users className="h-6 w-6 md:h-8 md:w-8 mb-2 text-white animate-bounce-slow" style={{ animationDelay: '0.3s' }} />
                <h3 className="text-sm md:text-base lg:text-lg xl:text-xl font-bold text-white leading-tight">
                  Luật Gia đình và Trẻ em
                </h3>
              </div>
            </a>

            <a href="/civil-law" className="block group animate-fade-in-up" style={{ animationDelay: '0.3s' }} aria-label="Tìm hiểu về Luật Dân sự">
              <div className="bg-gradient-to-br from-slate-600 to-slate-700 rounded-xl aspect-square p-3 md:p-4 lg:p-6 transition-all duration-300 hover:shadow-xl hover:shadow-slate-600/50 hover:scale-105 flex flex-col items-center justify-center text-center relative overflow-hidden card-hover">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <Scale className="h-6 w-6 md:h-8 md:w-8 mb-2 text-white animate-bounce-slow" style={{ animationDelay: '0.6s' }} />
                <h3 className="text-sm md:text-base lg:text-lg xl:text-xl font-bold text-white leading-tight">
                  Luật Dân sự
                </h3>
              </div>
            </a>

            <a href="/labor-law" className="block group animate-fade-in-up" style={{ animationDelay: '0.4s' }} aria-label="Tìm hiểu về Luật Lao động và Quyền lợi Phụ nữ/Gia đình">
              <div className="bg-gradient-to-br from-blue-700 to-indigo-800 rounded-xl aspect-square p-3 md:p-4 lg:p-6 transition-all duration-300 hover:shadow-xl hover:shadow-blue-700/50 hover:scale-105 flex flex-col items-center justify-center text-center relative overflow-hidden card-hover">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <Briefcase className="h-6 w-6 md:h-8 md:w-8 mb-2 text-white animate-bounce-slow" style={{ animationDelay: '0.9s' }} />
                <h3 className="text-sm md:text-base lg:text-lg xl:text-xl font-bold text-white leading-tight">
                  Luật Lao động và Quyền lợi Phụ nữ/Gia đình
                </h3>
              </div>
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 lg:gap-8 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <div className="text-center group">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 mb-3 transition-all duration-300 group-hover:bg-white/20 group-hover:scale-105">
                <Shield className="h-8 w-8 mx-auto mb-2 text-yellow-400" />
              </div>
              <h3 className="font-semibold mb-1 text-white">Bảo Mật</h3>
              <p className="text-sm text-blue-200">Thông tin tuyệt đối bảo mật</p>
            </div>
            <div className="text-center group">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 mb-3 transition-all duration-300 group-hover:bg-white/20 group-hover:scale-105">
                <Users className="h-8 w-8 mx-auto mb-2 text-yellow-400" />
              </div>
              <h3 className="font-semibold mb-1 text-white">Chuyên Gia</h3>
              <p className="text-sm text-blue-200">Luật sư giàu kinh nghiệm</p>
            </div>
            <div className="text-center group">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 mb-3 transition-all duration-300 group-hover:bg-white/20 group-hover:scale-105">
                <Clock className="h-8 w-8 mx-auto mb-2 text-yellow-400" />
              </div>
              <h3 className="font-semibold mb-1 text-white">24/7</h3>
              <p className="text-sm text-blue-200">Hỗ trợ mọi lúc mọi nơi</p>
            </div>
            <div className="text-center group">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 mb-3 transition-all duration-300 group-hover:bg-white/20 group-hover:scale-105">
                <Award className="h-8 w-8 mx-auto mb-2 text-amber-400" />
              </div>
              <h3 className="font-semibold mb-1 text-white">Uy Tín</h3>
              <p className="text-sm text-blue-200">Hơn 1000 vụ việc thành công</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


