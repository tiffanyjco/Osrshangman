import React from 'react';

const W = "https://oldschool.runescape.wiki/w/Special:FilePath/";

interface HintBarProps {
  coins: number;
  freeTryActive: boolean;
  onBomb: () => void;
  onMagnify: () => void;
  onFreeTry: () => void;
  disabled: boolean;
}

interface HintButtonProps {
  icon: string;
  label: string;
  cost: number;
  coins: number;
  active?: boolean;
  onClick: () => void;
  disabled: boolean;
}

function HintButton({ icon, label, cost, coins, active, onClick, disabled }: HintButtonProps) {
  const canAfford = coins >= cost;
  return (
    <button
      onClick={onClick}
      disabled={disabled || !canAfford || !!active}
      title={`${label} — ${cost} coins`}
      className={[
        'flex flex-col items-center gap-0.5 px-3 py-2 border transition-all duration-150 select-none',
        active
          ? 'border-[#3a8c3a] bg-[#0d1f0d] shadow-[0_0_8px_rgba(58,140,58,0.4)]'
          : canAfford && !disabled
            ? 'border-[#3a1e08] bg-[#150d06] hover:border-[#8b6914] hover:bg-[#1c1208] active:scale-95 cursor-pointer'
            : 'border-[#1a0e04] bg-[#0d0a06] opacity-40 cursor-not-allowed',
      ].join(' ')}
    >
      <div className="w-7 h-7 relative flex items-center justify-center">
        <img
          src={icon} alt={label}
          className="w-full h-full object-contain"
          onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
        />
      </div>
      <div className="text-[9px] text-[#8b6914] uppercase tracking-wide font-sans leading-none">{label}</div>
      <div className={`text-[9px] font-bold font-sans leading-none ${canAfford ? 'text-[#ffd700]' : 'text-red-600'}`}>{cost}g</div>
    </button>
  );
}

export function HintBar({ coins, freeTryActive, onBomb, onMagnify, onFreeTry, disabled }: HintBarProps) {
  return (
    <div className="flex items-center justify-center gap-2">
      {/* Bomb: Fire Rune icon */}
      <HintButton
        icon={W + "Fire_rune.png"}
        label="Bomb"
        cost={25}
        coins={coins}
        onClick={onBomb}
        disabled={disabled}
      />
      {/* Reveal: Monster Examine spell icon */}
      <HintButton
        icon={W + "Monster_Examine.png"}
        label="Inspect"
        cost={20}
        coins={coins}
        onClick={onMagnify}
        disabled={disabled}
      />
      {/* Free Try: Ring of Life */}
      <HintButton
        icon={W + "Ring_of_life.png"}
        label="Free Try"
        cost={30}
        coins={coins}
        active={freeTryActive}
        onClick={onFreeTry}
        disabled={disabled}
      />
    </div>
  );
}
