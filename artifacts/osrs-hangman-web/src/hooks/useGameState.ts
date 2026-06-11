import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { WORD_LIST } from '@/data/words';
import { getLevelFromXP, getXPForLevel, getXPPenalty } from '@/data/xp';
import { getArmorTierByLevel, type ArmorTier } from '@/data/armorTiers';
import { checkNewAchievements, type Achievement, ARMOR_TIER_KEYS } from '@/data/achievements';
import { useToast } from '@/hooks/use-toast';
import { syncStats, syncAchievements } from '@/lib/api';
import type { PlayerStatsResponse } from '@/lib/api';

const STORAGE_KEY = 'osrs_hangman_v3';

export interface HintState { freeTry: boolean; }
export interface LevelUpData { level: number; tier: ArmorTier; }

function pickRandom(exclude?: string) {
  let w;
  do { w = WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)]; }
  while (w.word === exclude);
  return w;
}

function coinsForWin(wrong: number) { return ([50, 40, 30, 20, 15, 10])[Math.min(wrong, 5)] ?? 0; }

interface StorageState {
  xp: number; coins: number; streak: number; bestStreak: number;
  perfects: number; totalWords: number; hintsUsed: number; noHintWins: number;
  earnedAchievements: string[]; collectedArmors: string[];
}

