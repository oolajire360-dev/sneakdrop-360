'use client';

import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const cartItems = [
{
  id: 1,
  name: 'Air Max Pulse',
  brand: 'Nike',
  size: '10',
  color: 'Signal Red',
  qty: 1,
  price: 185,
  originalPrice: 220,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_19098b64e-1777584498790.png",
  alt: 'Nike Air Max Pulse in Signal Red colorway, cart thumbnail'
},
{
  id: 2,
  name: 'NB 550 Heritage',
  brand: 'New Balance',
  size: '9.5',
  color: 'Phantom White',
  qty: 1,
  price: 130,
  originalPrice: null,
  image: "https://images.unsplash.com/photo-1711319587476-7c10d9852141",
  alt: 'New Balance 550 Heritage in white colorway, cart thumbnail'
},
{
  id: 3,
  name: 'Yeezy Slide',
  brand: 'Adidas Yeezy',
  size: '10',
  color: 'Bone',
  qty: 1,
  price: 90,
  originalPrice: 120,
  image: "https://images.unsplash.com/photo-1606297199333-e93f7d726cab",
  alt: 'Adidas Yeezy Slide in bone white colorway, cart thumbnail'
}];


export default function OrderSummary() {
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = promoApplied ? 20 : 0;
  const shipping = subtotal >= 100 ? 0 : 9.99;
  const tax = (subtotal - discount) * 0.08875;
  const total = subtotal - discount + shipping + tax;

  const handlePromo = () => {
    if (promoCode.toUpperCase() === 'SNEAK20') {
      setPromoApplied(true);
      setPromoError(false);
    } else {
      setPromoError(true);
      setPromoApplied(false);
    }
  };

  return (
    <div className="bg-card border border-border rounded-3xl overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-border">
        <h2 className="font-display font-black text-xl text-foreground">Order Summary</h2>
        <p className="text-xs text-muted-foreground mt-0.5">{cartItems.length} items</p>
      </div>

      {/* Items */}
      <div className="px-6 py-5 flex flex-col gap-4 border-b border-border">
        {cartItems.map((item) =>
        <div key={item.id} className="flex gap-4 items-start">
            <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-muted flex-shrink-0">
              <AppImage
              src={item.image}
              alt={item.alt}
              fill
              className="object-cover"
              sizes="64px" />

              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary text-primary-foreground text-[9px] font-black flex items-center justify-center">
                {item.qty}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{item.brand}</p>
              <p className="text-sm font-bold text-foreground truncate">{item.name}</p>
              <p className="text-xs text-muted-foreground">Size {item.size} · {item.color}</p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="font-black text-foreground">${item.price}</p>
              {item.originalPrice &&
            <p className="text-xs text-muted-foreground line-through">${item.originalPrice}</p>
            }
            </div>
          </div>
        )}
      </div>

      {/* Promo Code */}
      <div className="px-6 py-4 border-b border-border">
        <div className="flex gap-2">
          <input
            type="text"
            value={promoCode}
            onChange={(e) => {
              setPromoCode(e.target.value);
              setPromoError(false);
            }}
            placeholder="Promo code (try SNEAK20)"
            className="flex-1 bg-input border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors" />

          <button
            onClick={handlePromo}
            disabled={!promoCode}
            className="px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wide hover:opacity-90 transition-all disabled:opacity-40">

            Apply
          </button>
        </div>
        {promoApplied &&
        <p className="text-xs text-accent mt-2 flex items-center gap-1">
            <Icon name="CheckCircleIcon" size={12} variant="solid" />
            SNEAK20 applied — $20 off!
          </p>
        }
        {promoError &&
        <p className="text-xs text-red-400 mt-2">Invalid promo code. Try SNEAK20.</p>
        }
      </div>

      {/* Totals */}
      <div className="px-6 py-5 flex flex-col gap-3">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="font-medium text-foreground">${subtotal.toFixed(2)}</span>
        </div>
        {promoApplied &&
        <div className="flex justify-between text-sm">
            <span className="text-accent">Promo (SNEAK20)</span>
            <span className="font-medium text-accent">-${discount.toFixed(2)}</span>
          </div>
        }
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Shipping</span>
          <span className={`font-medium ${shipping === 0 ? 'text-accent' : 'text-foreground'}`}>
            {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Tax (NY)</span>
          <span className="font-medium text-foreground">${tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between pt-3 border-t border-border">
          <span className="font-black text-foreground">Total</span>
          <span className="font-black text-xl text-primary">${total.toFixed(2)}</span>
        </div>
      </div>

      {/* Trust */}
      <div className="px-6 pb-5 flex items-center justify-center gap-4">
        {['ShieldCheckIcon', 'LockClosedIcon'].map((icon) =>
        <div key={icon} className="flex items-center gap-1.5 text-muted-foreground">
            <Icon name={icon as 'ShieldCheckIcon'} size={13} />
            <span className="text-[10px] font-bold uppercase tracking-wide">
              {icon === 'ShieldCheckIcon' ? 'Authenticated' : 'Secure Checkout'}
            </span>
          </div>
        )}
      </div>
    </div>);

}