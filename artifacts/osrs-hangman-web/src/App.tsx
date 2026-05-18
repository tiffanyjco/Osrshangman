import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState } from "react";
import NotFound from "@/pages/not-found";
import { useGameState } from '@/hooks/useGameState';
import { HangmanFigure } from '@/components/HangmanFigure';
import { Keyboard } from '@/components/Keyboard';
import { LoginScreen } from '@/components/LoginScreen';
import { LeaderboardModal } from '@/components/LeaderboardModal';
import { AchievementModal } from '@/components/AchievementModal';
import { HintBar } from '@/components/HintBar';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { getXPForLevel } from '@/data/xp';

const queryClient = new QueryClient();

const W = "https://oldschool.runescape.wiki/w/Special:FilePath/";

function Game() {
  const { user, initialStats, initialAchievements, logout } = useAuth();
  const isLoggedIn = !!user;

  const {
    xp, coins, streak, bestStreak, perfects,
    currentWord, guessedLetters, removedLetters,
    wrongGuesses, status, level, tier, hint,
    earnedAchievements,
    guessLetter, nextWord,
    useBombHint, useMagnifyHint, useFreeTryHint,
  } = useGameState(initialStats, initialAchievements, isLoggedIn);

  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);

  const wordChars = currentWord.word.toUpperCase().split('').filter(c => c !== ' ');
  const uniqueWordChars = new Set(wordChars);

  const currentLevelXp = getXPForLevel(level);
  const nextLevelXp = getXPForLevel(level + 1);
  const xpProgress = nextLevelXp > currentLevelXp ? ((xp - currentLevelXp) / (nextLevelXp - currentLevelXp)) * 100 : 100;

  return (
    <div className="min-h-[100dvh] w-full flex flex-col items-center justify-center p-4 py-8">
      <div className="w-full max-w-4xl osrs-panel p-1 shadow-2xl">

        {/* ── Top Bar ── */}
        <div className="bg-[#150d06] border border-[#3a1e08] p-3 flex flex-wrap gap-3 items-center justify-between mb-6">
          {/* Left: Level + XP */}
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-full border-2 flex items-center justify-center text-xl font-bold shadow-[0_0_10px_rgba(0,0,0,0.5)]"
              style={{ borderColor: tier.color, backgroundColor: '#000', color: tier.color }}
            >
              {level}
            </div>
            <div className="flex flex-col">
              <div className="text-xs text-[#c8a96e] mb-1 font-sans">
                XP: <span className="text-[#ffd700]">{xp.toLocaleString()}</span> / {nextLevelXp.toLocaleString()}
              </div>
              <div className="w-36 h-3 bg-[#0d0a06] border border-[#3a1e08] relative">
                <div className="absolute top-0 left-0 bottom-0 transition-all duration-500" style={{ width: `${xpProgress}%`, backgroundColor: tier.color }} />
              </div>
            </div>
          </div>

          {/* Centre: Coins + Streak + Perfects */}
          <div className="flex items-center gap-4 font-sans">
            <div className="flex items-center gap-1.5">
              <img src={W + "Coins_100.png"} alt="coins" className="w-5 h-5 object-contain" onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} />
              <span className="text-[#ffd700] font-bold text-sm">{coins.toLocaleString()}</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-[10px] text-[#8b6914] uppercase leading-none">Streak</span>
              <span className="text-[#ff981f] font-bold">{streak}</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-[10px] text-[#8b6914] uppercase leading-none">Best</span>
              <span className="text-[#ff981f] font-bold">{bestStreak}</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-[10px] text-[#8b6914] uppercase leading-none">Perfects</span>
              <span className="text-[#3a8c3a] font-bold">{perfects}</span>
            </div>
          </div>

          {/* Right: Buttons + User */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowLeaderboard(true)}
              className="px-3 py-1.5 bg-[#2a1a08] border border-[#8b6914] text-[#c8a96e] text-xs uppercase tracking-wider hover:bg-[#3a2a10] hover:text-[#ffd700] transition-colors font-bold"
            >
              Hiscores
            </button>
            <button
              onClick={() => setShowAchievements(true)}
              className="px-3 py-1.5 bg-[#2a1a08] border border-[#8b6914] text-[#c8a96e] text-xs uppercase tracking-wider hover:bg-[#3a2a10] hover:text-[#ffd700] transition-colors font-bold"
            >
              Diary
            </button>
            {user && (
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-[#8b6914] font-sans">{user.username}</span>
                <button
                  onClick={logout}
                  className="text-[10px] text-[#3a1e08] hover:text-red-500 transition-colors font-sans"
                  title="Logout"
                >logout</button>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start p-4 mb-4">
          {/* ── Left: Figure ── */}
          <div className="flex-1 flex flex-col items-center">
            <div className="osrs-header-decorator text-center text-xl text-[#ffd700] mb-4 uppercase tracking-widest font-bold">
              {tier.name} Tier
            </div>

            <HangmanFigure wrongGuesses={wrongGuesses} tier={tier} />

            {/* Wrong guess dots */}
            <div className="mt-6 flex gap-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className={`w-6 h-6 rounded-full border-2 border-[#8b6914] flex items-center justify-center transition-colors duration-300 ${i < wrongGuesses ? 'bg-[#1a0a0a]' : 'bg-[#2a1a08]'}`}>
                  {i < wrongGuesses && (
                    <div className="relative w-4 h-4 animate-in zoom-in fade-in duration-200">
                      <div className="w-full h-0.5 bg-red-600 transform rotate-45 absolute top-1/2 -translate-y-1/2 rounded-full" />
                      <div className="w-full h-0.5 bg-red-600 transform -rotate-45 absolute top-1/2 -translate-y-1/2 rounded-full" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Hint bar */}
            <div className="mt-5">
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

          {/* ── Right: Game Area ── */}
          <div className="flex-1 flex flex-col items-center w-full mt-4 md:mt-0">
            <div className="mb-3">
              <span className="px-4 py-1.5 bg-[#2a1a08] border border-[#8b6914] text-[#ff981f] text-sm uppercase font-bold tracking-widest rounded-sm shadow-inner">
                {currentWord.category}
              </span>
            </div>
            <p className="text-[#c8a96e] text-center mb-10 min-h-[3rem] flex items-center italic">
              "{currentWord.hint}"
            </p>

            {/* Word display */}
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-6 mb-16 min-h-[4rem]">
              {currentWord.word.toUpperCase().split(' ').map((wordPart, partIndex) => (
                <div key={partIndex} className="flex gap-2">
                  {wordPart.split('').map((char, charIndex) => {
                    const isRevealed = guessedLetters.has(char) || status !== 'playing';
                    const isWrongReveal = status === 'lost' && !guessedLetters.has(char);
                    return (
                      <div key={charIndex} className="w-10 h-12 border-b-[3px] border-[#8b6914] flex items-end justify-center pb-1 text-3xl font-bold">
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

            {/* Keyboard or Result */}
            {status === 'playing' ? (
              <Keyboard
                guessedLetters={guessedLetters}
                wordChars={uniqueWordChars}
                onGuess={guessLetter}
                disabled={false}
                removedLetters={removedLetters}
              />
            ) : (
              <div className="flex flex-col items-center animate-in zoom-in slide-in-from-bottom-4 fade-in duration-500 mt-4 bg-[#150d06] border border-[#3a1e08] p-8 w-full max-w-sm">
                <h2 className={`text-4xl font-bold mb-4 uppercase tracking-widest ${status === 'won' ? 'text-[#3a8c3a] drop-shadow-[0_0_8px_rgba(58,140,58,0.5)]' : 'text-red-600 drop-shadow-[0_0_8px_rgba(220,38,38,0.5)]'}`}>
                  {status === 'won' ? 'Word Found!' : 'Slain!'}
                </h2>
                {status === 'won' && (
                  <div className="flex items-center gap-2 mb-6">
                    <img src={W + "Coins_100.png"} alt="coins" className="w-5 h-5 object-contain" onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} />
                    <span className="text-[#ffd700] font-bold font-sans">
                      +{[50,40,30,20,15,10][Math.min(wrongGuesses,5)]} coins
                      {wrongGuesses === 0 && <span className="text-[#3a8c3a] ml-2">PERFECT!</span>}
                    </span>
                  </div>
                )}
                <button onClick={nextWord} className="osrs-button px-10 py-4 text-xl font-bold tracking-wider w-full shadow-lg">
                  Next Word
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <LeaderboardModal open={showLeaderboard} onClose={() => setShowLeaderboard(false)} currentUsername={user?.username} />
      <AchievementModal open={showAchievements} onClose={() => setShowAchievements(false)} earned={earnedAchievements} />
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
