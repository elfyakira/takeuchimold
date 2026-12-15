'use client';

import { useInView } from './useInView';
import { ReactNode, ElementType } from 'react';

interface FadeInUpProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  distance?: number;
  className?: string;
  style?: React.CSSProperties;
  as?: ElementType;
}

export default function FadeInUp({
  children,
  delay = 0,
  duration = 600,
  distance = 30,
  className = '',
  style: externalStyle,
  as: Component = 'div',
}: FadeInUpProps) {
  const { ref, isVisible } = useInView<HTMLElement>();


  // delayが1未満の場合は秒単位と見なしてミリ秒に変換
  const delayMs = delay < 1 ? delay * 1000 : delay;

  const animationStyle: React.CSSProperties = {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0)' : `translateY(${distance}px)`,
    transition: `opacity ${duration}ms ease-out ${delayMs}ms, transform ${duration}ms ease-out ${delayMs}ms`,
    willChange: 'opacity, transform',
  };

  const mergedStyle = externalStyle ? { ...externalStyle, ...animationStyle } : animationStyle;

  return (
    <Component
      ref={ref as React.RefObject<HTMLDivElement>}
      className={className}
      style={mergedStyle}
    >
      {children}
    </Component>
  );
}
