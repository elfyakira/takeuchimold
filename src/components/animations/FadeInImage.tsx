'use client';

import { useInView } from './useInView';
import { useState } from 'react';
import Image, { ImageProps } from 'next/image';

interface FadeInImageProps extends Omit<ImageProps, 'onLoad'> {
  delay?: number;
  duration?: number;
  hoverScale?: number;
  containerClassName?: string;
  direction?: 'up' | 'left' | 'right';
}

function getTransform(direction: 'up' | 'left' | 'right', isVisible: boolean): string {
  if (isVisible) return 'translate(0, 0)';
  switch (direction) {
    case 'left':
      return 'translateX(-50px)';
    case 'right':
      return 'translateX(50px)';
    case 'up':
    default:
      return 'translateY(30px)';
  }
}

export default function FadeInImage({
  delay = 0,
  duration = 600,
  hoverScale = 1.05,
  containerClassName = '',
  className = '',
  direction = 'up',
  alt,
  ...props
}: FadeInImageProps) {
  const { ref, isVisible } = useInView<HTMLDivElement>();
  const [isLoaded, setIsLoaded] = useState(false);

  // delayが1未満の場合は秒単位と見なしてミリ秒に変換
  const delayMs = delay < 1 ? delay * 1000 : delay;


  const shouldAnimate = isVisible && isLoaded;

  return (
    <div
      ref={ref}
      className={`overflow-hidden ${containerClassName}`}
      style={{
        opacity: shouldAnimate ? 1 : 0,
        transform: getTransform(direction, shouldAnimate),
        transition: `opacity ${duration}ms ease-out ${delayMs}ms, transform ${duration}ms ease-out ${delayMs}ms`,
      }}
    >
      <Image
        {...props}
        alt={alt}
        className={`transition-transform duration-300 ease-out ${className}`}
        style={{
          ['--hover-scale' as string]: hoverScale,
        }}
        onLoad={() => setIsLoaded(true)}
      />
      <style jsx global>{`
        .overflow-hidden:hover img {
          transform: scale(var(--hover-scale, 1.05)) !important;
        }
      `}</style>
    </div>
  );
}
