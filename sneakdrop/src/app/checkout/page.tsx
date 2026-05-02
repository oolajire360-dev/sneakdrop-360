import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CheckoutForm from '@/app/checkout/components/CheckoutForm';
import OrderSummary from '@/app/checkout/components/OrderSummary';

export default function CheckoutPage() {
  return (
    <main className="bg-background min-h-screen">
      <Header />
      <div className="pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary mb-2">
              Express Checkout
            </p>
            <h1 className="font-display font-black text-3xl sm:text-4xl text-foreground">
              Almost There. <span className="italic text-gradient-neon">Lock In Your Kicks.</span>
            </h1>
          </div>

          {/* One-page layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left: Form */}
            <div className="lg:col-span-7">
              <CheckoutForm />
            </div>

            {/* Right: Order Summary */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <OrderSummary />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}