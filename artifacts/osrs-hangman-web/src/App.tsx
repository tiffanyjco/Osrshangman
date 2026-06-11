import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState, useEffect, useRef } from "react";
import NotFound from "@/pages/not-found";
import { useGameState } from '@/hooks/useGameState';
import { HangmanFigure } from '@/components/HangmanFigure';
import { Keyboard } from '@/components/Keyboard';
import { LoginScreen } from '@/components/LoginScreen';
import { LeaderboardModal } from '@/components/LeaderboardModal';
import { AchievementModal } from '@/components/AchievementModal';
import { LevelUpModal } from '@/components/LevelUpModal';
import { Level99Modal } from '@/components/Level99Modal';
import { Settings } from '@/components/Settings';
import { HintBar } from '@/components/HintBar';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { getXPForLevel } from '@/data/xp';
import { playCorrect, playWrong, playLevelUp, playArmorAdd, playAchievement } from '@/lib/sound';
import { loadSettings, saveSettings, applyTheme, type AppSettings } from '@/lib/settings';

const queryClient = new QueryClient();
const W = "https://oldschool.runescape.wiki/w/Special:FilePath/";

function Game() {
  const { user, initialStats, initialAchievements, logout } = useAuth();
  const isLoggedIn = !!user;

  const {
    xp, coins, streak, bestStreak, perfects,
    currentWord, guessedLetters, forgivenLetters, removedLetters,
    wrongGuesses, status, level, tier, hint,
    earnedAchievements,
    levelUpData, show99Modal,
    guessLetter, nextWord,
    useBombHint, useMagnifyHint, useFreeTryHint,
    clearLevelUp, clearLevel99,
  } = useGameState(initialStats, initialAchievements, isLoggedIn);

  const [showLeaderboard, setShowLeaderboard]   = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);
  const [showSettings, setShowSettings]         = useState(false);
  const [settings, setSettings]                 = useState<AppSettings>({ volume: 0.5, theme: 'dark' });

  // Apply saved settings on mount
  useEffect(() => {
    const s = loadSettings();
    setSettings(s);
    applyTheme(s.theme);
  }, []);

  const handleSettingsUpdate = (s: AppSettings) => {
    setSettings(s);
  };

  const toggleTheme = () => {
    const newTheme = settings.theme === 'dark' ? 'light' : 'dark';
    const next = { ...settings, theme: newTheme } as AppSettings;
    setSettings(next);
    saveSettings(next);
    applyTheme(newTheme);
  };

  // Sound effects
  const prevWrong  = useRef(wrongGuesses);
  const prevStatus = useRef(status);
  const prevLevel  = useRef(level);
  const prevAch    = useRef(earnedAchievements.size);

  useEffect(() => {
    if (wrongGuesses > prevWrong.current) {
      playArmorAdd(settings.volume);
      setTimeout(() => playWrong(settings.volume), 120);
    }
    prevWrong.current = wrongGuesses;
  }, [wrongGuesses, settings.volume]);

  useEffect(() => {
    if (status === 'won' && prevStatus.current !== 'won') playCorrect(settings.volume);
    prevStatus.current = status;
  }, [status, settings.volume]);

  useEffect(() => {
    if (level > prevLevel.current) playLevelUp(settings.volume);
    prevLevel.current = level;
  }, [level, settings.volume]);

  useEffect(() => {
    if (earnedAchievements.size > prevAch.current) playAchievement(settings.volume);
    prevAch.current = earnedAchievements.size;
  }, [earnedAchievements.size, settings.volume]);

  const uniqueWordChars = new Set(
    currentWord.word.toUpperCase().split('').filter(c => c !== ' ')
  );

  const currentLevelXp = getXPForLevel(level);
  const nextLevelXp    = level < 99 ? getXPForLevel(level + 1) : getXPForLevel(99);
  const xpProgress     = level >= 99 ? 100
    : nextLevelXp > currentLevelXp
      ? Math.min(100, ((xp - currentLevelXp) / (nextLevelXp - currentLevelXp)) * 100)
      : 100;

  return (
    <div className="min-h-[100dvh] w-full flex flex-col items-center justify-center p-2 sm:p-4 py-6">
      <div className="w-full max-w-4xl osrs-panel p-1 shadow-2xl">

        {/* ── Top Bar ─────────────────────────────────────────────────────── */}
        <div className="bg-[#150d06] border border-[#3a1e08] p-2 sm:p-3 flex flex-wrap gap-2 sm:gap-3 items-center justify-between mb-4 sm:mb-6">

          {/* Left: Level + XP */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 flex items-center justify-center text-lg sm:text-xl font-bold shadow-[0_0_10px_rgba(0,0,0,0.5)] shrink-0"
              style={{ borderColor: tier.color, backgroundColor: '#000', color: tier.color }}
            >
              {level}
            </div>
            <div className="flex flex-col gap-0.5">
              <div className="text-[10px] sm:text-xs text-[#c8a96e] font-sans">
                <span className="text-[#ffd700]">{xp.toLocaleString()}</span>
                <span className="text-[#8b6914]"> / {nextLevelXp.toLocaleString()} XP</span>
              </div>
              <div className="w-28 sm:w-36 h-2.5 sm:h-3 bg-[#0d0a06] border border-[#3a1e08] relative overflow-hidden">
                <div
                  className="absolute top-0 left-0 bottom-0 transition-all duration-500"
                  style={{ width: `${xpProgress}%`, backgroundColor: tier.color }}
                />
              </div>
              <div className="text-[9px] text-[#8b6914] font-sans tracking-wide uppercase">{tier.name} Tier</div>
            </div>
          </div>

          {/* Centre: Stats */}
          <div className="flex items-center gap-3 sm:gap-4 font-sans">
            <div className="flex items-center gap-1">
              <img src={W + "Coins_100.png"} alt="coins" className="w-4 h-4 sm:w-5 sm:h-5 object-contain" onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} />
              <span className="text-[#ffd700] font-bold text-xs sm:text-sm">{coins.toLocaleString()}</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-[9px] sm:text-[10px] text-[#8b6914] uppercase leading-none">Streak</span>
              <span className="text-[#ff981f] font-bold text-sm">{streak}</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-[9px] sm:text-[10px] text-[#8b6914] uppercase leading-none">Best</span>
              <span className="text-[#ff981f] font-bold text-sm">{bestStreak}</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-[9px] sm:text-[10px] text-[#8b6914] uppercase leading-none">Perfect</span>
              <span className="text-[#3a8c3a] font-bold text-sm">{perfects}</span>
            </div>
          </div>

          {/* Right: Buttons */}
          <div className="flex items-center gap-1.5 flex-wrap justify-end">
            <button
              onClick={() => setShowLeaderboard(true)}
              className="px-2 sm:px-3 py-1.5 bg-[#2a1a08] border border-[#8b6914] text-[#c8a96e] text-[10px] sm:text-xs uppercase tracking-wider hover:bg-[#3a2a10] hover:text-[#ffd700] transition-colors font-bold"
            >
              Rankings
            </button>
            <button
              onClick={() => setShowAchievements(true)}
              className="px-2 sm:px-3 py-1.5 bg-[#2a1a08] border border-[#8b6914] text-[#c8a96e] text-[10px] sm:text-xs uppercase tracking-wider hover:bg-[#3a2a10] hover:text-[#ffd700] transition-colors font-bold"
            >
              Diary
            </button>
            {/* Theme quick-toggle */}
            <button
              onClick={toggleTheme}
              title={settings.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-8 h-8 flex items-center justify-center bg-[#2a1a08] border border-[#8b6914] text-base hover:bg-[#3a2a10] transition-colors"
            >
              {settings.theme === 'dark' ? '🌙' : '☀️'}
            </button>
            {/* Settings gear (relative container for popover) */}
            <div className="relative">
              <button
                onClick={() => setShowSettings(v => !v)}
                title="Settings"
                className="w-8 h-8 flex items-center justify-center bg-[#2a1a08] border border-[#8b6914] text-base hover:bg-[#3a2a10] transition-colors"
              >
                ⚙️
              </button>
              {showSettings && (
                <Settings
                  settings={settings}
                  onUpdate={handleSettingsUpdate}
                  onClose={() => setShowSettings(false)}
                />
              )}
            </div>
            {user && (
              <div className="flex items-center gap-1.5">
                <span className="text-[9px] sm:text-[10px] text-[#8b6914] font-sans hidden sm:block">{user.username}</span>
                <button
                  onClick={logout}
                  className="text-[9px] sm:text-[10px] text-[#3a1e08] hover:text-red-500 transition-colors font-sans"
                  title="Logout"
                >logout</button>
              </div>
            )}
          </div>
        </div>

        {/* ── Game Area ─────────────────────────────────────────────────────── */}
        <div className="flex flex-col md:flex-row gap-6 sm:gap-8 items-center md:items-start px-2 sm:px-4 pb-4">

          {/* Left: Figure + Controls */}
          <div className="flex-1 flex flex-col items-center w-full md:w-auto">
            <HangmanFigure wrongGuesses={wrongGuesses} tier={tier} />

            {/* Wrong guess dots */}
            <div className="mt-4 flex gap-2 sm:gap-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-[#8b6914] flex items-center justify-center transition-colors duration-300 ${i < wrongGuesses ? 'bg-[#1a0a0a]' : 'bg-[#2a1a08]'}`}
                >
                  {i < wrongGuesses && (
                    <div className="relative w-3 h-3 sm:w-4 sm:h-4 animate-in zoom-in fade-in duration-200">
                      <div className="w-full h-0.5 bg-red-600 transform rotate-45 absolute top-1/2 -translate-y-1/2 rounded-full" />
                      <div className="w-full h-0.5 bg-red-600 transform -rotate-45 absolute top-1/2 -translate-y-1/2 rounded-full" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Hint bar */}
            <div className="mt-4">
              <HintBar
                coins={coins}
                freeTryActive={hint.freeTry}
                onBomb={useBombHint}
                onMagnify={useMagnifyHint}
                onFreeTry={useFreeTryHint}
                disabled={status !== 'playing'}
              />
            </div>
          </div>

          {/* Right: Word + Keyboard */}
          <div className="flex-1 flex flex-col items-center w-full mt-2 md:mt-0">
            {/* Category badge */}
            <div className="mb-2 sm:mb-3">
              <span className="px-3 sm:px-4 py-1 sm:py-1.5 bg-[#2a1a08] border border-[#8b6914] text-[#ff981f] text-xs sm:text-sm uppercase font-bold tracking-widest rounded-sm">
                {currentWord.category}
              </span>
            </div>

            {/* Hint text */}
            <p className="text-[#c8a96e] text-center mb-6 sm:mb-10 min-h-[2.5rem] sm:min-h-[3rem] flex items-center italic text-xs sm:text-sm px-2">
              "{currentWord.hint}"
            </p>

            {/* Word display */}
            <div className="flex flex-wrap justify-center gap-x-4 sm:gap-x-6 gap-y-4 sm:gap-y-6 mb-8 sm:mb-16 min-h-[3rem] sm:min-h-[4rem]">
              {currentWord.word.toUpperCase().split(' ').map((wordPart, partIndex) => (
                <div key={partIndex} className="flex gap-1.5 sm:gap-2">
                  {wordPart.split('').map((char, charIndex) => {
                    const isRevealed    = guessedLetters.has(char) || status !== 'playing';
                    const isWrongReveal = status === 'lost' && !guessedLetters.has(char);
                    return (
                      <div
                        key={charIndex}
                        className="w-7 sm:w-10 h-9 sm:h-12 border-b-[3px] border-[#8b6914] flex items-end justify-center pb-0.5 sm:pb-1 text-xl sm:text-3xl font-bold"
                      >
                        {isRevealed && (
                          <span className={`animate-in slide-in-from-bottom-2 fade-in duration-200 ${isWrongReveal ? 'text-red-500' : 'text-[#ffd700]'}`}>
                            {char}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Keyboard or Result screen */}
            {status === 'playing' ? (
              <Keyboard
                guessedLetters={guessedLetters}
                forgivenLetters={forgivenLetters}
                wordChars={uniqueWordChars}
                onGuess={guessLetter}
                disabled={false}
                removedLetters={removedLetters}
              />
            ) : (
              <div className="flex flex-col items-center animate-in zoom-in slide-in-from-bottom-4 fade-in duration-500 mt-2 sm:mt-4 bg-[#150d06] border border-[#3a1e08] p-6 sm:p-8 w-full max-w-sm">
                <h2 className={`text-3xl sm:text-4xl font-bold mb-3 sm:mb-4 uppercase tracking-widest ${status === 'won' ? 'text-[#3a8c3a] drop-shadow-[0_0_8px_rgba(58,140,58,0.5)]' : 'text-red-600 drop-shadow-[0_0_8px_rgba(220,38,38,0.5)]'}`}>
                  {status === 'won' ? 'Word Found!' : 'Slain!'}
                </h2>
                {status === 'won' && (
                  <div className="flex items-center gap-2 mb-4 sm:mb-6">
                    <img src={W + "Coins_100.png"} alt="coins" className="w-4 h-4 sm:w-5 sm:h-5 object-contain" onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} />
                    <span className="text-[#ffd700] font-bold font-sans text-sm">
                      +{[50, 40, 30, 20, 15, 10][Math.min(wrongGuesses, 5)]} coins
                      {wrongGuesses === 0 && <span className="text-[#3a8c3a] ml-2">PERFECT!</span>}
                    </span>
                    <span className="text-[#8b6914] text-xs font-sans ml-1">+1 XP</span>
                  </div>
                )}
                {status === 'lost' && (
                  <div className="mb-4 text-center">
                    <div className="text-[#c8a96e] text-xs font-sans mb-1">The answer was:</div>
                    <div className="text-[#ffd700] font-bold font-sans">{currentWord.word}</div>
                  </div>
                )}
                <button onClick={nextWord} className="osrs-button px-8 sm:px-10 py-3 sm:py-4 text-lg sm:text-xl font-bold tracking-wider w-full shadow-lg">
                  Next Word
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Modals ──────────────────────────────────────────────────────────── */}
      <LeaderboardModal open={showLeaderboard} onClose={() => setShowLeaderboard(false)} currentUsername={user?.username} />
      <AchievementModal open={showAchievements} onClose={() => setShowAchievements(false)} earned={earnedAchievements} />
      {levelUpData && <LevelUpModal level={levelUpData.level} tier={levelUpData.tier} onClose={clearLevelUp} />}
      {show99Modal  && <Level99Modal onClose={clearLevel99} perfects={perfects} streak={bestStreak} />}
    </div>
  );
}

function AppContent() {
  const { user, isLoading } = useAuth();
  if (isLoading) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center">
        <div className="text-[#8b6914] text-sm font-sans">Loading...</div>
      </div>
    );
  }
  if (!user) return <LoginScreen />;
  return <Game />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={AppContent} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
