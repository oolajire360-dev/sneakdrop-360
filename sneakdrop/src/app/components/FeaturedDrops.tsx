'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const products = [
{
  id: 1,
  name: 'Air Max Pulse',
  brand: 'Nike',
  price: 185,
  originalPrice: 220,
  tag: 'NEW DROP',
  tagColor: '#FF3BFF',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1464cb61e-1772655886457.png",
  alt: 'Bright red Nike Air Max sneaker isolated on white, clean product shot',
  colSpan: 'lg:col-span-1',
  rowSpan: 'lg:row-span-2',
  aspectClass: 'aspect-[3/5]'
},
{
  id: 2,
  name: 'Jordan 1 Retro High',
  brand: 'Jordan',
  price: 220,
  originalPrice: null,
  tag: 'LIMITED',
  tagColor: '#00F5FF',
  image: "https://images.unsplash.com/photo-1644549559114-02add43aebec",
  alt: 'Classic red and black Air Jordan 1 sneaker on dark moody background',
  colSpan: 'lg:col-span-1',
  rowSpan: '',
  aspectClass: 'aspect-[4/3]'
},
{
  id: 3,
  name: 'Ultraboost 23',
  brand: 'Adidas',
  price: 160,
  originalPrice: 190,
  tag: 'SALE',
  tagColor: '#FFEA00',
  image: "https://images.unsplash.com/photo-1642957971697-a810fe3ea8f2",
  alt: 'White Adidas Ultraboost running shoe on light grey background, side profile',
  colSpan: 'lg:col-span-1',
  rowSpan: '',
  aspectClass: 'aspect-[4/3]'
},
{
  id: 4,
  name: 'NB 550 Heritage',
  brand: 'New Balance',
  price: 130,
  originalPrice: null,
  tag: 'TRENDING',
  tagColor: '#FF3BFF',
  image: "https://images.unsplash.com/photo-1711319587476-7c10d9852141",
  alt: 'White and cream New Balance 550 retro sneaker on dark background',
  colSpan: 'lg:col-span-2',
  rowSpan: '',
  aspectClass: 'aspect-[16/7]'
},
{
  id: 5,
  name: 'SB Dunk Low Pro',
  brand: 'Nike',
  price: 145,
  originalPrice: null,
  tag: 'HOT',
  tagColor: '#FF3BFF',
  image: "https://images.unsplash.com/photo-1617813254062-6228c8c16a88",
  alt: 'Nike SB Dunk Low skateboarding shoe in green and white colorway on black background',
  colSpan: 'lg:col-span-2',
  rowSpan: '',
  aspectClass: 'aspect-[16/7]'
},
{
  id: 6,
  name: 'Yeezy Slide',
  brand: 'Adidas Yeezy',
  price: 90,
  originalPrice: 120,
  tag: 'RESTOCK',
  tagColor: '#00F5FF',
  image: "https://images.unsplash.com/photo-1655792596309-19a7a67493a7",
  alt: 'Adidas Yeezy slide sandal in bone white colorway on minimal background',
  colSpan: 'lg:col-span-1',
  rowSpan: '',
  aspectClass: 'aspect-square'
}];


