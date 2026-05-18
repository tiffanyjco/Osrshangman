import React from 'react';
import { ACHIEVEMENTS } from '@/data/achievements';

interface Props {
  open: boolean;
  onClose: () => void;
  earned: Set<string>;
}

export function AchievementModal({ open, onClose, earned }: Props) {
  if (!open) return null;

  const earnedCount = ACHIEVEMENTS.filter(a => earned.has(a.key)).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70" onClick={onClose}>
      <div className="w-full max-w-lg osrs-panel p-1 shadow-2xl animate-in zoom-in fade-in duration-200" onClick={e => e.stopPropagation()}>
        <div className="bg-[#150d06] border border-[#3a1e08]">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-[#3a1e08]">
            <div className="flex items-center gap-3">
              <div className="text-[#ffd700] uppercase tracking-widest font-bold text-sm">Achievement Diary</div>
              <div className="text-xs text-[#8b6914] font-sans">{earnedCount}/{ACHIEVEMENTS.length}</div>
            </div>
            <button onClick={onClose} className="text-[#8b6914] hover:text-[#c8a96e] text-lg leading-none">✕</button>
          </div>

          {/* Progress bar */}
          <div className="px-5 py-2 border-b border-[#3a1e08]">
            <div className="w-full h-2 bg-[#0d0a06] border border-[#3a1e08]">
              <div
                className="h-full bg-[#ffd700] transition-all duration-500"
                style={{ width: `${(earnedCount / ACHIEVEMENTS.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Achievement list */}
          <div className="max-h-[400px] overflow-y-auto">
            {ACHIEVEMENTS.map(ach => {
              const isEarned = earned.has(ach.key);
              return (
                <div
                  key={ach.key}
                  className={`flex items-center gap-3 px-4 py-3 border-b border-[#1a0e04] hover:bg-[#1c1208] transition-colors ${!isEarned ? 'opacity-40' : ''}`}
                >
                  <div className="w-8 h-8 flex-shrink-0 relative">
                    <img
                      src={ach.icon}
                      alt={ach.name}
                      className="w-full h-full object-contain"
                      style={{ filter: isEarned ? 'none' : 'grayscale(1)' }}
                      onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                    />
                    {!isEarned && (
                      <div className="absolute inset-0 flex items-center justify-center text-[#3a1e08] text-lg">?</div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className={`text-sm font-bold ${isEarned ? 'text-[#ffd700]' : 'text-[#8b6914]'}`}>{ach.name}</div>
                    <div className="text-xs text-[#8b6914] font-sans truncate">{ach.description}</div>
                  </div>
                  {isEarned && (
                    <div className="text-[#3a8c3a] text-lg flex-shrink-0">✓</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
