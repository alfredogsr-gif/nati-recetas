
'use client';

import Image from 'next/image';
import { Gift } from 'lucide-react';
import type { Recipe } from '@/lib/recipes';
import type { Ebook } from '@/lib/ebooks';

type Prize = (Recipe | Ebook) & { type: 'recipe' | 'ebook' };

interface PrizeImageProps {
  prize: Prize;
  index: number;
  radius: number;
  segmentAngle: number;
}

export const PrizeImage = ({ prize, index, radius, segmentAngle }: PrizeImageProps) => {
  if (!prize || radius === 0) return null;

  // Center of the segment, with -90 degrees to start from the top.
  const angle = segmentAngle * index + segmentAngle / 2;
  const angleRad = (angle - 90) * (Math.PI / 180);

  const prizeRadius = radius * 0.65; // Position from center
  const x = prizeRadius * Math.cos(angleRad);
  const y = prizeRadius * Math.sin(angleRad);
  const prizeSize = radius * 0.35; // Size of the prize image container

  return (
    <div
      className="absolute top-1/2 left-1/2 flex items-center justify-center"
      style={{
        width: `${prizeSize}px`,
        height: `${prizeSize}px`,
        transform: `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${angle}deg)`,
      }}
    >
      <div
        className="relative w-full h-full bg-white/70 backdrop-blur-sm rounded-full shadow-md flex items-center justify-center p-1"
        style={{ transform: `rotate(${-angle}deg)` }} // Counter-rotate the prize content
      >
        {prize.type === 'recipe' ? (
          <Image
            src={prize.image}
            alt={prize.title}
            width={52}
            height={52}
            className="rounded-full object-cover w-full h-full"
          />
        ) : (
          <Gift className="w-8 h-8 text-primary" />
        )}
      </div>
    </div>
  );
};
