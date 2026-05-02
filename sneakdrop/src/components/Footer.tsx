import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

export default function Footer() {
  return (
    <footer className="border-t border-border py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo + Links */}
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
            <Link href="/" className="flex items-center gap-2">
              <AppLogo size={28} />
              <span className="font-display font-black text-base text-foreground">SneakDrop</span>
            </Link>
            <div className="flex items-center gap-6 flex-wrap justify-center">
              {['Shop', 'About', 'Shipping', 'Returns', 'Privacy', 'Terms'].map((item) => (
                <Link
                  key={item}
                  href="/"
                  className="text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Social + Copyright */}
          <div className="flex items-center gap-5">
            {[
              { icon: 'GlobeAltIcon', label: 'Instagram' },
              { icon: 'ChatBubbleLeftIcon', label: 'Twitter' },
            ].map(({ icon, label }) => (
              <button
                key={label}
                aria-label={label}
                className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
              >
                <Icon name={icon as 'GlobeAltIcon'} size={18} />
              </button>
            ))}
            <span className="text-[13px] text-muted-foreground ml-2">© 2026 SneakDrop</span>
          </div>
        </div>
      </div>
    </footer>
  );
}