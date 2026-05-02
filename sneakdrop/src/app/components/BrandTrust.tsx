'use client';

import React, { useEffect, useRef } from 'react';

const brands = [
  { name: 'Nike', color: '#FF3BFF' },
  { name: 'Adidas', color: '#00F5FF' },
  { name: 'Jordan', color: '#FFEA00' },
  { name: 'New Balance', color: '#FF3BFF' },
  { name: 'Puma', color: '#00F5FF' },
  { name: 'Reebok', color: '#FFEA00' },
  { name: 'Converse', color: '#FF3BFF' },
  { name: 'Vans', color: '#00F5FF' },
];

export default function BrandTrust() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll('.brand-item');
    if (!items) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          items.forEach((item, i) => {
            setTimeout(() => {
              (item as HTMLElement).style.opacity = '1';
              (item as HTMLElement).style.transform = 'translateY(0)';
            }, i * 60);
          });
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="py-12 border-y border-border px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <p className="text-center text-[10px] font-bold uppercase tracking-[0.5em] text-muted-foreground mb-8">
          Official Retailer For
        </p>
        <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6">
          {brands.map((brand, i) => (
            <div
              key={brand.name}
              className="brand-item px-5 py-2.5 rounded-full border border-border glass-dark cursor-pointer transition-all duration-300 hover:scale-105"
              style={{
                opacity: 1,
                transform: 'translateY(0)',
                transitionDelay: `${i * 60}ms`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = brand.color;
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 16px ${brand.color}40`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = '';
                (e.currentTarget as HTMLDivElement).style.boxShadow = '';
              }}
            >
              <span className="text-sm font-bold text-foreground/60 whitespace-nowrap">{brand.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}