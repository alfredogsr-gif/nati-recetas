
'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

interface RouletteIconProps {
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: { wrapper: 'w-6 h-6', padding: 'p-0.5', image: 24 },
  md: { wrapper: 'w-12 h-12', padding: 'p-1', image: 48 },
  lg: { wrapper: 'w-24 h-24', padding: 'p-2', image: 128 },
};

export function RouletteIcon({ size = 'sm' }: RouletteIconProps) {
  const { wrapper, padding, image } = sizeClasses[size];

  return (
    <div
      className={cn(
        "rounded-full flex items-center justify-center shrink-0 animate-spin-slow", 
        wrapper, 
        padding
      )}
      style={{
        background: 'conic-gradient(from 180deg at 50% 50%, #ffadad, #ffd6a5, #fdffb6, #caffbf, #9bf6ff, #a0c4ff, #bdb2ff, #ffc6ff, #ffadad)',
      }}
    >
      <Image
        src="https://natirecetascaseras.wordpress.com/wp-content/uploads/2025/07/logo-estudio-de-diseno-circular-femenino-rosa-y-negro-2.png"
        alt="Icono Ruleta Nati"
        width={image}
        height={image}
        className="rounded-full bg-background"
      />
    </div>
  );
}
