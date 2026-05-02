import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

const related = [
{
  name: 'Air Force 1 Low',
  brand: 'Nike',
  price: 115,
  tag: 'CLASSIC',
  tagColor: '#00F5FF',
  image: "https://images.unsplash.com/photo-1656164847621-4665c4c397da",
  alt: 'White Nike Air Force 1 Low sneaker on clean background'
},
{
  name: 'Forum Low',
  brand: 'Adidas',
  price: 100,
  tag: 'TRENDING',
  tagColor: '#FF3BFF',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1a8dbd5c3-1765112720503.png",
  alt: 'White Adidas Forum Low retro basketball sneaker on grey background'
},
{
  name: '990v5',
  brand: 'New Balance',
  price: 185,
  tag: 'PREMIUM',
  tagColor: '#FFEA00',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1afac0cf3-1767145184061.png",
  alt: 'Grey New Balance 990v5 premium running sneaker on white background'
},
{
  name: 'Chuck 70 Hi',
  brand: 'Converse',
  price: 95,
  tag: 'ICON',
  tagColor: '#00F5FF',
  image: "https://images.unsplash.com/photo-1610832745704-b5cd3ce9bcff",
  alt: 'Black Converse Chuck 70 high top sneaker on light background'
}];


export default function RelatedProducts() {
  return (
    <section className="py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-foreground">
            You Might Also Like
          </h2>
          <Link href="/" className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {related?.map((product) =>
          <Link
            key={product?.name}
            href="/product-detail"
            className="group block bg-card border border-border rounded-2xl overflow-hidden product-card-hover">

              <div className="relative w-full aspect-square overflow-hidden">
                <AppImage
                src={product?.image}
                alt={product?.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, 25vw" />

                <div className="absolute top-3 left-3">
                  <span
                  className="px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest"
                  style={{ backgroundColor: product?.tagColor, color: '#0A0A0A' }}>

                    {product?.tag}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-0.5">{product?.brand}</p>
                <p className="text-sm font-bold text-foreground mb-2">{product?.name}</p>
                <p className="font-black text-primary">${product?.price}</p>
              </div>
            </Link>
          )}
        </div>
      </div>
    </section>);

}