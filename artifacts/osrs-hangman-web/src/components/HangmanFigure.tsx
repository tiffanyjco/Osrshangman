import React, { useEffect, useRef } from 'react';
import { ArmorTier } from '@/data/armorTiers';

interface Props {
  wrongGuesses: number;
  tier: ArmorTier;
}

function ArmorImg({ src, alt, className, style }: { src: string; alt: string; className?: string; style?: React.CSSProperties }) {
  return (
    <img
      src={src} alt={alt}
      className={className}
      style={style}
      onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
    />
  );
}

// Piece wrapper that shakes when first mounted
function Piece({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.add('armor-shake');
    const t = setTimeout(() => el.classList.remove('armor-shake'), 650);
    return () => clearTimeout(t);
  }, []);
  return <div ref={ref} className={className} style={style}>{children}</div>;
}

export function HangmanFigure({ wrongGuesses, tier }: Props) {
  return (
    <div className="relative w-[280px] sm:w-[300px] h-[340px] sm:h-[360px] mx-auto flex items-center justify-center">
      {/* Gallows */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 360" fill="none">
        <rect x="20" y="340" width="160" height="14" fill="#3a1e08" />
        <rect x="20" y="336" width="160" height="4" fill="#5c3613" />
        <rect x="50" y="54" width="14" height="284" fill="#3a1e08" />
        <rect x="50" y="54" width="4" height="284" fill="#5c3613" />
        <rect x="50" y="54" width="148" height="14" fill="#3a1e08" />
        <rect x="50" y="54" width="148" height="4" fill="#5c3613" />
        <polygon points="50,104 64,104 114,54 100,54" fill="#3a1e08" />
        <rect x="184" y="68" width="4" height="40" fill="#b08d5b" />
      </svg>

      {/* Figure anchored below rope */}
      <div className="absolute flex flex-col items-center" style={{ top: '108px', left: '186px', transform: 'translateX(-50%)' }}>

        {wrongGuesses >= 1 && (
          <Piece className="w-[56px] h-[56px] relative z-20 animate-in fade-in zoom-in duration-300">
            <ArmorImg src={tier.images.helm} alt="Helm" className="w-full h-full object-contain" />
          </Piece>
        )}

        {wrongGuesses >= 2 && (
          <Piece className="w-[68px] h-[76px] relative z-10 -mt-1 animate-in fade-in zoom-in duration-300">
            <ArmorImg src={tier.images.body} alt="Body" className="w-full h-full object-contain" />
          </Piece>
        )}

        {wrongGuesses >= 3 && (
          <Piece className="w-[60px] h-[72px] relative z-0 -mt-2 animate-in fade-in zoom-in duration-300">
            <ArmorImg src={tier.images.legs} alt="Legs" className="w-full h-full object-contain" />
          </Piece>
        )}

        {wrongGuesses >= 4 && (
          <Piece
            className="absolute z-20 animate-in fade-in zoom-in duration-300"
            style={{ top: '110px', left: '-36px' }}
          >
            <ArmorImg src={tier.images.gloves} alt="Glove" className="w-[34px] h-[34px] object-contain" style={{ transform: 'scaleX(-1)' }} />
          </Piece>
        )}

        {wrongGuesses >= 5 && (
          <Piece
            className="absolute z-10 animate-in fade-in zoom-in duration-300"
            style={{ top: '204px', left: '50%', transform: 'translateX(-50%)' }}
          >
            <ArmorImg src={tier.images.boots} alt="Boot" className="w-[36px] h-[30px] object-contain" />
          </Piece>
        )}

        {wrongGuesses >= 6 && (
          <Piece
            className="absolute z-30 animate-in fade-in zoom-in duration-300"
            style={{ top: '72px', left: '44px', width: '58px', height: '110px' }}
          >
            <ArmorImg src={tier.images.weapon} alt="Weapon" className="w-full h-full object-contain" style={{ transform: 'rotate(-12deg)' }} />
          </Piece>
        )}
      </div>
    </div>
  );
}
