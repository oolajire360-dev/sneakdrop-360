'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

export default function CTABanner() {
  const bannerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = bannerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={bannerRef}
      className="py-20 px-4 sm:px-6"
      style={{ opacity: 1, transform: 'translateY(0)', transition: 'opacity 0.8s ease, transform 0.8s ease' }}
    >
      <div className="max-w-7xl mx-auto">
        <div
          className="relative rounded-3xl overflow-hidden p-10 sm:p-16 lg:p-20 text-center"
          style={{
            background: 'linear-gradient(135deg, #FF3BFF 0%, #7B2FFF 40%, #00F5FF 100%)',
            backgroundSize: '200% 200%',
            animation: 'gradientShift 6s ease infinite',
          }}
        >
          {/* Noise texture overlay */}
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            }}
          />

          {/* Ghost background text */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
            aria-hidden="true"
          >
            <span
              className="font-display font-black italic whitespace-nowrap"
              style={{
                fontSize: 'clamp(6rem, 20vw, 18rem)',
                color: 'rgba(255,255,255,0.06)',
                lineHeight: 1,
              }}
            >
              DROP
            </span>
          </div>

          <div className="relative z-10 flex flex-col items-center gap-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 border border-white/30">
              <span className="w-2 h-2 rounded-full bg-white animate-neon-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white">
                New Drop Every Friday at 10AM
              </span>
            </div>

            <h2
              className="font-display font-black text-white leading-tight"
              style={{ fontSize: 'clamp(2.2rem, 6vw, 5rem)' }}
            >
              Don't Sleep on
              <br />
              This Week's Drop.
            </h2>

            <p className="text-white/80 text-lg max-w-lg leading-relaxed">
              Express checkout. 48-hour dispatch. Every pair authenticated. What are you waiting for?
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <Link
                href="/product-detail"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white text-[#0A0A0A] font-black text-sm uppercase tracking-widest hover:scale-105 transition-transform"
              >
                Shop the Drop
                <Icon name="ArrowRightIcon" size={16} />
              </Link>
              <Link
                href="/checkout"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full border-2 border-white/50 text-white font-bold text-sm uppercase tracking-widest hover:bg-white/10 transition-all"
              >
                Express Checkout
                <Icon name="BoltIcon" size={16} variant="solid" />
              </Link>
            </div>

            <div className="flex gap-8 pt-4">
              {[
                { icon: 'ShieldCheckIcon', label: '100% Authentic' },
                { icon: 'TruckIcon', label: 'Free Shipping $100+' },
                { icon: 'ArrowPathIcon', label: '30-Day Returns' },
              ].map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-white/70">
                  <Icon name={icon as 'ShieldCheckIcon'} size={14} />
                  <span className="text-[11px] font-bold uppercase tracking-wide">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}