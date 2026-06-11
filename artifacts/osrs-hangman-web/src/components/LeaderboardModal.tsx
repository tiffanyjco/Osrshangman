import React, { useState, useEffect } from 'react';
import { getApiUrl } from '@/lib/utils';
import { getArmorTierByLevel } from '@/data/armorTiers';

interface Player {
  rank: number;
  username: string;
  level: number;
  xp: number;
  streak: number;
  bestStreak: number;
  perfects: number;
  coins: number;
  achievementsCount: number;
}

type Tab = 'level' | 'streaks' | 'perfects' | 'diary' | 'coins';

const TABS: { key: Tab; label: string }[] = [
  { key: 'level',    label: 'Level'    },
  { key: 'streaks',  label: 'Streaks'  },
  { key: 'perfects', label: 'Perfects' },
  { key: 'diary',    label: 'Diary'    },
  { key: 'coins',    label: 'Coins'    },
];

function sortFor(tab: Tab) {
  return (a: Player, b: Player) => {
    switch (tab) {
      case 'level':    return b.xp - a.xp;
      case 'streaks':  return b.bestStreak - a.bestStreak;
      case 'perfects': return b.perfects - a.perfects;
      case 'diary':    return b.achievementsCount - a.achievementsCount;
      case 'coins':    return b.coins - a.coins;
    }
  };
}

function valueFor(tab: Tab, p: Player): React.ReactNode {
  switch (tab) {
    case 'level':    return <><span style={{ color: getArmorTierByLevel(p.level).color }}>Lv {p.level}</span> <span className="text-[#8b6914]">{p.xp.toLocaleString()} XP</span></>;
    case 'streaks':  return `Best: ${p.bestStreak}`;
    case 'perfects': return `${p.perfects.toLocaleString()}`;
    case 'diary':    return `${p.achievementsCount} tasks`;
    case 'coins':    return `${p.coins.toLocaleString()} gp`;
  }
}

interface Props {
  open: boolean;
  onClose: () => void;
  currentUsername?: string;
}

export function LeaderboardModal({ open, onClose, currentUsername }: Props) {
  const [data, setData] = useState<Player[]>([]);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<Tab>('level');

  useEffect(() => {
    if (!open) return;
    setLoading(true);
    const token = localStorage.getItem('osrs_token');
    const headers: Record<string, string> = {};
    if (token) headers['Authorization'] = `Bearer ${token}`;
    fetch(getApiUrl('/api/leaderboard'), { headers })
      .then(r => r.json())
      .then(d => { setData(Array.isArray(d) ? d : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [open]);

  if (!open) return null;

  const sorted = [...data].sort(sortFor(tab)).slice(0, 30).map((p, i) => ({ ...p, rank: i + 1 }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 animate-in fade-in duration-200" onClick={onClose}>
      <div className="w-full max-w-lg osrs-panel p-0.5 shadow-2xl max-h-[90dvh] flex flex-col animate-in zoom-in duration-200" onClick={e => e.stopPropagation()}>
        <div className="bg-[#150d06] border border-[#3a1e08] flex flex-col overflow-hidden">

          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#3a1e08] shrink-0">
            <h2 className="text-[#ffd700] uppercase tracking-widest font-bold text-sm osrs-header-decorator">Rankings</h2>
            <button onClick={onClose} className="text-[#8b6914] hover:text-[#ffd700] text-xl leading-none transition-colors">✕</button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-[#3a1e08] shrink-0 overflow-x-auto">
            {TABS.map(t => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`flex-1 min-w-[56px] px-1 py-2.5 text-[10px] sm:text-[11px] uppercase tracking-wide transition-colors whitespace-nowrap font-bold border-b-2 ${
                  tab === t.key
                    ? 'text-[#ffd700] bg-[#1c1208] border-[#ffd700]'
                    : 'text-[#8b6914] border-transparent hover:text-[#c8a96e] hover:bg-[#1a1208]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="overflow-y-auto flex-1">
            {loading ? (
              <div className="p-8 text-center text-[#8b6914] font-sans text-sm">Loading...</div>
            ) : sorted.length === 0 ? (
              <div className="p-8 text-center text-[#8b6914] font-sans text-sm">No players yet. Be the first!</div>
            ) : (
              <table className="w-full font-sans">
                <thead className="sticky top-0 bg-[#0d0a06]">
                  <tr className="border-b border-[#3a1e08] text-[9px] text-[#8b6914] uppercase tracking-wider">
                    <th className="text-left py-2 px-3 w-8">#</th>
                    <th className="text-left py-2 px-3">Player</th>
                    <th className="text-right py-2 px-4">{TABS.find(t => t.key === tab)?.label}</th>
                  </tr>
                </thead>
                <tbody>
                  {sorted.map((p, i) => {
                    const isMe = p.username === currentUsername;
                    return (
                      <tr key={p.username}
                        className={`border-b border-[#1a0e04] transition-colors text-sm ${isMe ? 'bg-[#1c1208]' : 'hover:bg-[#150d06]'}`}
                      >
                        <td className="py-2 px-3">
                          <span className={`font-bold text-xs ${i === 0 ? 'text-[#ffd700]' : i === 1 ? 'text-[#c0c0c0]' : i === 2 ? 'text-[#cd7f32]' : 'text-[#8b6914]'}`}>
                            {i < 3 ? ['🥇','🥈','🥉'][i] : p.rank}
                          </span>
                        </td>
                        <td className="py-2 px-3">
                          <span className={isMe ? 'text-[#ffd700] font-bold' : 'text-[#c8a96e]'}>
                            {p.username}
                          </span>
                          {isMe && <span className="text-[#8b6914] text-[9px] ml-1">(you)</span>}
                        </td>
                        <td className="py-2 px-4 text-right text-[#ff981f]">{valueFor(tab, p)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>

          <div className="px-4 py-1.5 border-t border-[#3a1e08] text-[9px] text-[#8b6914] font-sans text-right shrink-0">
            Top 30 players shown
          </div>
        </div>
      </div>
    </div>
  );
}
