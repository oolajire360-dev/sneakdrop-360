'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const navLinks = [
    { label: 'Shop', href: '/' },
    { label: 'Drops', href: '/' },
    { label: 'Brands', href: '/' },
    { label: 'Sale', href: '/' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3 bg-[#0A0A0A]/95 backdrop-blur-xl border-b border-[#2A2A2A]'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <AppLogo size={36} />
            <span className="font-display font-black text-xl tracking-tight text-foreground group-hover:text-primary transition-colors">
              SneakDrop
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks?.map((link) => (
              <Link
                key={link?.label}
                href={link?.href}
                className="text-[11px] font-bold uppercase tracking-[0.2em] text-foreground/50 hover:text-foreground transition-colors"
              >
                {link?.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button
              aria-label="Search"
              className="hidden sm:flex w-9 h-9 items-center justify-center text-foreground/60 hover:text-foreground transition-colors"
            >
              <Icon name="MagnifyingGlassIcon" size={20} />
            </button>
            <Link
              href="/checkout"
              className="relative flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-all animate-neon-pulse"
            >
              <Icon name="ShoppingBagIcon" size={16} variant="solid" />
              <span className="hidden sm:inline">Cart</span>
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-neon-cyan text-[#0A0A0A] text-[9px] font-black flex items-center justify-center">
                3
              </span>
            </Link>
            {/* Mobile Hamburger */}
            <button
              className="lg:hidden flex items-center justify-center w-9 h-9 text-foreground"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Icon name="Bars3Icon" size={22} />
            </button>
          </div>
        </div>
      </nav>
      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute top-0 right-0 w-72 h-full bg-card border-l border-border flex flex-col p-6">
            <div className="flex items-center justify-between mb-10">
              <span className="font-display font-black text-lg text-foreground">Menu</span>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="w-9 h-9 flex items-center justify-center text-foreground/60 hover:text-foreground"
              >
                <Icon name="XMarkIcon" size={22} />
              </button>
            </div>
            <div className="flex flex-col gap-6">
              {navLinks?.map((link) => (
                <Link
                  key={link?.label}
                  href={link?.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-2xl font-display font-bold text-foreground/70 hover:text-primary transition-colors"
                >
                  {link?.label}
                </Link>
              ))}
              <Link
                href="/checkout"
                onClick={() => setMobileOpen(false)}
                className="mt-4 px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold text-sm uppercase tracking-widest text-center hover:opacity-90 transition-all"
              >
                View Cart (3)
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}