import React from 'react';
import { Scale, Sparkles } from 'lucide-react';

export function LoadingScreen({ message = "Đang tải..." }: { message?: string }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center gradient-bg-professional">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-32 h-32 bg-blue-400 rounded-full opacity-20 animate-float"></div>
        <div className="absolute top-40 right-40 w-24 h-24 bg-purple-400 rounded-full opacity-10 animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-40 w-20 h-20 bg-teal-400 rounded-full opacity-15 animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-40 right-20 w-28 h-28 bg-indigo-400 rounded-full opacity-10 animate-float" style={{ animationDelay: '3s' }}></div>
        
        {/* Animated particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10 text-center">
        {/* Logo with animation */}
        <div className="mb-8 animate-bounce-slow">
          <div className="relative inline-flex items-center justify-center">
            <Scale className="h-16 w-16 text-blue-300 animate-pulse-glow" />
            <Sparkles className="h-6 w-6 text-yellow-300 absolute -top-2 -right-2 animate-spin-slow" />
          </div>
        </div>
        
        {/* Loading text */}
        <h2 className="text-2xl font-bold text-white mb-4 animate-fade-in-up">
          <span className="gradient-text">LawMarriage</span>
        </h2>
        
        <p className="text-gray-300 mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {message}
        </p>
        
        {/* Loading spinner */}
        <div className="flex justify-center space-x-2 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <div className="w-3 h-3 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-3 h-3 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-3 h-3 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
      </div>
    </div>
  );
}

// Skeleton loading components for different content types
export function CardSkeleton() {
  return (
    <div className="glass-effect-dark rounded-xl p-6 animate-pulse">
      <div className="flex items-center space-x-4 mb-4">
        <div className="w-12 h-12 bg-gray-600 rounded-full"></div>
        <div className="flex-1">
          <div className="h-4 bg-gray-600 rounded mb-2 w-3/4"></div>
          <div className="h-3 bg-gray-700 rounded w-1/2"></div>
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 bg-gray-700 rounded"></div>
        <div className="h-3 bg-gray-700 rounded"></div>
        <div className="h-3 bg-gray-700 rounded w-5/6"></div>
      </div>
    </div>
  );
}

export function ListSkeleton({ items = 3 }: { items?: number }) {
  return (
    <div className="space-y-4">
      {[...Array(items)].map((_, i) => (
        <div key={i} className="flex items-center space-x-3 p-3 glass-effect-dark rounded-lg animate-pulse">
          <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
          <div className="flex-1">
            <div className="h-4 bg-gray-600 rounded mb-1 w-3/4"></div>
            <div className="h-3 bg-gray-700 rounded w-1/2"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function TableSkeleton({ rows = 5, columns = 4 }: { rows?: number; columns?: number }) {
  return (
    <div className="glass-effect-dark rounded-xl overflow-hidden">
      <div className="grid gap-4 p-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
        {[...Array(columns)].map((_, i) => (
          <div key={i} className="h-4 bg-gray-600 rounded animate-pulse"></div>
        ))}
      </div>
      <div className="border-t border-gray-700">
        {[...Array(rows)].map((_, rowIndex) => (
          <div key={rowIndex} className="grid gap-4 p-4 border-t border-gray-700" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
            {[...Array(columns)].map((_, colIndex) => (
              <div key={colIndex} className="h-3 bg-gray-700 rounded animate-pulse"></div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function FormSkeleton() {
  return (
    <div className="glass-effect-dark rounded-xl p-6 space-y-6">
      <div className="h-6 bg-gray-600 rounded w-1/3 animate-pulse"></div>
      
      <div className="space-y-2">
        <div className="h-4 bg-gray-600 rounded w-1/4 animate-pulse"></div>
        <div className="h-10 bg-gray-700 rounded animate-pulse"></div>
      </div>
      
      <div className="space-y-2">
        <div className="h-4 bg-gray-600 rounded w-1/4 animate-pulse"></div>
        <div className="h-10 bg-gray-700 rounded animate-pulse"></div>
      </div>
      
      <div className="space-y-2">
        <div className="h-4 bg-gray-600 rounded w-1/4 animate-pulse"></div>
        <div className="h-24 bg-gray-700 rounded animate-pulse"></div>
      </div>
      
      <div className="h-10 bg-gray-600 rounded animate-pulse"></div>
    </div>
  );
}