import React from 'react';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular' | 'rounded';
  width?: string | number;
  height?: string | number;
  animation?: 'pulse' | 'wave' | 'none';
}

export function Skeleton({ 
  className = '', 
  variant = 'text', 
  width, 
  height, 
  animation = 'pulse' 
}: SkeletonProps) {
  const variantClasses = {
    text: 'rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-none',
    rounded: 'rounded-lg'
  };

  const animationClasses = {
    pulse: 'animate-pulse',
    wave: 'animate-wave',
    none: ''
  };

  const style = {
    width: width || (variant === 'text' ? '100%' : undefined),
    height: height || (variant === 'text' ? '1rem' : undefined)
  };

  return (
    <div 
      className={`bg-gray-200 ${variantClasses[variant]} ${animationClasses[animation]} ${className}`}
      style={style}
    />
  );
}

interface CardSkeletonProps {
  showAvatar?: boolean;
  lines?: number;
  className?: string;
}

export function CardSkeleton({ showAvatar = false, lines = 3, className = '' }: CardSkeletonProps) {
  return (
    <div className={`bg-white rounded-lg shadow-md p-4 ${className}`}>
      {showAvatar && (
        <div className="flex items-center space-x-4 mb-4">
          <Skeleton variant="circular" width={40} height={40} />
          <div className="flex-1">
            <Skeleton width="60%" height={16} className="mb-2" />
            <Skeleton width="40%" height={12} />
          </div>
        </div>
      )}
      
      <div className="space-y-2">
        <Skeleton width="80%" height={20} className="mb-3" />
        {Array.from({ length: lines }).map((_, index) => (
          <Skeleton key={index} width="100%" height={16} />
        ))}
      </div>
    </div>
  );
}

interface ListSkeletonProps {
  items?: number;
  showAvatar?: boolean;
  className?: string;
}

export function ListSkeleton({ items = 3, showAvatar = false, className = '' }: ListSkeletonProps) {
  return (
    <div className={`space-y-4 ${className}`}>
      {Array.from({ length: items }).map((_, index) => (
        <div key={index} className="flex items-center space-x-3">
          {showAvatar && <Skeleton variant="circular" width={32} height={32} />}
          <div className="flex-1 space-y-2">
            <Skeleton width="60%" height={16} />
            <Skeleton width="40%" height={12} />
          </div>
        </div>
      ))}
    </div>
  );
}

interface TableSkeletonProps {
  rows?: number;
  columns?: number;
  className?: string;
}

export function TableSkeleton({ rows = 5, columns = 4, className = '' }: TableSkeletonProps) {
  return (
    <div className={`w-full ${className}`}>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gray-50 p-4 border-b border-gray-200">
          <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
            {Array.from({ length: columns }).map((_, index) => (
              <Skeleton key={`header-${index}`} height={20} />
            ))}
          </div>
        </div>
        
        {/* Rows */}
        <div className="divide-y divide-gray-200">
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <div key={`row-${rowIndex}`} className="p-4">
              <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
                {Array.from({ length: columns }).map((_, colIndex) => (
                  <Skeleton key={`cell-${rowIndex}-${colIndex}`} height={16} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface ProfileSkeletonProps {
  className?: string;
}

export function ProfileSkeleton({ className = '' }: ProfileSkeletonProps) {
  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
      <div className="flex flex-col items-center">
        <Skeleton variant="circular" width={80} height={80} className="mb-4" />
        <Skeleton width="60%" height={24} className="mb-2" />
        <Skeleton width="40%" height={16} className="mb-6" />
        
        <div className="w-full space-y-3">
          <Skeleton width="100%" height={16} />
          <Skeleton width="100%" height={16} />
          <Skeleton width="80%" height={16} />
        </div>
      </div>
    </div>
  );
}

interface FormSkeletonProps {
  fields?: number;
  className?: string;
}

export function FormSkeleton({ fields = 4, className = '' }: FormSkeletonProps) {
  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
      <div className="space-y-6">
        {Array.from({ length: fields }).map((_, index) => (
          <div key={index} className="space-y-2">
            <Skeleton width="30%" height={16} />
            <Skeleton height={40} />
          </div>
        ))}
        
        <div className="flex space-x-4 pt-4">
          <Skeleton width={120} height={40} />
          <Skeleton width={80} height={40} />
        </div>
      </div>
    </div>
  );
}

interface ArticleSkeletonProps {
  className?: string;
}

export function ArticleSkeleton({ className = '' }: ArticleSkeletonProps) {
  return (
    <div className={`bg-white rounded-lg shadow-md overflow-hidden ${className}`}>
      <Skeleton height={200} className="w-full" />
      <div className="p-6">
        <Skeleton width="80%" height={24} className="mb-3" />
        <Skeleton width="60%" height={16} className="mb-4" />
        
        <div className="space-y-2 mb-6">
          <Skeleton height={16} />
          <Skeleton height={16} />
          <Skeleton height={16} />
          <Skeleton width="70%" height={16} />
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Skeleton variant="circular" width={24} height={24} />
            <Skeleton width={100} height={14} />
          </div>
          <Skeleton width={80} height={14} />
        </div>
      </div>
    </div>
  );
}

// Loading state component that combines multiple skeletons
interface PageSkeletonProps {
  variant?: 'dashboard' | 'list' | 'detail' | 'profile';
  className?: string;
}

export function PageSkeleton({ variant = 'list', className = '' }: PageSkeletonProps) {
  switch (variant) {
    case 'dashboard':
      return (
        <div className={`space-y-6 ${className}`}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <CardSkeleton key={index} />
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <TableSkeleton rows={3} columns={3} />
            <CardSkeleton lines={5} />
          </div>
        </div>
      );
      
    case 'list':
      return (
        <div className={`space-y-4 ${className}`}>
          {Array.from({ length: 5 }).map((_, index) => (
            <CardSkeleton key={index} showAvatar lines={2} />
          ))}
        </div>
      );
      
    case 'detail':
      return (
        <div className={`space-y-6 ${className}`}>
          <ArticleSkeleton />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <CardSkeleton key={index} lines={3} />
            ))}
          </div>
        </div>
      );
      
    case 'profile':
      return (
        <div className={`space-y-6 ${className}`}>
          <ProfileSkeleton />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormSkeleton fields={4} />
            <CardSkeleton lines={6} />
          </div>
        </div>
      );
      
    default:
      return <div className={`space-y-4 ${className}`}>
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} height={60} />
        ))}
      </div>;
  }
}