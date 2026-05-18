import React, { useState, useEffect } from 'react';
import { getLeaderboard, type LeaderboardEntry } from '@/lib/api';
import { getArmorTierByLevel } from '@/data/armorTiers';

interface Props {
  open: boolean;
  onClose: () => void;
  currentUsername?: string;
}

export function LeaderboardModal({ open, onClose, currentUsername }: Props) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    setLoading(true);
    getLeaderboard()
      .then(setEntries)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70" onClick={onClose}>
      <div className="w-full max-w-lg osrs-panel p-1 shadow-2xl animate-in zoom-in fade-in duration-200" onClick={e => e.stopPropagation()}>
        <div className="bg-[#150d06] border border-[#3a1e08]">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-[#3a1e08]">
            <div className="text-[#ffd700] uppercase tracking-widest font-bold text-sm">Hiscores</div>
            <button onClick={onClose} className="text-[#8b6914] hover:text-[#c8a96e] text-lg leading-none">✕</button>
          </div>

          {/* Column headers */}
          <div className="grid grid-cols-[32px_1fr_56px_56px_56px_56px] gap-1 px-4 py-2 text-[10px] text-[#8b6914] uppercase tracking-wider border-b border-[#3a1e08] font-sans">
            <div>#</div>
            <div>Player</div>
            <div className="text-right">Lvl</div>
            <div className="text-right">Streak</div>
            <div className="text-right">Perfect</div>
            <div className="text-right">Coins</div>
          </div>

          {/* Rows */}
          <div className="max-h-[380px] overflow-y-auto">
            {loading && (
              <div className="text-[#8b6914] text-center py-8 text-sm font-sans">Loading...</div>
            )}
            {!loading && entries.length === 0 && (
              <div className="text-[#8b6914] text-center py-8 text-sm font-sans">No players yet. Be the first!</div>
            )}
            {!loading && entries.map(entry => {
              const tier = getArmorTierByLevel(entry.level);
              const isMe = entry.username === currentUsername;
              return (
                <div
                  key={entry.rank}
                  className={`grid grid-cols-[32px_1fr_56px_56px_56px_56px] gap-1 px-4 py-2 font-sans text-sm border-b border-[#1a0e04] hover:bg-[#1c1208] transition-colors ${isMe ? 'bg-[#1c1208]' : ''}`}
                >
                  <div className={`text-xs ${entry.rank <= 3 ? 'text-[#ffd700]' : 'text-[#8b6914]'} self-center`}>
                    {entry.rank <= 3 ? ['🥇','🥈','🥉'][entry.rank - 1] : entry.rank}
                  </div>
                  <div className={`self-center ${isMe ? 'text-[#ffd700] font-bold' : 'text-[#c8a96e]'} truncate`}>
                    {entry.username}{isMe && <span className="text-[#8b6914] text-xs ml-1">(you)</span>}
                  </div>
                  <div className="text-right self-center font-bold" style={{ color: tier.color }}>{entry.level}</div>
                  <div className="text-right self-center text-[#ff981f]">{entry.bestStreak}</div>
                  <div className="text-right self-center text-[#3a8c3a]">{entry.perfects}</div>
                  <div className="text-right self-center text-[#ffd700] text-xs">{entry.coins.toLocaleString()}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
