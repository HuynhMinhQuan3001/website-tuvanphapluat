import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  text?: string;
}

export function LoadingSpinner({ size = 'md', className = '', text }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8'
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="relative">
        <Loader2 className={`${sizeClasses[size]} animate-spin text-blue-500`} />
        <div className={`absolute inset-0 ${sizeClasses[size]} rounded-full border-2 border-transparent border-t-blue-200 animate-spin`}></div>
      </div>
      {text && (
        <span className="ml-2 text-gray-600 animate-pulse">{text}</span>
      )}
    </div>
  );
}

interface LoadingDotsProps {
  className?: string;
  text?: string;
}

export function LoadingDots({ className = '', text }: LoadingDotsProps) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      {text && <span className="mr-2 text-gray-600">{text}</span>}
      <div className="flex space-x-1">
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>
    </div>
  );
}

interface LoadingBarProps {
  progress?: number;
  className?: string;
  showPercentage?: boolean;
}

export function LoadingBar({ progress = 0, className = '', showPercentage = false }: LoadingBarProps) {
  return (
    <div className={`w-full ${className}`}>
      {showPercentage && (
        <div className="flex justify-between mb-2">
          <span className="text-sm text-gray-600">Loading</span>
          <span className="text-sm text-gray-600">{Math.round(progress)}%</span>
        </div>
      )}
      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-blue-500 to-teal-500 rounded-full transition-all duration-300 ease-out relative overflow-hidden"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer"></div>
        </div>
      </div>
    </div>
  );
}

interface PulseLoaderProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
}

export function PulseLoader({ className = '', size = 'md', color = 'bg-blue-500' }: PulseLoaderProps) {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-12 w-12',
    lg: 'h-16 w-16'
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className={`${sizeClasses[size]} ${color} rounded-full animate-pulse-glow`}></div>
    </div>
  );
}

interface FullPageLoaderProps {
  text?: string;
  subtext?: string;
}

export function FullPageLoader({ text = 'Đang tải...', subtext }: FullPageLoaderProps) {
  return (
    <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="text-center">
        <div className="relative mb-6">
          <div className="w-16 h-16 border-4 border-blue-200 rounded-full"></div>
          <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-t-blue-500 rounded-full animate-spin"></div>
          <div className="absolute inset-2 w-12 h-12 border-4 border-blue-100 rounded-full"></div>
          <div className="absolute inset-4 w-8 h-8 border-4 border-transparent border-t-blue-400 rounded-full animate-spin" style={{ animationDirection: 'reverse' }}></div>
        </div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{text}</h3>
        {subtext && <p className="text-gray-600">{subtext}</p>}
      </div>
    </div>
  );
}