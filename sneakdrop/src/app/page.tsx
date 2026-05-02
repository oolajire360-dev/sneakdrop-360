import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import FeaturedDrops from '@/app/components/FeaturedDrops';
import BrandTrust from '@/app/components/BrandTrust';
import WhySneakDrop from '@/app/components/WhySneakDrop';
import TestimonialsSection from '@/app/components/TestimonialsSection';
import CTABanner from '@/app/components/CTABanner';

export default function HomePage() {
  return (
    <main className="bg-background min-h-screen overflow-x-hidden">
      <Header />
      <HeroSection />
      <FeaturedDrops />
      <BrandTrust />
      <WhySneakDrop />
      <TestimonialsSection />
      <CTABanner />
      <Footer />
    </main>
  );
}