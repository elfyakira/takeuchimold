'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * 要素が画面内に入ったら true を返す（1回のみ）。
 * スクロール位置に関係なくすぐ監視を開始し、既に画面より上に通過した要素も表示扱いにする。
 * （以前はスクロール位置が0になるまで監視を開始しなかったため、
 *   ヒーローのアニメーション中にスクロールすると下のセクションが表示されなかった）
 */
export function useInView<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        // 画面内に入った、または既に画面より上にある（スクロールで通過済み）
        if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}
