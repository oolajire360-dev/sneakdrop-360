'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const features = [
{
  icon: 'BoltIcon',
  title: 'Express 48h Dispatch',
  desc: 'Order before 2pm — ships the same day. Most customers get their kicks within 48 hours.'
},
{
  icon: 'ShieldCheckIcon',
  title: '100% Authenticity Guarantee',
  desc: 'Every pair is verified by our in-house authentication team. Fake? Full refund, no questions.'
},
{
  icon: 'ArrowPathIcon',
  title: '30-Day Free Returns',
  desc: 'Wrong size? Changed your mind? Returns are free, easy, and processed within 3 business days.'
},
{
  icon: 'StarIcon',
  title: 'Drop Alerts',
  desc: 'Get notified the moment a new colorway drops. Never miss a limited release again.'
}];


const stats = [
{ value: '12K+', label: 'Sneaker Styles', color: '#FF3BFF' },
{ value: '98%', label: 'Auth Rate', color: '#00F5FF' },
{ value: '4.9', label: 'Avg Rating', color: '#FFEA00' }];


export default function WhySneakDrop() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.why-reveal');
    if (!els) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = el.dataset.delay || '0';
            setTimeout(() => {
              el.style.opacity = '1';
              el.style.transform = 'translateY(0)';
            }, parseInt(delay));
          }
        });
      },
      { threshold: 0.1 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        {/* Left: Image + Stats */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div
            className="why-reveal relative rounded-3xl overflow-hidden"
            style={{ opacity: 1, transform: 'translateY(0)' }}
            data-delay="0">

            <div className="relative w-full aspect-[4/5]">
              <AppImage
                src="https://images.unsplash.com/photo-1631643089497-708fe24a17b5"
                alt="Person holding bright yellow Nike sneaker against dark background, neon-lit studio"
                fill
                className="object-cover rounded-3xl"
                sizes="(max-width: 1024px) 100vw, 40vw" />

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-3xl" />
            </div>

            {/* Floating stats overlay */}
            <div className="absolute bottom-5 left-5 right-5 glass-dark rounded-2xl p-4">
              <div className="flex justify-between items-center">
                {stats.map((stat) =>
                <div key={stat.label} className="text-center">
                    <p
                    className="font-display font-black text-2xl"
                    style={{ color: stat.color, textShadow: `0 0 12px ${stat.color}80` }}>

                      {stat.value}
                    </p>
                    <p className="text-[9px] uppercase tracking-widest text-muted-foreground font-bold mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Features */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <div
            className="why-reveal"
            style={{ opacity: 1, transform: 'translateY(0)' }}
            data-delay="100">

            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary mb-3">
              Why SneakDrop
            </p>
            <h2
              className="font-display font-black leading-tight"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)' }}>

              Built for Sneaker
              <br />
              <span className="italic text-gradient-neon">Obsessives.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((feature, i) =>
            <div
              key={feature.title}
              className="why-reveal bg-card border border-border rounded-2xl p-5 bg-card-hover"
              style={{ opacity: 1, transform: 'translateY(0)' }}
              data-delay={`${200 + i * 80}`}>

                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                  <Icon name={feature.icon as 'BoltIcon'} size={18} className="text-primary" />
                </div>
                <h4 className="font-bold text-foreground text-base mb-2">{feature.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            )}
          </div>

          <div
            className="why-reveal"
            style={{ opacity: 1, transform: 'translateY(0)' }}
            data-delay="500">

            <Link
              href="/product-detail"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-bold text-sm uppercase tracking-widest hover:opacity-90 transition-all animate-neon-pulse">

              Shop All Sneakers
              <Icon name="ArrowRightIcon" size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>);

}