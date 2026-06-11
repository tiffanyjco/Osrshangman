import React from 'react';

interface Props {
  stats: {
    xp: number;
    totalWords: number;
    perfects: number;
    bestStreak: number;
    coins: number;
    hintsUsed: number;
    achievements: number;
  };
  onClose: () => void;
}

const W = "https://oldschool.runescape.wiki/w/Special:FilePath/";

export function Level99Modal({ stats, onClose }: Props) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/85 animate-in fade-in duration-500">
      <div className="w-full max-w-md osrs-panel p-1 shadow-2xl animate-in zoom-in duration-500">
        <div className="bg-[#150d06] border border-[#3a1e08] p-6">

          {/* Header */}
          <div className="text-center mb-5">
            <div className="flex justify-center mb-2">
              <img
                src={W + "Max_cape.png"} alt="Max Cape"
                className="w-14 h-14 object-contain animate-in zoom-in duration-700"
                onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
              />
            </div>
            <div className="text-3xl font-bold text-[#ffd700] tracking-widest mb-1">Level 99!</div>
            <div className="text-[#c8a96e] uppercase tracking-wider text-sm">You have mastered OSRS Hangman</div>
            <div className="mt-2 h-px bg-gradient-to-r from-transparent via-[#8b6914] to-transparent" />
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-3 mb-5 font-sans">
            {[
              { label: 'Total XP', value: stats.xp.toLocaleString(), color: '#ffd700' },
              { label: 'Words Answered', value: stats.totalWords.toLocaleString(), color: '#c8a96e' },
              { label: 'Perfect Words', value: stats.perfects.toLocaleString(), color: '#3a8c3a' },
              { label: 'Best Streak', value: stats.bestStreak.toLocaleString(), color: '#ff981f' },
              { label: 'Coins Earned', value: stats.coins.toLocaleString(), color: '#ffd700' },
              { label: 'Hints Used', value: stats.hintsUsed.toLocaleString(), color: stats.hintsUsed === 0 ? '#3a8c3a' : '#c8a96e' },
              { label: 'Achievements', value: stats.achievements.toLocaleString(), color: '#ff981f' },
              { label: 'Ironman?', value: stats.hintsUsed === 0 ? 'YES! ⚔️' : 'No', color: stats.hintsUsed === 0 ? '#ffd700' : '#8b6914' },
            ].map(({ label, value, color }) => (
              <div key={label} className="bg-[#0d0a06] border border-[#3a1e08] p-3 text-center">
                <div className="text-[10px] text-[#8b6914] uppercase tracking-wider leading-none mb-1">{label}</div>
                <div className="font-bold text-lg leading-none" style={{ color }}>{value}</div>
              </div>
            ))}
          </div>

          {stats.hintsUsed === 0 && (
            <div className="bg-[#1c1208] border border-[#ffd700] p-3 mb-5 text-center animate-in fade-in duration-700">
              <div className="text-[#ffd700] font-bold text-sm">⚔️ Ironman Achieved!</div>
              <div className="text-[#8b6914] text-xs font-sans mt-1">You reached level 99 without using a single hint.</div>
            </div>
          )}

          <button onClick={onClose} className="osrs-button px-8 py-3 text-base font-bold tracking-widest w-full">
            Keep Playing
          </button>
        </div>
      </div>
    </div>
  );
}
