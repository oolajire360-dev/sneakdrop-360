'use client';

import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const images = [
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_1ab57f281-1772754797746.png",
  alt: 'Nike Air Max Pulse in bright red colorway, side profile view on white background'
},
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_14cbd9cbc-1772107877679.png",
  alt: 'Nike Air Max Pulse heel and sole detail, showing air unit cushioning'
},
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_111d25d5e-1771510158423.png",
  alt: 'Nike Air Max Pulse top-down view showing lacing system and tongue detail'
},
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_17abfbf24-1773003253960.png",
  alt: 'Nike Air Max Pulse worn on feet, lifestyle shot in urban setting'
}];


export default function ProductGallery() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width * 100;
    const y = (e.clientY - rect.top) / rect.height * 100;
    setMousePos({ x, y });
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image */}
      <div
        className="relative w-full aspect-square rounded-3xl overflow-hidden bg-card border border-border cursor-zoom-in"
        onMouseEnter={() => setIsZoomed(true)}
        onMouseLeave={() => setIsZoomed(false)}
        onMouseMove={handleMouseMove}>

        <div
          className="w-full h-full transition-transform duration-200"
          style={{
            transform: isZoomed ? 'scale(2)' : 'scale(1)',
            transformOrigin: `${mousePos.x}% ${mousePos.y}%`
          }}>

          <AppImage
            src={images[activeIdx].src}
            alt={images[activeIdx].alt}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 58vw" />

        </div>

        {/* Zoom hint */}
        {!isZoomed &&
        <div className="absolute bottom-4 right-4 glass-dark rounded-full px-3 py-1.5 flex items-center gap-1.5">
            <Icon name="MagnifyingGlassPlusIcon" size={14} className="text-foreground/60" />
            <span className="text-[10px] font-bold text-foreground/60 uppercase tracking-wide">Hover to zoom</span>
          </div>
        }

        {/* Nav arrows */}
        <button
          onClick={() => setActiveIdx((p) => (p - 1 + images.length) % images.length)}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full glass-dark flex items-center justify-center text-foreground/70 hover:text-foreground transition-colors"
          aria-label="Previous image">

          <Icon name="ChevronLeftIcon" size={18} />
        </button>
        <button
          onClick={() => setActiveIdx((p) => (p + 1) % images.length)}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full glass-dark flex items-center justify-center text-foreground/70 hover:text-foreground transition-colors"
          aria-label="Next image">

          <Icon name="ChevronRightIcon" size={18} />
        </button>

        {/* Drop badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest bg-primary text-primary-foreground animate-neon-pulse">
            NEW DROP
          </span>
        </div>
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-4 gap-3">
        {images.map((img, i) =>
        <button
          key={i}
          onClick={() => setActiveIdx(i)}
          className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all duration-200 ${
          activeIdx === i ?
          'border-primary' : 'border-border hover:border-foreground/30'}`
          }
          style={activeIdx === i ? { boxShadow: '0 0 12px rgba(255,59,255,0.4)' } : {}}
          aria-label={`View image ${i + 1}`}>

            <AppImage
            src={img.src}
            alt={img.alt}
            fill
            className="object-cover"
            sizes="25vw" />

          </button>
        )}
      </div>
    </div>);

}