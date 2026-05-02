'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

export default function HeroSection() {
  const imgRevealRef = useRef<HTMLDivElement>(null);
  const secondaryImgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (imgRevealRef?.current) {
        imgRevealRef?.current?.classList?.add('active');
      }
    }, 400);
    const timer2 = setTimeout(() => {
      if (secondaryImgRef?.current) {
        secondaryImgRef?.current?.classList?.add('active');
      }
    }, 700);
    return () => {
      clearTimeout(timer);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Atmospheric depth layers */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] neon-glow-blob-pink rounded-full blur-[120px] animate-float" />
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] neon-glow-blob-cyan rounded-full blur-[100px] animate-float"
          style={{ animationDelay: '2.5s' }} />

      </div>
      {/* Ghost background text */}
      <div
        className="absolute top-1/2 left-0 -translate-y-1/2 font-display font-black italic pointer-events-none select-none -z-0 whitespace-nowrap"
        style={{
          fontSize: 'clamp(6rem, 25vw, 22rem)',
          color: 'rgba(255, 59, 255, 0.03)',
          lineHeight: 1
        }}>

        SNEAK
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
        {/* Left: Typography */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 w-fit">
            <span className="w-2 h-2 rounded-full bg-primary animate-neon-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
              New Drops Every Friday
            </span>
          </div>

          <h1
            className="font-display font-black leading-[0.88] tracking-tight"
            style={{ fontSize: 'clamp(3.2rem, 10vw, 9rem)' }}>

            Drop
            <br />
            <span className="italic text-gradient-neon">Culture,</span>
            <br />
            Daily.
          </h1>

          <p className="text-base sm:text-lg text-foreground/50 max-w-md leading-relaxed font-medium">
            Every sneaker style on the planet — from OG classics to this week's hottest releases. Find your pair before they're gone.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/product-detail"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold text-sm uppercase tracking-widest hover:opacity-90 transition-all animate-neon-pulse">

              Shop the Drop
              <Icon name="ArrowRightIcon" size={16} />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full border border-border text-foreground/70 font-bold text-sm uppercase tracking-widest hover:border-accent hover:text-accent transition-all">

              View All Brands
            </Link>
          </div>

          {/* Stats row */}
          <div className="flex gap-8 pt-4 border-t border-border">
            {[
            { value: '12K+', label: 'Styles In Stock' },
            { value: '48h', label: 'Avg Dispatch' },
            { value: '4.9★', label: 'Customer Rating' }]?.
            map((stat) =>
            <div key={stat?.label}>
                <p className="text-xl font-display font-black text-foreground">{stat?.value}</p>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mt-0.5">
                  {stat?.label}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right: Images */}
        <div className="lg:col-span-5 relative h-[500px] sm:h-[580px]">
          {/* Main image */}
          <div
            ref={imgRevealRef}
            className="img-reveal absolute top-0 right-0 w-[72%] aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl"
            style={{ boxShadow: '0 30px 80px rgba(255, 59, 255, 0.2)' }}>

            <AppImage
              src="https://img.rocket.new/generatedImages/rocket_gen_img_1464cb61e-1772655886457.png"
              alt="Bright red Nike Air Max sneaker on clean white background, product photography"
              fill
              className="object-cover"
              priority />

          </div>

          {/* Secondary image */}
          <div
            ref={secondaryImgRef}
            className="img-reveal absolute bottom-0 left-0 w-[52%] aspect-square rounded-3xl overflow-hidden shadow-xl"
            style={{ boxShadow: '0 20px 60px rgba(0, 245, 255, 0.15)' }}>

            <AppImage
              src="https://images.unsplash.com/photo-1621315271772-28b1f3a5df87"
              alt="White and grey New Balance 550 sneaker on dark background with neon lighting"
              fill
              className="object-cover" />

          </div>

          {/* Floating badge */}
          <div
            className="absolute top-4 left-0 glass-dark rounded-2xl px-4 py-3 z-20 animate-float"
            style={{ animationDelay: '1s' }}>

            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Just Dropped</p>
            <p className="text-sm font-display font-bold text-foreground mt-0.5">Air Max 2025</p>
            <p className="text-primary font-black text-base mt-0.5">$185</p>
          </div>

          {/* Neon accent dot */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-accent z-20 animate-neon-pulse" />
        </div>
      </div>
    </section>);

}