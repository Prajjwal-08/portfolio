'use client';

import { useEffect, useRef } from 'react';

export default function InteractiveBackground() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const handleMouseMove = (e: MouseEvent) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (glowRef.current) {
            // Keep glow centered at cursor (380px / 2 = 190px offset)
            glowRef.current.style.transform = `translate3d(${e.clientX - 190}px, ${e.clientY - 190}px, 0)`;
            glowRef.current.style.opacity = '1';
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    const handleMouseLeave = () => {
      if (glowRef.current) {
        glowRef.current.style.opacity = '0';
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Pre-calculated floating cyber particles (CSS GPU accelerated - 0% CPU)
  const sparkles = [
    { left: '8%', top: '18%', size: 3, delay: '0s', duration: '6.5s', color: '#1cdce8' },
    { left: '22%', top: '42%', size: 2, delay: '1.2s', duration: '8s', color: '#bb77ed' },
    { left: '38%', top: '12%', size: 3, delay: '2.5s', duration: '7.5s', color: '#00D763' },
    { left: '52%', top: '68%', size: 2, delay: '0.6s', duration: '9s', color: '#1cdce8' },
    { left: '68%', top: '28%', size: 3, delay: '1.8s', duration: '6s', color: '#ffffff' },
    { left: '82%', top: '58%', size: 2, delay: '3.2s', duration: '8.5s', color: '#bb77ed' },
    { left: '12%', top: '78%', size: 3, delay: '2.1s', duration: '7s', color: '#1cdce8' },
    { left: '28%', top: '88%', size: 2, delay: '0.9s', duration: '8s', color: '#ffffff' },
    { left: '62%', top: '82%', size: 3, delay: '3s', duration: '6.5s', color: '#00D763' },
    { left: '78%', top: '8%', size: 3, delay: '0.4s', duration: '7.5s', color: '#1cdce8' },
    { left: '90%', top: '32%', size: 2, delay: '2s', duration: '9s', color: '#bb77ed' },
    { left: '4%', top: '48%', size: 2, delay: '1.5s', duration: '8.5s', color: '#1cdce8' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* 1. Original Portfolio Theme Base */}
      <div className="absolute inset-0 bg-[#131420]" />

      {/* 2. Cyber Matrix Grid with smooth radial vignette */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_75%_55%_at_50%_40%,#000_60%,transparent_100%)] opacity-45" />

      {/* 3. Original Atmospheric Ambient Glows */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-[#1cdce8]/12 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[30rem] h-[30rem] bg-[#bb77ed]/12 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-[#00D763]/8 rounded-full blur-[110px] pointer-events-none" />

      {/* 4. Interactive Cursor Glow (Clearly visible, focused neon halo) */}
      <div
        ref={glowRef}
        className="absolute top-0 left-0 w-[380px] h-[380px] rounded-full pointer-events-none will-change-transform opacity-0 transition-opacity duration-200"
        style={{
          background:
            'radial-gradient(circle, rgba(28, 220, 232, 0.32) 0%, rgba(187, 119, 237, 0.18) 40%, transparent 70%)',
        }}
      />

      {/* 5. Floating Glowing Cyber Sparks (100% GPU compositor thread) */}
      {sparkles.map((s, idx) => (
        <span
          key={idx}
          className="absolute rounded-full pointer-events-none animate-float-sparkle"
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            backgroundColor: s.color,
            boxShadow: `0 0 10px ${s.color}`,
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
        />
      ))}
    </div>
  );
}
