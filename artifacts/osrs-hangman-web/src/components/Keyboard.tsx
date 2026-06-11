import React, { useEffect } from 'react';

const ROWS = [
  ['Q','W','E','R','T','Y','U','I','O','P'],
  ['A','S','D','F','G','H','J','K','L'],
  ['Z','X','C','V','B','N','M'],
];

interface KeyboardProps {
  guessedLetters: Set<string>;
  forgivenLetters: Set<string>;
  wordChars: Set<string>;
  onGuess: (letter: string) => void;
  disabled: boolean;
  removedLetters?: Set<string>;
}

export function Keyboard({ guessedLetters, forgivenLetters, wordChars, onGuess, disabled, removedLetters }: KeyboardProps) {
  // Physical keyboard input
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (disabled) return;
      const key = e.key.toUpperCase();
      if (/^[A-Z]$/.test(key) && !guessedLetters.has(key) && !removedLetters?.has(key)) {
        onGuess(key);
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [disabled, guessedLetters, removedLetters, onGuess]);

  return (
    <div className="flex flex-col items-center gap-1.5 sm:gap-2">
      {ROWS.map((row, i) => (
        <div key={i} className="flex justify-center gap-1 sm:gap-1.5">
          {row.map(letter => {
            const isGuessed  = guessedLetters.has(letter);
            const isRemoved  = removedLetters?.has(letter) && !isGuessed;
            const isForgiven = forgivenLetters.has(letter);
            const isCorrect  = isGuessed && wordChars.has(letter);
            const isWrong    = isGuessed && !wordChars.has(letter) && !isForgiven;
            const isInactive = isRemoved || isForgiven;

            return (
              <button
                key={letter}
                onClick={() => !isInactive && !isGuessed && onGuess(letter)}
                disabled={disabled || isGuessed || isInactive}
                aria-label={letter}
                className={[
                  'relative w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm sm:text-base font-bold transition-all duration-200',
                  !isGuessed && !isInactive
                    ? 'bg-[#2a1a08] border-2 border-[#8b6914] text-[#ff981f] hover:brightness-125 shadow-md cursor-pointer active:border-[#3a1e08]'
                    : '',
                  isCorrect ? 'bg-[#3a8c3a] border-2 border-[#1f4d1f] text-white cursor-default' : '',
                  isWrong   ? 'bg-[#1a0a0a] border-2 border-[#4a0a0a] text-transparent cursor-default' : '',
                  isForgiven? 'bg-[#1a1408] border-2 border-[#4a3a08] text-[#4a3a08] cursor-default opacity-50' : '',
                  isInactive && !isForgiven ? 'bg-[#0d0a06] border-2 border-[#1a0e04] text-transparent opacity-30 cursor-default' : '',
                  disabled && !isGuessed && !isInactive ? 'opacity-50 cursor-not-allowed' : '',
                ].join(' ')}
              >
                {!isWrong && !isInactive && letter}
                {isForgiven && (
                  <span className="text-[10px] text-[#8b6914]">{letter}</span>
                )}
                {isWrong && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-5 h-0.5 sm:w-6 sm:h-1 bg-red-600 rotate-45 absolute rounded-full" />
                    <div className="w-5 h-0.5 sm:w-6 sm:h-1 bg-red-600 -rotate-45 absolute rounded-full" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
