import React from 'react';
import { ArmorTier } from '@/data/armorTiers';

function ArmorImg({ src, alt, className, style }: { src: string; alt: string; className?: string; style?: React.CSSProperties }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
    />
  );
}

export function HangmanFigure({ wrongGuesses, tier }: { wrongGuesses: number; tier: ArmorTier }) {
  return (
    <div className="relative w-[300px] h-[350px] mx-auto flex items-center justify-center">
      {/* Gallows SVG */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 350" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Base */}
        <rect x="20" y="330" width="160" height="15" fill="#3a1e08" />
        <rect x="20" y="325" width="160" height="5" fill="#5c3613" />
        {/* Pillar */}
        <rect x="50" y="50" width="15" height="280" fill="#3a1e08" />
        <rect x="50" y="50" width="5" height="280" fill="#5c3613" />
        {/* Beam */}
        <rect x="50" y="50" width="150" height="15" fill="#3a1e08" />
        <rect x="50" y="50" width="150" height="5" fill="#5c3613" />
        {/* Angle support */}
        <polygon points="50,100 65,100 115,50 100,50" fill="#3a1e08" />
        {/* Rope */}
        <rect x="185" y="65" width="4" height="40" fill="#b08d5b" />
      </svg>

      {/* Figure — anchored below the rope end */}
      <div
        className="absolute flex flex-col items-center"
        style={{ top: '105px', left: '187px', transform: 'translateX(-50%)' }}
      >
        {/* ── Helm (wrong guess 1) ── */}
        {wrongGuesses >= 1 && (
          <div className="w-[56px] h-[56px] relative z-20 animate-in fade-in zoom-in duration-300">
            <ArmorImg src={tier.images.helm} alt="Helm" className="w-full h-full object-contain" />
          </div>
        )}

        {/* ── Body (wrong guess 2) ── */}
        {wrongGuesses >= 2 && (
          <div className="w-[68px] h-[76px] relative z-10 -mt-1 animate-in fade-in zoom-in duration-300">
            <ArmorImg src={tier.images.body} alt="Body" className="w-full h-full object-contain" />
          </div>
        )}

        {/* ── Legs (wrong guess 3) ── */}
        {wrongGuesses >= 3 && (
          <div className="w-[60px] h-[72px] relative z-0 -mt-2 animate-in fade-in zoom-in duration-300">
            <ArmorImg src={tier.images.legs} alt="Legs" className="w-full h-full object-contain" />
          </div>
        )}

        {/* ── Glove — LEFT hand only (wrong guess 4) ── */}
        {wrongGuesses >= 4 && (
          <div
            className="absolute z-20 animate-in fade-in zoom-in duration-300"
            style={{ top: '110px', left: '-36px' }}
          >
            <ArmorImg
              src={tier.images.gloves}
              alt="Glove"
              className="w-[34px] h-[34px] object-contain"
              style={{ transform: 'scaleX(-1)' }}
            />
          </div>
        )}

        {/* ── Boot — single centered at bottom (wrong guess 5) ── */}
        {wrongGuesses >= 5 && (
          <div
            className="absolute z-10 animate-in fade-in zoom-in duration-300"
            style={{ top: '202px', left: '50%', transform: 'translateX(-50%)' }}
          >
            <ArmorImg
              src={tier.images.boots}
              alt="Boot"
              className="w-[36px] h-[30px] object-contain"
            />
          </div>
        )}

        {/* ── Weapon — right side (wrong guess 6) ── */}
        {wrongGuesses >= 6 && (
          <div
            className="absolute z-30 animate-in fade-in zoom-in duration-300"
            style={{ top: '72px', left: '44px', width: '58px', height: '110px' }}
          >
            <ArmorImg
              src={tier.images.weapon}
              alt="Weapon"
              className="w-full h-full object-contain"
              style={{ transform: 'rotate(-12deg)' }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
