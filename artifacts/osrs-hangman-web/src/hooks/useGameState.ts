import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { WORD_LIST } from '@/data/words';
import { getLevelFromXP, getXPForLevel } from '@/data/xp';
import { getArmorTierByLevel } from '@/data/armorTiers';
import { checkNewAchievements, type Achievement } from '@/data/achievements';
import { useToast } from '@/hooks/use-toast';
import { syncStats, syncAchievements } from '@/lib/api';
import type { PlayerStatsResponse } from '@/lib/api';

const STORAGE_KEY = 'osrs_hangman_v3';

export interface HintState {
  freeTry: boolean;
}

function getRandomWord(exclude?: string) {
  let word;
  do { word = WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)]; }
  while (word.word === exclude);
  return word;
}

function coinsForWin(wrongCount: number): number {
  const table = [50, 40, 30, 20, 15, 10];
  return table[Math.min(wrongCount, 5)] ?? 0;
}

interface GameStorageState {
  xp: number;
  coins: number;
  streak: number;
  bestStreak: number;
  perfects: number;
  totalWords: number;
  hintsUsed: number;
  noHintWins: number;
  earnedAchievements: string[];
}

export function useGameState(initialStats: PlayerStatsResponse | null, initialAchievements: string[], isLoggedIn: boolean) {
  const { toast } = useToast();

  const [xp, setXp] = useState(0);
  const [coins, setCoins] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [perfects, setPerfects] = useState(0);
  const [totalWords, setTotalWords] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [noHintWins, setNoHintWins] = useState(0);
  const [earnedAchievements, setEarnedAchievements] = useState<Set<string>>(new Set());
  const [isLoaded, setIsLoaded] = useState(false);

  const [currentWord, setCurrentWord] = useState(getRandomWord());
  const [guessedLetters, setGuessedLetters] = useState<Set<string>>(new Set());
  const [hint, setHint] = useState<HintState>({ freeTry: false });
  const [removedLetters, setRemovedLetters] = useState<Set<string>>(new Set());
  const [usedHintThisWord, setUsedHintThisWord] = useState(false);

  const syncTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (initialStats) {
      setXp(initialStats.xp);
      setCoins(initialStats.coins);
      setStreak(initialStats.streak);
      setBestStreak(initialStats.bestStreak);
      setPerfects(initialStats.perfects);
      setTotalWords(initialStats.totalWords);
      setHintsUsed(initialStats.hintsUsed);
      setEarnedAchievements(new Set(initialAchievements));
      setIsLoaded(true);
      return;
    }
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const p: GameStorageState = JSON.parse(saved);
        setXp(p.xp ?? 0);
        setCoins(p.coins ?? 0);
        setStreak(p.streak ?? 0);
        setBestStreak(p.bestStreak ?? 0);
        setPerfects(p.perfects ?? 0);
        setTotalWords(p.totalWords ?? 0);
        setHintsUsed(p.hintsUsed ?? 0);
        setNoHintWins(p.noHintWins ?? 0);
        setEarnedAchievements(new Set(p.earnedAchievements ?? []));
      } catch {}
    }
    setIsLoaded(true);
  }, [initialStats, initialAchievements]);

  const syncToServer = useCallback((state: GameStorageState) => {
    if (!isLoggedIn) return;
    if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    syncTimerRef.current = setTimeout(async () => {
      try {
        await syncStats({ ...state, noHintWins: state.noHintWins });
        if (state.earnedAchievements.length > 0) {
          await syncAchievements(state.earnedAchievements);
        }
      } catch {}
    }, 2000);
  }, [isLoggedIn]);

  useEffect(() => {
    if (!isLoaded) return;
    const state: GameStorageState = { xp, coins, streak, bestStreak, perfects, totalWords, hintsUsed, noHintWins, earnedAchievements: Array.from(earnedAchievements) };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    syncToServer(state);
  }, [xp, coins, streak, bestStreak, perfects, totalWords, hintsUsed, noHintWins, earnedAchievements, isLoaded, syncToServer]);

  const wordChars = useMemo(() => currentWord.word.toUpperCase().split('').filter(c => c !== ' '), [currentWord]);
  const uniqueWordChars = useMemo(() => new Set(wordChars), [wordChars]);

  const actualGuessedLetters = useMemo(() => {
    const result = new Set<string>();
    for (const l of guessedLetters) result.add(l);
    return result;
  }, [guessedLetters]);

  const wrongGuesses = useMemo(
    () => Array.from(actualGuessedLetters).filter(l => !uniqueWordChars.has(l)).length,
    [actualGuessedLetters, uniqueWordChars]
  );
  const isWon = useMemo(() => Array.from(uniqueWordChars).every(l => actualGuessedLetters.has(l)), [uniqueWordChars, actualGuessedLetters]);
  const isLost = wrongGuesses >= 6;
  const status = isWon ? 'won' : isLost ? 'lost' : 'playing';

  const level = getLevelFromXP(xp);
  const tier = getArmorTierByLevel(level);

  const triggerAchievements = useCallback((newAchs: Achievement[]) => {
    if (newAchs.length === 0) return;
    setEarnedAchievements(prev => {
      const next = new Set(prev);
      newAchs.forEach(a => next.add(a.key));
      return next;
    });
    newAchs.forEach((ach, i) => {
      setTimeout(() => {
        toast({ title: `Achievement Unlocked!`, description: ach.name, style: { backgroundColor: '#1c1208', color: '#ffd700', border: '2px solid #ffd700' } });
      }, i * 1200);
    });
  }, [toast]);

  const guessLetter = useCallback((letter: string) => {
    if (status !== 'playing') return;
    if (actualGuessedLetters.has(letter)) return;
    if (removedLetters.has(letter)) return;

    setGuessedLetters(prev => {
      const next = new Set(prev);
      next.add(letter);

      const newWrong = Array.from(next).filter(l => !uniqueWordChars.has(l)).length;
      const newIsWon = Array.from(uniqueWordChars).every(l => next.has(l));
      const newIsLost = newWrong >= 6;

      if (newIsWon) {
        const isPerfect = newWrong === 0;
        const earned = coinsForWin(newWrong);
        const wasHintFree = !usedHintThisWord;

        setXp(prev => {
          const oldLevel = getLevelFromXP(prev);
          const newXp = prev + 100;
          const newLevel = getLevelFromXP(newXp);
          if (newLevel > oldLevel) {
            const newTier = getArmorTierByLevel(newLevel);
            setTimeout(() => toast({ title: `Level ${newLevel}!`, description: `${newTier.name} tier unlocked!`, style: { backgroundColor: newTier.color, color: '#fff', border: '2px solid #ffd700' } }), 100);
          }
          return newXp;
        });
        setCoins(c => c + earned);
        setStreak(s => {
          const ns = s + 1;
          setBestStreak(b => Math.max(b, ns));
          return ns;
        });
        setTotalWords(t => t + 1);
        if (isPerfect) setPerfects(p => p + 1);
        if (wasHintFree) setNoHintWins(n => n + 1);

        setTimeout(() => {
          setXp(curXp => {
            setCoins(curCoins => {
              setStreak(curStreak => {
                setBestStreak(curBest => {
                  setPerfects(curPerfects => {
                    setTotalWords(curTotal => {
                      setHintsUsed(curHints => {
                        setNoHintWins(curNoHint => {
                          setEarnedAchievements(curEarned => {
                            const newAchs = checkNewAchievements(curEarned, {
                              totalWords: curTotal,
                              perfects: curPerfects,
                              streak: curStreak,
                              bestStreak: curBest,
                              coins: curCoins,
                              level: getLevelFromXP(curXp),
                              hintsUsed: curHints,
                              noHintWins: curNoHint,
                            });
                            if (newAchs.length > 0) triggerAchievements(newAchs);
                            return curEarned;
                          });
                          return curNoHint;
                        });
                        return curHints;
                      });
                      return curTotal;
                    });
                    return curPerfects;
                  });
                  return curBest;
                });
                return curStreak;
              });
              return curCoins;
            });
            return curXp;
          });
        }, 50);
      } else if (newIsLost) {
        setStreak(0);
        setTotalWords(t => t + 1);
      }

      return next;
    });
  }, [status, actualGuessedLetters, uniqueWordChars, removedLetters, usedHintThisWord, toast, triggerAchievements]);

  const useBombHint = useCallback(() => {
    if (coins < 25) { toast({ title: "Not enough coins!", description: "Bomb costs 25 coins", style: { backgroundColor: '#1c1208', color: '#ff4444', border: '2px solid #ff4444' } }); return; }
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    const candidates = alphabet.filter(l => !uniqueWordChars.has(l) && !actualGuessedLetters.has(l) && !removedLetters.has(l));
    const toRemove = candidates.sort(() => Math.random() - 0.5).slice(0, 8);
    if (toRemove.length === 0) return;
    setRemovedLetters(prev => { const next = new Set(prev); toRemove.forEach(l => next.add(l)); return next; });
    setCoins(c => c - 25);
    setHintsUsed(h => h + 1);
    setUsedHintThisWord(true);
  }, [coins, uniqueWordChars, actualGuessedLetters, removedLetters, toast]);

  const useMagnifyHint = useCallback(() => {
    if (coins < 20) { toast({ title: "Not enough coins!", description: "Magnify costs 20 coins", style: { backgroundColor: '#1c1208', color: '#ff4444', border: '2px solid #ff4444' } }); return; }
    const unrevealed = Array.from(uniqueWordChars).filter(l => !actualGuessedLetters.has(l));
    if (unrevealed.length === 0) return;
    const letter = unrevealed[Math.floor(Math.random() * unrevealed.length)];
    setCoins(c => c - 20);
    setHintsUsed(h => h + 1);
    setUsedHintThisWord(true);
    guessLetter(letter);
  }, [coins, uniqueWordChars, actualGuessedLetters, guessLetter, toast]);

  const useFreeTryHint = useCallback(() => {
    if (coins < 30) { toast({ title: "Not enough coins!", description: "Free Try costs 30 coins", style: { backgroundColor: '#1c1208', color: '#ff4444', border: '2px solid #ff4444' } }); return; }
    setHint({ freeTry: true });
    setCoins(c => c - 30);
    setHintsUsed(h => h + 1);
    setUsedHintThisWord(true);
    toast({ title: "Free Try active!", description: "Your next wrong guess won't count", style: { backgroundColor: '#1c1208', color: '#3a8c3a', border: '2px solid #3a8c3a' } });
  }, [coins, toast]);

  const nextWord = useCallback(() => {
    setCurrentWord(getRandomWord(currentWord.word));
    setGuessedLetters(new Set());
    setRemovedLetters(new Set());
    setHint({ freeTry: false });
    setUsedHintThisWord(false);
  }, [currentWord]);

  return {
    xp, coins, streak, bestStreak, perfects, totalWords,
    currentWord, guessedLetters: actualGuessedLetters, removedLetters,
    wrongGuesses, status, level, tier, hint,
    earnedAchievements,
    guessLetter, nextWord,
    useBombHint, useMagnifyHint, useFreeTryHint,
  };
}
