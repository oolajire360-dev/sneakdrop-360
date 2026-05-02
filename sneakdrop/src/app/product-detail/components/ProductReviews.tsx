'use client';

import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const allReviews = [
{
  id: 1,
  name: 'Marcus Johnson',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1e84e56b5-1773417179928.png",
  rating: 5,
  date: 'Apr 18, 2026',
  title: 'Best sneaker purchase in years',
  body: 'The Air Max Pulse fits true to size and the cushioning is insane. I wore them all day at a festival and my feet felt great. The red colorway gets so many compliments.',
  size: '10',
  verified: true,
  helpful: 34
},
{
  id: 2,
  name: 'Priya Sharma',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1834aee63-1771865272304.png",
  rating: 5,
  date: 'Apr 12, 2026',
  title: 'True to size, ships fast',
  body: 'Ordered Sunday, had them Tuesday. Packaging was premium — authentication card included. These look even better in person than in the photos.',
  size: '7.5',
  verified: true,
  helpful: 21
},
{
  id: 3,
  name: 'DeShawn Williams',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_12cb5c9f5-1767670205545.png",
  rating: 4,
  date: 'Apr 5, 2026',
  title: 'Great but runs slightly narrow',
  body: 'Love the style and the Air unit is responsive. If you have wide feet, go half a size up. Otherwise perfect. The mesh breathes really well.',
  size: '11',
  verified: true,
  helpful: 18
},
{
  id: 4,
  name: 'Keisha Okafor',
  avatar: "https://images.unsplash.com/photo-1613299692566-ad5fb6801be6",
  rating: 5,
  date: 'Mar 28, 2026',
  title: 'My third pair from SneakDrop',
  body: "I keep coming back because the authentication is legit and the site is easy. These Pulses are my daily beaters now — comfortable enough to wear all day.",
  size: '8',
  verified: true,
  helpful: 27
}];


const ratingBreakdown = [5, 4, 3, 2, 1];
const ratingCounts = [189, 42, 11, 3, 2];
const totalReviews = ratingCounts.reduce((a, b) => a + b, 0);
const avgRating = (
ratingCounts.reduce((sum, count, i) => sum + count * (5 - i), 0) / totalReviews).
toFixed(1);

function StarRating({ rating, size = 14 }: {rating: number;size?: number;}) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) =>
      <svg
        key={s}
        className={s <= rating ? 'star-filled' : 'star-empty'}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor">

          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      )}
    </div>);

}

export default function ProductReviews() {
  const [sortBy, setSortBy] = useState<'recent' | 'helpful'>('recent');
  const [showAll, setShowAll] = useState(false);

  const sorted = [...allReviews].sort((a, b) =>
  sortBy === 'helpful' ? b.helpful - a.helpful : b.id - a.id
  );
  const displayed = showAll ? sorted : sorted.slice(0, 3);

  return (
    <section className="py-16 px-4 sm:px-6 bg-card border-t border-border">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display font-black text-3xl text-foreground mb-10">
          Customer Reviews
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12">
          {/* Rating Summary */}
          <div className="lg:col-span-4 bg-background rounded-3xl p-6 border border-border flex flex-col gap-5">
            <div className="flex items-end gap-4">
              <span className="font-display font-black text-6xl text-primary leading-none">{avgRating}</span>
              <div>
                <StarRating rating={5} size={18} />
                <p className="text-xs text-muted-foreground mt-1">{totalReviews} reviews</p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              {ratingBreakdown.map((star, i) =>
              <div key={star} className="flex items-center gap-3">
                  <span className="text-xs font-bold text-muted-foreground w-3">{star}</span>
                  <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                    <div
                    className="h-full rounded-full bg-primary transition-all duration-700"
                    style={{ width: `${ratingCounts[i] / totalReviews * 100}%` }} />

                  </div>
                  <span className="text-xs text-muted-foreground w-6 text-right">{ratingCounts[i]}</span>
                </div>
              )}
            </div>
          </div>

          {/* Sort + Reviews */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            {/* Sort */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Sort:</span>
              {(['recent', 'helpful'] as const).map((opt) =>
              <button
                key={opt}
                onClick={() => setSortBy(opt)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide transition-all ${
                sortBy === opt ?
                'bg-primary text-primary-foreground' :
                'border border-border text-muted-foreground hover:text-foreground'}`
                }>

                  {opt === 'recent' ? 'Most Recent' : 'Most Helpful'}
                </button>
              )}
            </div>

            {/* Review Cards */}
            {displayed.map((review) =>
            <div key={review.id} className="bg-background rounded-2xl p-5 border border-border flex flex-col gap-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                      <AppImage
                      src={review.avatar}
                      alt={`${review.name} profile photo`}
                      width={40}
                      height={40}
                      className="object-cover" />

                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold text-foreground">{review.name}</p>
                        {review.verified &&
                      <span className="text-[9px] font-black uppercase tracking-wide text-accent">
                            ✓ Verified
                          </span>
                      }
                      </div>
                      <p className="text-[11px] text-muted-foreground">Size {review.size} · {review.date}</p>
                    </div>
                  </div>
                  <StarRating rating={review.rating} />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground mb-1.5">{review.title}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{review.body}</p>
                </div>
                <div className="flex items-center gap-2 pt-1 border-t border-border">
                  <span className="text-[11px] text-muted-foreground">Helpful?</span>
                  <button className="flex items-center gap-1 px-2.5 py-1 rounded-full border border-border text-[11px] font-bold text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-all">
                    <Icon name="HandThumbUpIcon" size={12} />
                    {review.helpful}
                  </button>
                </div>
              </div>
            )}

            {!showAll && allReviews.length > 3 &&
            <button
              onClick={() => setShowAll(true)}
              className="w-full py-3 rounded-full border border-border text-sm font-bold text-foreground/60 hover:text-foreground hover:border-foreground/40 transition-all">

                Show All {totalReviews} Reviews
              </button>
            }
          </div>
        </div>
      </div>
    </section>);

}