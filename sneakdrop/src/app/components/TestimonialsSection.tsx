'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const reviews = [
{
  id: 1,
  name: 'Marcus Johnson',
  location: 'Brooklyn, NY',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_16b15cefd-1772151201773.png",
  rating: 5,
  shoe: 'Air Jordan 1 Retro High OG',
  quote:
  'Got my Jordans in 36 hours. Authentication card included, packaging was immaculate. SneakDrop is the only place I trust for heat.',
  accent: '#FF3BFF'
},
{
  id: 2,
  name: 'Priya Sharma',
  location: 'San Francisco, CA',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_178e78711-1777320417312.png",
  rating: 5,
  shoe: 'New Balance 550 White',
  quote:
  'Finally found my size in the NB 550. The size guide was accurate, checkout took literally 2 minutes. Already ordered again.',
  accent: '#00F5FF'
},
{
  id: 3,
  name: 'DeShawn Williams',
  location: 'Chicago, IL',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_18909252b-1772229243662.png",
  rating: 5,
  shoe: 'Nike SB Dunk Low Pro',
  quote:
  "Drop alerts are 🔥. Got notified at 10am, copped the Dunks by 10:02. Everyone else was still sleeping.",
  accent: '#FFEA00'
},
{
  id: 4,
  name: 'Aaliyah Torres',
  location: 'Miami, FL',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_13d0d53b6-1772982984026.png",
  rating: 5,
  shoe: 'Adidas Ultraboost 23',
  quote:
  'Bought as a gift — the unboxing experience alone made it worth it. My boyfriend literally cried. No joke.',
  accent: '#FF3BFF'
}];


function StarRating({ rating }: {rating: number;}) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) =>
      <svg
        key={star}
        className={star <= rating ? 'star-filled' : 'star-empty'}
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="currentColor">

          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      )}
    </div>);

}

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.review-card');
    if (!cards) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          cards.forEach((card, i) => {
            setTimeout(() => {
              (card as HTMLElement).style.opacity = '1';
              (card as HTMLElement).style.transform = 'translateY(0)';
            }, i * 120);
          });
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-4 sm:px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent mb-2">
              Real Reviews
            </p>
            <h2
              className="font-display font-black leading-tight"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>

              They Copped.
              <br />
              <span className="italic text-gradient-neon">They're Happy.</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {reviews.slice(0, 3).map((r) =>
              <div key={r.id} className="w-8 h-8 rounded-full border-2 border-card overflow-hidden">
                  <AppImage
                  src={r.avatar}
                  alt={`${r.name} profile photo`}
                  width={32}
                  height={32}
                  className="object-cover" />

                </div>
              )}
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">4.9/5</p>
              <p className="text-[10px] text-muted-foreground">2,400+ reviews</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {reviews.map((review, i) =>
          <div
            key={review.id}
            className="review-card bg-background border border-border rounded-2xl p-5 flex flex-col gap-4 transition-all duration-500 hover:border-opacity-60"
            style={{
              opacity: 1,
              transform: 'translateY(0)',
              transitionDelay: `${i * 120}ms`
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = review.accent;
              (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 20px ${review.accent}20`;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.borderColor = '';
              (e.currentTarget as HTMLDivElement).style.boxShadow = '';
            }}>

              <StarRating rating={review.rating} />
              <p className="text-sm text-foreground/80 leading-relaxed flex-1 italic">
                "{review.quote}"
              </p>
              <div
              className="text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-full w-fit"
              style={{ backgroundColor: `${review.accent}20`, color: review.accent }}>

                {review.shoe}
              </div>
              <div className="flex items-center gap-3 pt-1 border-t border-border">
                <div className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0">
                  <AppImage
                  src={review.avatar}
                  alt={`${review.name} profile photo`}
                  width={36}
                  height={36}
                  className="object-cover" />

                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">{review.name}</p>
                  <p className="text-[10px] text-muted-foreground">{review.location}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}