import React from 'react';
import { ArmorTier } from '@/data/armorTiers';

interface Props {
  level: number;
  tier: ArmorTier;
  onContinue: () => void;
}

const W = "https://oldschool.runescape.wiki/w/Special:FilePath/";

export function LevelUpModal({ level, tier, onContinue }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 animate-in fade-in duration-300">
      <div className="w-full max-w-sm osrs-panel p-1 shadow-2xl animate-in zoom-in duration-400">
        <div className="bg-[#150d06] border border-[#3a1e08] p-8 flex flex-col items-center text-center">

          {/* Stars burst */}
          <div className="text-3xl mb-3 animate-in zoom-in duration-500">✨</div>

          <div className="text-sm text-[#8b6914] uppercase tracking-widest mb-1 font-sans">Congratulations!</div>

          <div className="text-4xl font-bold mb-2 animate-in slide-in-from-bottom-3 duration-500" style={{ color: tier.color }}>
            Level {level}!
          </div>

          <div className="text-[#c8a96e] text-lg mb-4 uppercase tracking-wide">
            {tier.name} Tier
          </div>

          {/* Armor preview */}
          <div className="flex gap-2 mb-6 justify-center items-center">
            {[tier.images.helm, tier.images.body, tier.images.legs].map((src, i) => (
              <div key={i} className="w-10 h-10 flex items-center justify-center">
                <img
                  src={src} alt=""
                  className="w-full h-full object-contain animate-in zoom-in duration-500"
                  style={{ animationDelay: `${i * 100}ms` }}
                  onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                />
              </div>
            ))}
          </div>

          {level === 99 ? (
            <div className="text-[#ffd700] text-sm mb-4 font-sans">You've reached the maximum level!</div>
          ) : (
            <div className="text-[#8b6914] text-xs mb-4 font-sans">
              Next level: {level + 1}
            </div>
          )}

          <button
            onClick={onContinue}
            className="osrs-button px-10 py-3 text-base font-bold tracking-widest w-full"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