export default function FeaturedDrops() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.product-reveal-card');
    if (!cards) return;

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

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary mb-2">
              This Week's Releases
            </p>
            <h2 className="font-display font-black leading-none" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>
              Featured <span className="italic text-gradient-neon">Drops.</span>
            </h2>
          </div>
          <Link
            href="/product-detail"
            className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-foreground/50 hover:text-foreground transition-colors group">

            All Sneakers
            <Icon name="ArrowRightIcon" size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* BENTO GRID — 3 columns
           Row 1: [col-1: AirMax rs-2] [col-2: Jordan1] [col-3: Ultraboost]
           Row 2: [col-1: (AirMax overflow)] [col-2–3: NB550 cs-2]
           Row 3: [col-1–2: DunkLow cs-2] [col-3: Yeezy]
           Placed 6/6 ✓
          */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {/* Card 1: Air Max — row-span-2 */}
          {/* BENTO: col-1, row-span-2 */}
          <div
            className="product-reveal-card lg:row-span-2 rounded-3xl overflow-hidden border border-border bg-card relative group product-card-hover cursor-pointer"
            style={{ opacity: 1, transform: 'translateY(0)' }}
            data-delay="0">

            <Link href="/product-detail" className="block h-full">
              <div className="relative w-full h-full min-h-[320px] lg:min-h-full">
                <AppImage
                  src={products[0].image}
                  alt={products[0].alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span
                    className="px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest"
                    style={{ backgroundColor: products[0].tagColor, color: '#0A0A0A' }}>

                    {products[0].tag}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-foreground/50 mb-1">
                    {products[0].brand}
                  </p>
                  <h3 className="font-display font-bold text-xl text-foreground mb-2">{products[0].name}</h3>
                  <div className="flex items-center justify-between">
                    <p className="font-black text-lg text-primary">${products[0].price}</p>
                    <button className="w-8 h-8 rounded-full bg-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                      <Icon name="PlusIcon" size={14} variant="solid" className="text-primary-foreground" />
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Card 2: Jordan 1 */}
          {/* BENTO: col-2, row-1 */}
          <div
            className="product-reveal-card rounded-3xl overflow-hidden border border-border bg-card relative group product-card-hover cursor-pointer"
            style={{ opacity: 1, transform: 'translateY(0)' }}
            data-delay="100">

            <Link href="/product-detail" className="block">
              <div className="relative w-full aspect-[4/3]">
                <AppImage
                  src={products[1].image}
                  alt={products[1].alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span
                    className="px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest"
                    style={{ backgroundColor: products[1].tagColor, color: '#0A0A0A' }}>

                    {products[1].tag}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-foreground/50 mb-0.5">{products[1].brand}</p>
                  <div className="flex items-end justify-between">
                    <h3 className="font-display font-bold text-base text-foreground">{products[1].name}</h3>
                    <p className="font-black text-primary">${products[1].price}</p>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Card 3: Ultraboost */}
          {/* BENTO: col-3, row-1 */}
          <div
            className="product-reveal-card rounded-3xl overflow-hidden border border-border bg-card relative group product-card-hover cursor-pointer"
            style={{ opacity: 1, transform: 'translateY(0)' }}
            data-delay="200">

            <Link href="/product-detail" className="block">
              <div className="relative w-full aspect-[4/3]">
                <AppImage
                  src={products[2].image}
                  alt={products[2].alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span
                    className="px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest"
                    style={{ backgroundColor: products[2].tagColor, color: '#0A0A0A' }}>

                    {products[2].tag}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-foreground/50 mb-0.5">{products[2].brand}</p>
                  <div className="flex items-end justify-between">
                    <h3 className="font-display font-bold text-base text-foreground">{products[2].name}</h3>
                    <div className="flex items-center gap-2">
                      <p className="text-muted-foreground line-through text-sm">${products[2].originalPrice}</p>
                      <p className="font-black text-neon-yellow">${products[2].price}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Card 4: NB 550 — col-span-2 */}
          {/* BENTO: col-2–3, row-2 */}
          <div
            className="product-reveal-card sm:col-span-1 lg:col-span-2 rounded-3xl overflow-hidden border border-border bg-card relative group product-card-hover cursor-pointer"
            style={{ opacity: 1, transform: 'translateY(0)' }}
            data-delay="150">

            <Link href="/product-detail" className="block">
              <div className="relative w-full aspect-[16/7]">
                <AppImage
                  src={products[3].image}
                  alt={products[3].alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 66vw" />

                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span
                    className="px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest"
                    style={{ backgroundColor: products[3].tagColor, color: '#0A0A0A' }}>

                    {products[3].tag}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 p-5">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-foreground/50 mb-0.5">{products[3].brand}</p>
                  <h3 className="font-display font-bold text-xl text-foreground">{products[3].name}</h3>
                  <p className="font-black text-primary mt-1">${products[3].price}</p>
                </div>
              </div>
            </Link>
          </div>

          {/* Card 5: Dunk Low — col-span-2 */}
          {/* BENTO: col-1–2, row-3 */}
          <div
            className="product-reveal-card sm:col-span-1 lg:col-span-2 rounded-3xl overflow-hidden border border-border bg-card relative group product-card-hover cursor-pointer"
            style={{ opacity: 1, transform: 'translateY(0)' }}
            data-delay="200">

            <Link href="/product-detail" className="block">
              <div className="relative w-full aspect-[16/7]">
                <AppImage
                  src={products[4].image}
                  alt={products[4].alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 66vw" />

                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span
                    className="px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest"
                    style={{ backgroundColor: products[4].tagColor, color: '#0A0A0A' }}>

                    {products[4].tag}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 p-5">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-foreground/50 mb-0.5">{products[4].brand}</p>
                  <h3 className="font-display font-bold text-xl text-foreground">{products[4].name}</h3>
                  <p className="font-black text-primary mt-1">${products[4].price}</p>
                </div>
              </div>
            </Link>
          </div>

          {/* Card 6: Yeezy */}
          {/* BENTO: col-3, row-3 */}
          <div
            className="product-reveal-card rounded-3xl overflow-hidden border border-border bg-card relative group product-card-hover cursor-pointer"
            style={{ opacity: 1, transform: 'translateY(0)' }}
            data-delay="300">

            <Link href="/product-detail" className="block">
              <div className="relative w-full aspect-square">
                <AppImage
                  src={products[5].image}
                  alt={products[5].alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span
                    className="px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest"
                    style={{ backgroundColor: products[5].tagColor, color: '#0A0A0A' }}>

                    {products[5].tag}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-foreground/50 mb-0.5">{products[5].brand}</p>
                  <div className="flex items-end justify-between">
                    <h3 className="font-display font-bold text-base text-foreground">{products[5].name}</h3>
                    <div className="flex items-center gap-1.5">
                      <p className="text-muted-foreground line-through text-sm">${products[5].originalPrice}</p>
                      <p className="font-black text-accent">${products[5].price}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>);

}