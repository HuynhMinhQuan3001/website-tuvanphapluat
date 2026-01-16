import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
}

export function PageTransition({ children, className = '' }: PageTransitionProps) {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayChildren, setDisplayChildren] = useState(children);
  const location = useLocation();

  useEffect(() => {
    setIsTransitioning(true);
    
    const timer = setTimeout(() => {
      setDisplayChildren(children);
      setIsTransitioning(false);
    }, 150);

    return () => clearTimeout(timer);
  }, [location.pathname, children]);

  const transitionClasses = isTransitioning
    ? 'opacity-0 transform translate-y-4'
    : 'opacity-100 transform translate-y-0';

  return (
    <div
      className={`transition-all duration-300 ease-out ${transitionClasses} ${className}`}
    >
      {displayChildren}
    </div>
  );
}

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'none';
  className?: string;
}

export function FadeIn({ 
  children, 
  delay = 0, 
  duration = 600,
  direction = 'up',
  className = '' 
}: FadeInProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  const getTransformClasses = () => {
    if (!isVisible) {
      switch (direction) {
        case 'up':
          return 'translate-y-8 opacity-0';
        case 'down':
          return '-translate-y-8 opacity-0';
        case 'left':
          return 'translate-x-8 opacity-0';
        case 'right':
          return '-translate-x-8 opacity-0';
        case 'scale':
          return 'scale-95 opacity-0';
        case 'none':
          return 'opacity-0';
        default:
          return 'translate-y-8 opacity-0';
      }
    }
    return 'translate-y-0 opacity-100';
  };

  return (
    <div
      className={`transition-all ease-out ${className}`}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transform: isVisible ? 'none' : undefined
      }}
    >
      <div className={getTransformClasses()}>
        {children}
      </div>
    </div>
  );
}

interface StaggeredFadeInProps {
  children: React.ReactNode[];
  staggerDelay?: number;
  initialDelay?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'none';
  className?: string;
  childClassName?: string;
}

export function StaggeredFadeIn({ 
  children, 
  staggerDelay = 100,
  initialDelay = 0,
  duration = 600,
  direction = 'up',
  className = '',
  childClassName = ''
}: StaggeredFadeInProps) {
  return (
    <div className={className}>
      {React.Children.map(children, (child, index) => (
        <FadeIn
          key={index}
          delay={initialDelay + (index * staggerDelay)}
          duration={duration}
          direction={direction}
          className={childClassName}
        >
          {child}
        </FadeIn>
      ))}
    </div>
  );
}

interface SlideInProps {
  children: React.ReactNode;
  direction: 'left' | 'right' | 'up' | 'down';
  distance?: number;
  duration?: number;
  delay?: number;
  className?: string;
}

export function SlideIn({ 
  children, 
  direction,
  distance = 50,
  duration = 500,
  delay = 0,
  className = ''
}: SlideInProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  const getTransform = () => {
    if (isVisible) return 'translate(0, 0)';
    
    switch (direction) {
      case 'left':
        return `translate(-${distance}px, 0)`;
      case 'right':
        return `translate(${distance}px, 0)`;
      case 'up':
        return `translate(0, -${distance}px)`;
      case 'down':
        return `translate(0, ${distance}px)`;
      default:
        return 'translate(0, 0)';
    }
  };

  return (
    <div
      className={`transition-transform ease-out ${className}`}
      style={{
        transform: getTransform(),
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`
      }}
    >
      {children}
    </div>
  );
}

interface ScaleInProps {
  children: React.ReactNode;
  initialScale?: number;
  duration?: number;
  delay?: number;
  className?: string;
}

export function ScaleIn({ 
  children, 
  initialScale = 0.8,
  duration = 400,
  delay = 0,
  className = ''
}: ScaleInProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transition-transform ease-out ${className}`}
      style={{
        transform: isVisible ? 'scale(1)' : `scale(${initialScale})`,
        opacity: isVisible ? 1 : 0,
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`
      }}
    >
      {children}
    </div>
  );
}

interface AnimatedListProps {
  children: React.ReactNode[];
  className?: string;
  itemClassName?: string;
  staggerDelay?: number;
  animation?: 'fadeIn' | 'slideIn' | 'scaleIn';
  direction?: 'up' | 'down' | 'left' | 'right';
}

export function AnimatedList({ 
  children, 
  className = '',
  itemClassName = '',
  staggerDelay = 100,
  animation = 'fadeIn',
  direction = 'up'
}: AnimatedListProps) {
  const getAnimationComponent = (child: React.ReactNode, index: number) => {
    const delay = index * staggerDelay;
    
    switch (animation) {
      case 'slideIn':
        return (
          <SlideIn key={index} direction={direction} delay={delay} className={itemClassName}>
            {child}
          </SlideIn>
        );
      case 'scaleIn':
        return (
          <ScaleIn key={index} delay={delay} className={itemClassName}>
            {child}
          </ScaleIn>
        );
      case 'fadeIn':
      default:
        return (
          <FadeIn key={index} delay={delay} direction={direction} className={itemClassName}>
            {child}
          </FadeIn>
        );
    }
  };

  return (
    <div className={className}>
      {React.Children.map(children, (child, index) => 
        getAnimationComponent(child, index)
      )}
    </div>
  );
}

// Custom hook for page transition animations
export function usePageTransition() {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionClass, setTransitionClass] = useState('');

  const startTransition = (className = 'page-transition-exit') => {
    setIsTransitioning(true);
    setTransitionClass(className);
  };

  const endTransition = (className = 'page-transition-enter') => {
    setTransitionClass(className);
    
    setTimeout(() => {
      setIsTransitioning(false);
      setTransitionClass('');
    }, 50);
  };

  return {
    isTransitioning,
    transitionClass,
    startTransition,
    endTransition
  };
}