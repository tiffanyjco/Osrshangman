import React, { useEffect, useRef } from 'react';
import { AppSettings, saveSettings, applyTheme } from '@/lib/settings';

interface Props {
  settings: AppSettings;
  onUpdate: (s: AppSettings) => void;
  onClose: () => void;
}

export function Settings({ settings, onUpdate, onClose }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [onClose]);

  const update = (patch: Partial<AppSettings>) => {
    const next = { ...settings, ...patch };
    onUpdate(next);
    saveSettings(next);
    if (patch.theme) applyTheme(patch.theme);
  };

  return (
    <div ref={ref} className="absolute top-full right-0 mt-1 z-40 osrs-panel p-0.5 w-56 shadow-2xl animate-in fade-in zoom-in duration-150 origin-top-right">
      <div className="bg-[#150d06] border border-[#3a1e08] p-4 flex flex-col gap-4">

        {/* Theme */}
        <div>
          <div className="text-[10px] text-[#8b6914] uppercase tracking-wider mb-2 font-sans">Theme</div>
          <div className="flex gap-2">
            {(['dark', 'light'] as const).map(t => (
              <button
                key={t}
                onClick={() => update({ theme: t })}
                className={`flex-1 py-1.5 text-xs uppercase tracking-wide font-bold border transition-colors ${settings.theme === t ? 'border-[#8b6914] bg-[#2a1a08] text-[#ffd700]' : 'border-[#3a1e08] bg-[#0d0a06] text-[#8b6914] hover:text-[#c8a96e]'}`}
              >
                {t === 'dark' ? '🌙 Dark' : '☀️ Light'}
              </button>
            ))}
          </div>
        </div>

        {/* Volume */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="text-[10px] text-[#8b6914] uppercase tracking-wider font-sans">Volume</div>
            <div className="text-xs text-[#c8a96e] font-sans">{Math.round(settings.volume * 100)}%</div>
          </div>
          <input
            type="range" min={0} max={1} step={0.05}
            value={settings.volume}
            onChange={e => update({ volume: parseFloat(e.target.value) })}
            className="w-full h-2 rounded-none appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #8b6914 0%, #8b6914 ${settings.volume * 100}%, #3a1e08 ${settings.volume * 100}%, #3a1e08 100%)`
            }}
          />
        </div>
      </div>
    </div>
  );
}
