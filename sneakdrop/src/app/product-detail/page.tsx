import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductGallery from '@/app/product-detail/components/ProductGallery';
import ProductInfo from '@/app/product-detail/components/ProductInfo';
import ProductReviews from '@/app/product-detail/components/ProductReviews';
import RelatedProducts from '@/app/product-detail/components/RelatedProducts';

export default function ProductDetailPage() {
  return (
    <main className="bg-background min-h-screen">
      <Header />
      <div className="pt-20">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <nav className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
            <a href="/" className="hover:text-foreground transition-colors">Home</a>
            <span>/</span>
            <a href="/" className="hover:text-foreground transition-colors">Nike</a>
            <span>/</span>
            <span className="text-foreground">Air Max Pulse</span>
          </nav>
        </div>

        {/* Main Product Layout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-7">
              <ProductGallery />
            </div>
            <div className="lg:col-span-5">
              <ProductInfo />
            </div>
          </div>
        </div>

        {/* Reviews */}
        <ProductReviews />

        {/* Related */}
        <RelatedProducts />
      </div>
      <Footer />
    </main>
  );
}