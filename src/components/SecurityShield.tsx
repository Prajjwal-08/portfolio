'use client';

import { useEffect, useState } from 'react';
import { Lock, Mail, ExternalLink, X } from 'lucide-react';

export default function SecurityShield() {
  const [isDevToolsOpen, setIsDevToolsOpen] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // 1. Disable Right Click Context Menu (Desktop)
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      return false;
    };

    // 2. Block Inspect, DevTools & View-Source Keyboard Shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      // F12 key
      if (e.key === 'F12' || e.keyCode === 123) {
        e.preventDefault();
        return false;
      }

      // Ctrl + Shift + I / Cmd + Option + I (Inspect Element)
      // Ctrl + Shift + J / Cmd + Option + J (DevTools Console)
      // Ctrl + Shift + C / Cmd + Option + C (Inspect Node)
      if (
        (e.ctrlKey || e.metaKey) &&
        e.shiftKey &&
        ['I', 'i', 'J', 'j', 'C', 'c'].includes(e.key)
      ) {
        e.preventDefault();
        return false;
      }

      // Ctrl + U / Cmd + Option + U (View Page Source)
      if ((e.ctrlKey || e.metaKey) && (e.key === 'u' || e.key === 'U')) {
        e.preventDefault();
        return false;
      }

      // Ctrl + S / Cmd + S (Save Page)
      if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        return false;
      }
    };

    // 3. DevTools Open Detection - STRICTLY FOR DESKTOP ONLY
    // Mobile browsers expand/collapse their URL bar dynamically, which causes false positives
    const checkDevTools = () => {
      if (typeof window === 'undefined') return;

      // Completely bypass mobile / touch devices
      const isMobileOrTouch =
        window.matchMedia('(pointer: coarse)').matches ||
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        window.innerWidth < 1024;

      if (isMobileOrTouch) {
        setIsDevToolsOpen(false);
        return;
      }

      // On desktop, docked devtools takes at least 220px+ width or height
      const threshold = 220;
      const widthDiff = window.outerWidth - window.innerWidth > threshold;
      const heightDiff = window.outerHeight - window.innerHeight > threshold;

      if (widthDiff || heightDiff) {
        setIsDevToolsOpen(true);
      } else {
        setIsDevToolsOpen(false);
        setIsDismissed(false);
      }
    };

    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', checkDevTools);
    const intervalId = setInterval(checkDevTools, 1000);

    return () => {
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', checkDevTools);
      clearInterval(intervalId);
    };
  }, []);

  if (!isDevToolsOpen || isDismissed) return null;

  return (
    <div className="fixed inset-0 z-[100000] bg-[#0c0d14]/95 backdrop-blur-2xl flex items-center justify-center p-6 text-center animate-in fade-in duration-200">
      <div className="relative max-w-md w-full p-8 rounded-2xl bg-[#161826] border border-[#1cdce8]/30 shadow-[0_0_50px_rgba(28,220,232,0.2)] space-y-5">
        {/* Dismiss Button */}
        <button
          onClick={() => setIsDismissed(true)}
          className="absolute top-4 right-4 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
          title="Dismiss"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#1cdce8]/10 border border-[#1cdce8]/30 flex items-center justify-center text-[#1cdce8]">
          <Lock className="w-8 h-8" />
        </div>

        <h2 className="text-2xl font-bold text-white tracking-tight">
          Inspection <span className="text-[#1cdce8]">Protected</span>
        </h2>

        <p className="text-sm text-gray-300 leading-relaxed">
          Source code inspection and developer tools are restricted on this portfolio.
          Looking to review my code, hire me, or collaborate?
        </p>

        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <a
            href="#contact"
            onClick={() => setIsDismissed(true)}
            className="flex-1 btn-neon text-sm justify-center py-2.5"
          >
            <Mail className="w-4 h-4" />
            <span>Contact Me</span>
          </a>

          <a
            href="https://github.com/Prajjwal-08"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-sm transition-all flex items-center justify-center gap-2"
          >
            <ExternalLink className="w-4 h-4" />
            <span>GitHub Repos</span>
          </a>
        </div>

        <p className="text-[11px] text-gray-500 pt-2">
          Close developer tools window to restore page view.
        </p>
      </div>
    </div>
  );
}
