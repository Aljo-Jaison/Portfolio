import React, { useEffect, useRef } from 'react';
import lottie from 'lottie-web';
import animationData from '../../assets/hero-illustration.json';

export default function ContextLottieIllustration() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const anim = lottie.loadAnimation({
      container: containerRef.current,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      animationData: animationData,
    });

    return () => {
      anim.destroy();
    };
  }, []);

  return (
    <div className="relative flex items-center justify-center">
      {/* 3 Radiating Doodle Sparks at top-right */}
      <div className="absolute -top-3 right-2 text-zinc-400 select-none z-10 pointer-events-none">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path d="M12 2v5" />
          <path d="M4.5 5l3.5 3.5" />
          <path d="M19.5 5l-3.5 3.5" />
        </svg>
      </div>

      <div 
        ref={containerRef} 
        className="w-36 h-36 sm:w-44 sm:h-44 mx-auto flex items-center justify-center select-none" 
      />
    </div>
  );
}
