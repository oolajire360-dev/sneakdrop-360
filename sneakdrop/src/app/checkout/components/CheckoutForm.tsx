'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

type PaymentMethod = 'card' | 'paypal' | 'applepay';

export default function CheckoutForm() {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="bg-card border border-border rounded-3xl p-10 text-center flex flex-col items-center gap-6">
        <div
          className="w-16 h-16 rounded-full bg-primary/20 border border-primary flex items-center justify-center animate-neon-pulse"
        >
          <Icon name="CheckIcon" size={28} className="text-primary" variant="solid" />
        </div>
        <div>
          <h2 className="font-display font-black text-2xl text-foreground mb-2">Order Confirmed!</h2>
          <p className="text-muted-foreground">
            Order #SD-2026-04821 placed successfully. You'll receive a confirmation email shortly.
          </p>
        </div>
        <div className="bg-muted rounded-2xl p-5 w-full text-left">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">What's Next</p>
          <div className="flex flex-col gap-3">
            {[
              { icon: 'EnvelopeIcon', text: 'Confirmation email sent to your inbox' },
              { icon: 'TruckIcon', text: 'Ships within 24 hours · Tracking provided' },
              { icon: 'ShieldCheckIcon', text: 'Authentication certificate included in box' },
            ].map(({ icon, text }) => (
              <div key={text} className="flex items-center gap-3 text-sm text-foreground/80">
                <Icon name={icon as 'EnvelopeIcon'} size={16} className="text-accent flex-shrink-0" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-black text-sm uppercase tracking-widest hover:opacity-90 transition-all animate-neon-pulse"
        >
          Continue Shopping
          <Icon name="ArrowRightIcon" size={16} />
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {/* Contact Info */}
      <div className="bg-card border border-border rounded-3xl p-6">
        <h2 className="font-display font-bold text-lg text-foreground mb-5 flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-black flex items-center justify-center">1</span>
          Contact Info
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              First Name
            </label>
            <input
              type="text"
              required
              placeholder="Jordan"
              className="bg-input border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              Last Name
            </label>
            <input
              type="text"
              required
              placeholder="Williams"
              className="bg-input border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <div className="sm:col-span-2 flex flex-col gap-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              Email Address
            </label>
            <input
              type="email"
              required
              placeholder="jordan@example.com"
              className="bg-input border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <div className="sm:col-span-2 flex flex-col gap-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="+1 (555) 000-0000"
              className="bg-input border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Shipping Address */}
      <div className="bg-card border border-border rounded-3xl p-6">
        <h2 className="font-display font-bold text-lg text-foreground mb-5 flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-black flex items-center justify-center">2</span>
          Shipping Address
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2 flex flex-col gap-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              Street Address
            </label>
            <input
              type="text"
              required
              placeholder="123 Sneaker Ave"
              className="bg-input border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              Apt / Suite
            </label>
            <input
              type="text"
              placeholder="Apt 4B"
              className="bg-input border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              City
            </label>
            <input
              type="text"
              required
              placeholder="New York"
              className="bg-input border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              State
            </label>
            <select
              required
              className="bg-input border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
              defaultValue=""
            >
              <option value="" disabled>Select state</option>
              {['NY', 'CA', 'TX', 'FL', 'IL', 'WA', 'PA', 'OH', 'GA', 'NC'].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              ZIP Code
            </label>
            <input
              type="text"
              required
              placeholder="10001"
              maxLength={5}
              className="bg-input border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
          </div>
        </div>

        {/* Shipping Method */}
        <div className="mt-5 flex flex-col gap-3">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Shipping Method</p>
          {[
            { id: 'standard', label: 'Standard (3–5 days)', price: 'FREE', sub: 'Orders over $100' },
            { id: 'express', label: 'Express (1–2 days)', price: '$12.00', sub: 'Guaranteed by Friday' },
          ].map((method) => (
            <label
              key={method.id}
              className="flex items-center justify-between p-4 rounded-xl border border-border bg-input cursor-pointer hover:border-primary/50 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5"
            >
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="shipping"
                  value={method.id}
                  defaultChecked={method.id === 'standard'}
                  className="accent-primary w-4 h-4"
                />
                <div>
                  <p className="text-sm font-bold text-foreground">{method.label}</p>
                  <p className="text-[11px] text-muted-foreground">{method.sub}</p>
                </div>
              </div>
              <span className={`text-sm font-black ${method.price === 'FREE' ? 'text-accent' : 'text-foreground'}`}>
                {method.price}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Payment */}
      <div className="bg-card border border-border rounded-3xl p-6">
        <h2 className="font-display font-bold text-lg text-foreground mb-5 flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-black flex items-center justify-center">3</span>
          Payment
        </h2>

        {/* Payment Method Tabs */}
        <div className="flex gap-3 mb-5">
          {([
            { id: 'card', label: 'Credit Card', icon: 'CreditCardIcon' },
            { id: 'paypal', label: 'PayPal', icon: 'CurrencyDollarIcon' },
            { id: 'applepay', label: 'Apple Pay', icon: 'DevicePhoneMobileIcon' },
          ] as { id: PaymentMethod; label: string; icon: string }[]).map((method) => (
            <button
              key={method.id}
              type="button"
              onClick={() => setPaymentMethod(method.id)}
              className={`flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl border text-xs font-bold uppercase tracking-wide transition-all ${
                paymentMethod === method.id
                  ? 'border-primary bg-primary/10 text-primary' :'border-border text-muted-foreground hover:border-foreground/30'
              }`}
            >
              <Icon name={method.icon as 'CreditCardIcon'} size={18} />
              <span className="hidden sm:block">{method.label}</span>
            </button>
          ))}
        </div>

        {paymentMethod === 'card' && (
          <div className="flex flex-col gap-4">
            {/* Card preview */}
            <div
              className="relative w-full aspect-[1.75/1] rounded-2xl p-5 overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #FF3BFF 0%, #7B2FFF 60%, #00F5FF 100%)',
              }}
            >
              <div className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 11px)`,
                }}
              />
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="font-display font-black text-white text-lg tracking-wider">SneakDrop</span>
                  <div className="flex gap-1">
                    <div className="w-7 h-7 rounded-full bg-white/30" />
                    <div className="w-7 h-7 rounded-full bg-white/20 -ml-3" />
                  </div>
                </div>
                <div>
                  <p className="text-white/60 text-[10px] uppercase tracking-widest mb-1">Card Number</p>
                  <p className="text-white font-bold tracking-[0.2em] text-sm">•••• •••• •••• 4821</p>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-white/60 text-[9px] uppercase tracking-widest">Card Holder</p>
                    <p className="text-white font-bold text-sm">Jordan Williams</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white/60 text-[9px] uppercase tracking-widest">Expires</p>
                    <p className="text-white font-bold text-sm">09/28</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Card Fields */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Card Number
              </label>
              <input
                type="text"
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                className="bg-input border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Cardholder Name
              </label>
              <input
                type="text"
                placeholder="Jordan Williams"
                className="bg-input border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  Expiry Date
                </label>
                <input
                  type="text"
                  placeholder="MM / YY"
                  maxLength={7}
                  className="bg-input border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  CVV
                </label>
                <input
                  type="text"
                  placeholder="•••"
                  maxLength={4}
                  className="bg-input border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>
          </div>
        )}

        {paymentMethod === 'paypal' && (
          <div className="flex flex-col items-center gap-4 py-6">
            <div className="w-16 h-16 rounded-2xl bg-[#003087] flex items-center justify-center">
              <span className="text-white font-black text-xl italic">PP</span>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              You'll be redirected to PayPal to complete your payment securely.
            </p>
          </div>
        )}

        {paymentMethod === 'applepay' && (
          <div className="flex flex-col items-center gap-4 py-6">
            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center">
              <Icon name="DevicePhoneMobileIcon" size={28} className="text-[#0A0A0A]" />
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Use Face ID or Touch ID to pay instantly with Apple Pay.
            </p>
          </div>
        )}
      </div>

      {/* Place Order CTA */}
      <button
        type="submit"
        className="w-full py-5 rounded-full bg-primary text-primary-foreground font-black text-base uppercase tracking-widest hover:opacity-90 transition-all animate-neon-pulse flex items-center justify-center gap-3"
      >
        <Icon name="LockClosedIcon" size={18} variant="solid" />
        Place Order · Pay Now
      </button>

      <div className="flex items-center justify-center gap-6 text-muted-foreground">
        {[
          { icon: 'ShieldCheckIcon', label: '256-bit SSL' },
          { icon: 'LockClosedIcon', label: 'Secure Payment' },
          { icon: 'ShieldCheckIcon', label: 'PCI Compliant' },
        ].map(({ icon, label }) => (
          <div key={label} className="flex items-center gap-1.5">
            <Icon name={icon as 'ShieldCheckIcon'} size={13} />
            <span className="text-[10px] font-bold uppercase tracking-wide">{label}</span>
          </div>
        ))}
      </div>

      <p className="text-center text-xs text-muted-foreground">
        By placing your order you agree to our{' '}
        <Link href="/" className="text-foreground underline hover:text-primary transition-colors">
          Terms of Service
        </Link>{' '}
        and{' '}
        <Link href="/" className="text-foreground underline hover:text-primary transition-colors">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}