export function useGameState(
  initialStats: PlayerStatsResponse | null,
  initialAchievements: string[],
  isLoggedIn: boolean
) {
  const { toast } = useToast();

  const [xp,          setXp]          = useState(0);
  const [coins,       setCoins]       = useState(0);
  const [streak,      setStreak]      = useState(0);
  const [bestStreak,  setBestStreak]  = useState(0);
  const [perfects,    setPerfects]    = useState(0);
  const [totalWords,  setTotalWords]  = useState(0);
  const [hintsUsed,   setHintsUsed]   = useState(0);
  const [noHintWins,  setNoHintWins]  = useState(0);
  const [earnedAchievements, setEarnedAchievements] = useState<Set<string>>(new Set());
  const [collectedArmors,    setCollectedArmors]    = useState<Set<string>>(new Set());
  const [isLoaded, setIsLoaded] = useState(false);

  const [currentWord,    setCurrentWord]    = useState(pickRandom());
  const [guessedLetters, setGuessedLetters] = useState<Set<string>>(new Set());
  const [forgivenLetters,setForgivenLetters]= useState<Set<string>>(new Set());
  const [hint,           setHint]           = useState<HintState>({ freeTry: false });
  const [removedLetters, setRemovedLetters] = useState<Set<string>>(new Set());
  const [usedHintThisWord, setUsedHintThisWord] = useState(false);

  const [levelUpData, setLevelUpData] = useState<LevelUpData | null>(null);
  const [show99Modal, setShow99Modal] = useState(false);

  // Always-fresh snapshot of current stats (read by win/loss effect)
  const snap = useRef({ xp, coins, streak, bestStreak, perfects, totalWords, hintsUsed, noHintWins, earnedAchievements, collectedArmors, usedHintThisWord });
  snap.current = { xp, coins, streak, bestStreak, perfects, totalWords, hintsUsed, noHintWins, earnedAchievements, collectedArmors, usedHintThisWord };

  // Track which word+status combination we've already processed
  const processedRef = useRef('');
  const syncTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Load ─────────────────────────────────────────────────────────────────────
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
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p: StorageState = JSON.parse(raw);
        setXp(p.xp ?? 0);
        setCoins(p.coins ?? 0);
        setStreak(p.streak ?? 0);
        setBestStreak(p.bestStreak ?? 0);
        setPerfects(p.perfects ?? 0);
        setTotalWords(p.totalWords ?? 0);
        setHintsUsed(p.hintsUsed ?? 0);
        setNoHintWins(p.noHintWins ?? 0);
        setEarnedAchievements(new Set(p.earnedAchievements ?? []));
        setCollectedArmors(new Set(p.collectedArmors ?? []));
      }
    } catch {}
    setIsLoaded(true);
  }, [initialStats, initialAchievements]);

  // ── Persist ───────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!isLoaded) return;
    const state: StorageState = {
      xp, coins, streak, bestStreak, perfects, totalWords, hintsUsed, noHintWins,
      earnedAchievements: Array.from(earnedAchievements),
      collectedArmors:    Array.from(collectedArmors),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (!isLoggedIn) return;
    if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    syncTimerRef.current = setTimeout(async () => {
      try {
        await syncStats({ xp, coins, streak, bestStreak, perfects, totalWords, hintsUsed, noHintWins });
        if (state.earnedAchievements.length > 0) await syncAchievements(state.earnedAchievements);
      } catch {}
    }, 2000);
  }, [xp, coins, streak, bestStreak, perfects, totalWords, hintsUsed, noHintWins,
    earnedAchievements, collectedArmors, isLoaded, isLoggedIn]);

  // ── Derived ───────────────────────────────────────────────────────────────────
  const uniqueWordChars = useMemo(
    () => new Set(currentWord.word.toUpperCase().split('').filter(c => c !== ' ')),
    [currentWord]
  );

  const wrongGuesses = useMemo(
    () => Array.from(guessedLetters).filter(l => !uniqueWordChars.has(l) && !forgivenLetters.has(l)).length,
    [guessedLetters, uniqueWordChars, forgivenLetters]
  );

  const isWon  = useMemo(() => Array.from(uniqueWordChars).every(l => guessedLetters.has(l)), [uniqueWordChars, guessedLetters]);
  const status = isWon ? 'won' : wrongGuesses >= 6 ? 'lost' : 'playing';
  const level  = getLevelFromXP(xp);
  const tier   = getArmorTierByLevel(level);

  // ── Fire achievements ─────────────────────────────────────────────────────────
  const fireAchievements = useCallback((achs: Achievement[], bonusCoins: number) => {
    if (achs.length === 0) return;
    setEarnedAchievements(prev => { const n = new Set(prev); achs.forEach(a => n.add(a.key)); return n; });
    if (bonusCoins > 0) setCoins(c => c + bonusCoins);
    achs.forEach((ach, i) => {
      setTimeout(() => {
        toast({
          title: 'Achievement Unlocked!',
          description: `${ach.name}${ach.coinReward > 0 ? ` (+${ach.coinReward.toLocaleString()} gp)` : ''}`,
          style: { backgroundColor: '#1c1208', color: '#ffd700', border: '2px solid #ffd700' },
        });
      }, i * 1400);
    });
  }, [toast]);

  // ── Win / loss effect (fires once per word outcome) ───────────────────────────
  const wordKey = currentWord.word;
  useEffect(() => {
    if (status === 'playing') return;
    const key = `${wordKey}:${status}`;
    if (processedRef.current === key) return;
    processedRef.current = key;

    // Read latest snapshot
    const s = snap.current;
    const isPerfect = wrongGuesses === 0;

    if (status === 'won') {
      const earned      = coinsForWin(wrongGuesses);
      const wasHintFree = !s.usedHintThisWord;
      const newXp       = s.xp + 1;
      const newLevel    = getLevelFromXP(newXp);
      const newCoins    = s.coins + earned;
      const newStreak   = s.streak + 1;
      const newBest     = Math.max(s.bestStreak, newStreak);
      const newPerfects = isPerfect   ? s.perfects   + 1 : s.perfects;
      const newTotal    = s.totalWords + 1;
      const newNoHint   = wasHintFree ? s.noHintWins + 1 : s.noHintWins;

      // Level up?
      if (newLevel > getLevelFromXP(s.xp)) {
        const newTier = getArmorTierByLevel(newLevel);
        setTimeout(() => setLevelUpData({ level: newLevel, tier: newTier }), 300);
        if (newLevel >= 99) setTimeout(() => setShow99Modal(true), 700);
      }

      // Check achievements with projected stats
      const newAchs = checkNewAchievements(s.earnedAchievements, {
        totalWords: newTotal, perfects: newPerfects, streak: newStreak,
        bestStreak: newBest,  coins: newCoins,       level: newLevel,
        hintsUsed:  s.hintsUsed, noHintWins: newNoHint,
        collectedArmors: s.collectedArmors,
        justReached99:   newLevel >= 99 && s.hintsUsed === 0,
      });
      const bonus = newAchs.reduce((sum, a) => sum + a.coinReward, 0);

      setXp(newXp);
      setCoins(newCoins + bonus);
      setStreak(newStreak);
      setBestStreak(newBest);
      if (isPerfect)   setPerfects(newPerfects);
      if (wasHintFree) setNoHintWins(newNoHint);
      setTotalWords(newTotal);
      if (newAchs.length > 0) setTimeout(() => fireAchievements(newAchs, 0), 60);

    } else {
      // Lost
      setStreak(0);
      setTotalWords(s.totalWords + 1);

      const tierName = tier.name.toLowerCase().replace(/'/g, '').replace(/\s+/g, '');
      const armorKey = ARMOR_TIER_KEYS.find(k => tierName.includes(k) || k.includes(tierName)) ?? tierName;

      if (!s.collectedArmors.has(armorKey)) {
        const newArmors = new Set(s.collectedArmors);
        newArmors.add(armorKey);
        setCollectedArmors(newArmors);

        const newAchs = checkNewAchievements(s.earnedAchievements, {
          totalWords: s.totalWords + 1, perfects: s.perfects, streak: 0,
          bestStreak: s.bestStreak,     coins: s.coins,       level,
          hintsUsed: s.hintsUsed, noHintWins: s.noHintWins,
          collectedArmors: newArmors, justReached99: false,
        });
        const bonus = newAchs.reduce((sum, a) => sum + a.coinReward, 0);
        if (newAchs.length > 0) setTimeout(() => fireAchievements(newAchs, bonus), 60);
      }
    }
  }, [status, wordKey]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Guess letter ──────────────────────────────────────────────────────────────
  const guessLetter = useCallback((letter: string) => {
    if (status !== 'playing') return;
    if (guessedLetters.has(letter))  return;
    if (removedLetters.has(letter))  return;

    const isCorrect  = uniqueWordChars.has(letter);
    const isForgiven = !isCorrect && hint.freeTry;

    setGuessedLetters(prev => new Set([...prev, letter]));

    if (isForgiven) {
      setForgivenLetters(prev => new Set([...prev, letter]));
      setHint({ freeTry: false });
      return;
    }

    if (!isCorrect) {
      // XP penalty for wrong guess
      setXp(prev => {
        const curLevel = getLevelFromXP(prev);
        const penalty  = getXPPenalty(curLevel);
        const floor    = getXPForLevel(curLevel);
        return Math.max(floor, prev - penalty);
      });
    }
  }, [status, guessedLetters, removedLetters, uniqueWordChars, hint]);

  // ── Hints ─────────────────────────────────────────────────────────────────────
  const useBombHint = useCallback(() => {
    if (coins < 25) {
      toast({ title: 'Not enough coins!', description: 'Bomb costs 25 coins', style: { backgroundColor: '#1c1208', color: '#ff4444', border: '2px solid #ff4444' } });
      return;
    }
    const candidates = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
      .filter(l => !uniqueWordChars.has(l) && !guessedLetters.has(l) && !removedLetters.has(l));
    const toRemove = candidates.sort(() => Math.random() - 0.5).slice(0, 8);
    if (toRemove.length === 0) return;
    setRemovedLetters(prev => new Set([...prev, ...toRemove]));
    setCoins(c => c - 25);
    setHintsUsed(h => h + 1);
    setUsedHintThisWord(true);
  }, [coins, uniqueWordChars, guessedLetters, removedLetters, toast]);

  const useMagnifyHint = useCallback(() => {
    if (coins < 20) {
      toast({ title: 'Not enough coins!', description: 'Inspect costs 20 coins', style: { backgroundColor: '#1c1208', color: '#ff4444', border: '2px solid #ff4444' } });
      return;
    }
    const unrevealed = Array.from(uniqueWordChars).filter(l => !guessedLetters.has(l));
    if (unrevealed.length === 0) return;
    const letter = unrevealed[Math.floor(Math.random() * unrevealed.length)];
    setCoins(c => c - 20);
    setHintsUsed(h => h + 1);
    setUsedHintThisWord(true);
    setGuessedLetters(prev => new Set([...prev, letter]));
  }, [coins, uniqueWordChars, guessedLetters, toast]);

  const useFreeTryHint = useCallback(() => {
    if (coins < 30) {
      toast({ title: 'Not enough coins!', description: 'Free Try costs 30 coins', style: { backgroundColor: '#1c1208', color: '#ff4444', border: '2px solid #ff4444' } });
      return;
    }
    setHint({ freeTry: true });
    setCoins(c => c - 30);
    setHintsUsed(h => h + 1);
    setUsedHintThisWord(true);
    toast({ title: 'Free Try active!', description: "Your next wrong guess won't count", style: { backgroundColor: '#1c1208', color: '#3a8c3a', border: '2px solid #3a8c3a' } });
  }, [coins, toast]);

  // ── Next word ─────────────────────────────────────────────────────────────────
  const nextWord = useCallback(() => {
    processedRef.current = '';
    setCurrentWord(pickRandom(currentWord.word));
    setGuessedLetters(new Set());
    setForgivenLetters(new Set());
    setRemovedLetters(new Set());
    setHint({ freeTry: false });
    setUsedHintThisWord(false);
  }, [currentWord.word]);

  const clearLevelUp = useCallback(() => setLevelUpData(null), []);
  const clearLevel99 = useCallback(() => setShow99Modal(false), []);

  return {
    xp, coins, streak, bestStreak, perfects, totalWords,
    currentWord, guessedLetters, forgivenLetters, removedLetters,
    wrongGuesses, status, level, tier, hint,
    earnedAchievements, collectedArmors,
    levelUpData, show99Modal,
    guessLetter, nextWord,
    useBombHint, useMagnifyHint, useFreeTryHint,
    clearLevelUp, clearLevel99,
  };
}
