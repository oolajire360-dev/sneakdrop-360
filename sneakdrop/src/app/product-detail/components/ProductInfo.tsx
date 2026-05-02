'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const sizes = [
  { label: '6', available: true },
  { label: '6.5', available: true },
  { label: '7', available: true },
  { label: '7.5', available: false },
  { label: '8', available: true },
  { label: '8.5', available: true },
  { label: '9', available: false },
  { label: '9.5', available: true },
  { label: '10', available: true },
  { label: '10.5', available: true },
  { label: '11', available: false },
  { label: '11.5', available: true },
  { label: '12', available: true },
  { label: '13', available: true },
];

const colors = [
  { name: 'Signal Red', hex: '#FF3030', available: true },
  { name: 'Phantom White', hex: '#F0F0F0', available: true },
  { name: 'Volt Green', hex: '#CCFF00', available: false },
  { name: 'Hyper Blue', hex: '#00AAFF', available: true },
];

export default function ProductInfo() {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [wishlist, setWishlist] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = () => {
    if (!selectedSize) return;
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="flex flex-col gap-6 py-2">
      {/* Brand + Tags */}
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Nike</span>
        <div className="flex items-center gap-1.5">
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <svg key={s} width="12" height="12" viewBox="0 0 24 24" fill="#FFEA00" className="star-filled">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
          <span className="text-xs text-muted-foreground font-medium">(247 reviews)</span>
        </div>
      </div>

      {/* Name + Price */}
      <div>
        <h1 className="font-display font-black text-3xl sm:text-4xl text-foreground leading-tight mb-3">
          Air Max Pulse
        </h1>
        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-black text-primary">$185</span>
          <span className="text-lg text-muted-foreground line-through">$220</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-neon-yellow/20 text-neon-yellow uppercase tracking-wide">
            16% OFF
          </span>
        </div>
      </div>

      {/* Color Selector */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Color</p>
          <p className="text-sm font-bold text-foreground">{colors[selectedColor].name}</p>
        </div>
        <div className="flex gap-3">
          {colors.map((color, i) => (
            <button
              key={color.name}
              onClick={() => color.available && setSelectedColor(i)}
              disabled={!color.available}
              aria-label={`Color: ${color.name}`}
              className={`w-8 h-8 rounded-full border-2 transition-all duration-200 ${
                selectedColor === i ? 'scale-110' : ''
              } ${!color.available ? 'opacity-30 cursor-not-allowed' : 'hover:scale-110 cursor-pointer'}`}
              style={{
                backgroundColor: color.hex,
                borderColor: selectedColor === i ? '#FF3BFF' : 'transparent',
                boxShadow: selectedColor === i ? `0 0 12px ${color.hex}80` : 'none',
                outline: selectedColor === i ? '2px solid #FF3BFF' : '2px solid transparent',
                outlineOffset: '2px',
              }}
            />
          ))}
        </div>
      </div>

      {/* Size Selector */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Size (US)</p>
          <button className="text-xs text-accent underline font-medium">Size Guide</button>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {sizes.map((size) => (
            <button
              key={size.label}
              onClick={() => size.available && setSelectedSize(size.label)}
              disabled={!size.available}
              aria-label={`Size ${size.label}${!size.available ? ' — out of stock' : ''}`}
              className={`py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                selectedSize === size.label
                  ? 'size-btn-selected'
                  : size.available
                  ? 'size-btn-available' :'size-btn-unavailable'
              }`}
            >
              {size.label}
            </button>
          ))}
        </div>
        {!selectedSize && (
          <p className="text-[11px] text-muted-foreground mt-2">Please select a size</p>
        )}
      </div>

      {/* Quantity */}
      <div className="flex items-center gap-4">
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Qty</p>
        <div className="flex items-center gap-1 bg-muted rounded-full p-1">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="w-8 h-8 rounded-full flex items-center justify-center text-foreground/70 hover:text-foreground hover:bg-card transition-all"
            aria-label="Decrease quantity"
          >
            <Icon name="MinusIcon" size={14} />
          </button>
          <span className="w-8 text-center text-sm font-bold text-foreground">{quantity}</span>
          <button
            onClick={() => setQuantity((q) => Math.min(10, q + 1))}
            className="w-8 h-8 rounded-full flex items-center justify-center text-foreground/70 hover:text-foreground hover:bg-card transition-all"
            aria-label="Increase quantity"
          >
            <Icon name="PlusIcon" size={14} />
          </button>
        </div>
        <span className="text-xs text-muted-foreground">Only 7 left in stock</span>
      </div>

      {/* CTA Buttons */}
      <div className="flex flex-col gap-3">
        <button
          onClick={handleAddToCart}
          disabled={!selectedSize}
          className={`w-full py-4 rounded-full font-black text-sm uppercase tracking-widest transition-all duration-300 ${
            addedToCart
              ? 'bg-neon-cyan text-[#0A0A0A]'
              : selectedSize
              ? 'bg-primary text-primary-foreground animate-neon-pulse hover:opacity-90'
              : 'bg-muted text-muted-foreground cursor-not-allowed'
          }`}
        >
          {addedToCart ? '✓ Added to Cart!' : selectedSize ? 'Add to Cart' : 'Select a Size First'}
        </button>
        <Link
          href="/checkout"
          className="w-full py-4 rounded-full border-2 border-accent text-accent font-black text-sm uppercase tracking-widest text-center hover:bg-accent hover:text-accent-foreground transition-all duration-200"
          style={{ boxShadow: '0 0 12px rgba(0,245,255,0.2)' }}
        >
          ⚡ Express Checkout
        </Link>
        <button
          onClick={() => setWishlist((w) => !w)}
          className="w-full py-3 rounded-full border border-border text-foreground/60 font-bold text-sm uppercase tracking-widest flex items-center justify-center gap-2 hover:border-foreground/40 transition-all"
          aria-label={wishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Icon name="HeartIcon" size={16} variant={wishlist ? 'solid' : 'outline'} className={wishlist ? 'text-primary' : ''} />
          {wishlist ? 'Saved to Wishlist' : 'Save to Wishlist'}
        </button>
      </div>

      {/* Trust Badges */}
      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border">
        {[
          { icon: 'ShieldCheckIcon', label: 'Authenticated' },
          { icon: 'TruckIcon', label: 'Free Shipping' },
          { icon: 'ArrowPathIcon', label: '30-Day Return' },
        ].map(({ icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-muted">
            <Icon name={icon as 'ShieldCheckIcon'} size={18} className="text-accent" />
            <span className="text-[9px] font-bold uppercase tracking-wide text-muted-foreground text-center">{label}</span>
          </div>
        ))}
      </div>

      {/* Accordion */}
      <ProductAccordion />
    </div>
  );
}

function ProductAccordion() {
  const [open, setOpen] = useState<string | null>(null);

  const items = [
    {
      id: 'desc',
      label: 'Description',
      content:
        'The Nike Air Max Pulse draws inspiration from London\'s underground music scene, delivering bold style with Max Air cushioning. Engineered mesh upper provides breathability while the iconic visible Air unit offers responsive cushioning for all-day comfort.',
    },
    {
      id: 'specs',
      label: 'Specs & Materials',
      content:
        'Upper: 70% Recycled polyester mesh, 30% Synthetic leather. Sole: Rubber outsole with waffle pattern. Insole: Removable foam. Heel height: 32mm. Weight: 285g (size 9). Country of manufacture: Vietnam.',
    },
    {
      id: 'shipping',
      label: 'Shipping & Returns',
      content:
        'Free standard shipping on orders over $100. Express 1-2 day available at checkout ($12). Free returns within 30 days — no questions asked. Items must be unworn with original tags.',
    },
  ];

  return (
    <div className="flex flex-col gap-2 border-t border-border pt-4">
      {items.map((item) => (
        <div key={item.id} className="border border-border rounded-xl overflow-hidden">
          <button
            onClick={() => setOpen(open === item.id ? null : item.id)}
            className="w-full flex items-center justify-between px-4 py-3.5 text-left hover:bg-muted/50 transition-colors"
            aria-expanded={open === item.id}
          >
            <span className="text-sm font-bold text-foreground">{item.label}</span>
            <Icon
              name={open === item.id ? 'ChevronUpIcon' : 'ChevronDownIcon'}
              size={16}
              className="text-muted-foreground flex-shrink-0"
            />
          </button>
          {open === item.id && (
            <div className="px-4 pb-4">
              <p className="text-sm text-muted-foreground leading-relaxed">{item.content}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}