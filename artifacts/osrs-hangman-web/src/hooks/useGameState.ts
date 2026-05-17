import { useState, useEffect, useCallback, useMemo } from 'react';
import { WORD_LIST } from '@/data/words';
import { getLevelFromXP, getXPForLevel } from '@/data/xp';
import { getArmorTierByLevel } from '@/data/armorTiers';
import { useToast } from '@/hooks/use-toast';

const STORAGE_KEY = 'osrs_hangman_v2';

function getRandomWord() {
  return WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)];
}

export function useGameState() {
  const { toast } = useToast();
  
  const [xp, setXp] = useState(0);
  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  
  const [currentWord, setCurrentWord] = useState(getRandomWord());
  const [guessedLetters, setGuessedLetters] = useState<Set<string>>(new Set());
  
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setXp(parsed.xp || 0);
        setWins(parsed.wins || 0);
        setLosses(parsed.losses || 0);
      } catch (e) {}
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ xp, wins, losses }));
    }
  }, [xp, wins, losses, isLoaded]);

  const wordChars = useMemo(() => currentWord.word.toUpperCase().split('').filter(c => c !== ' '), [currentWord]);
  const uniqueWordChars = useMemo(() => new Set(wordChars), [wordChars]);
  
  const wrongGuesses = Array.from(guessedLetters).filter(letter => !uniqueWordChars.has(letter)).length;
  const isWon = Array.from(uniqueWordChars).every(letter => guessedLetters.has(letter));
  const isLost = wrongGuesses >= 6;
  const status = isWon ? 'won' : isLost ? 'lost' : 'playing';

  const level = getLevelFromXP(xp);
  const tier = getArmorTierByLevel(level);

  const guessLetter = useCallback((letter: string) => {
    if (status !== 'playing') return;
    if (guessedLetters.has(letter)) return;
    
    setGuessedLetters(prev => {
      const next = new Set(prev);
      next.add(letter);
      
      const newWrongGuesses = Array.from(next).filter(l => !uniqueWordChars.has(l)).length;
      const newIsWon = Array.from(uniqueWordChars).every(l => next.has(l));
      const newIsLost = newWrongGuesses >= 6;
      
      if (newIsWon) {
        setWins(w => w + 1);
        setXp(prevXp => {
          const oldLevel = getLevelFromXP(prevXp);
          const newXp = prevXp + 100;
          const newLevel = getLevelFromXP(newXp);
          if (newLevel > oldLevel) {
             const newTier = getArmorTierByLevel(newLevel);
             setTimeout(() => {
               toast({
                 title: `Level ${newLevel}!`,
                 description: `${newTier.name} tier unlocked!`,
                 style: { backgroundColor: newTier.color, color: '#fff', border: '2px solid #ffd700' }
               });
             }, 100);
          }
          return newXp;
        });
      } else if (newIsLost) {
        setLosses(l => l + 1);
      }
      
      return next;
    });
  }, [status, guessedLetters, uniqueWordChars, toast]);

  const nextWord = useCallback(() => {
    let next;
    do {
      next = getRandomWord();
    } while (next.word === currentWord.word);
    setCurrentWord(next);
    setGuessedLetters(new Set());
  }, [currentWord]);

  return {
    xp, wins, losses, currentWord, guessedLetters, wrongGuesses, status, level, tier, guessLetter, nextWord
  };
}
