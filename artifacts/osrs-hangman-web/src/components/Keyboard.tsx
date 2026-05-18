import React from 'react';

const ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
];

interface KeyboardProps {
  guessedLetters: Set<string>;
  wordChars: Set<string>;
  onGuess: (letter: string) => void;
  disabled: boolean;
  removedLetters?: Set<string>;
}

export function Keyboard({ guessedLetters, wordChars, onGuess, disabled, removedLetters }: KeyboardProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      {ROWS.map((row, i) => (
        <div key={i} className="flex justify-center gap-2">
          {row.map(letter => {
            const isGuessed = guessedLetters.has(letter);
            const isRemoved = removedLetters?.has(letter) && !isGuessed;
            const isCorrect = isGuessed && wordChars.has(letter);
            const isWrong = isGuessed && !wordChars.has(letter);
            const isInactive = isRemoved;

            return (
              <button
                key={letter}
                onClick={() => !isRemoved && onGuess(letter)}
                disabled={disabled || isGuessed || isRemoved}
                className={`
                  relative w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold
                  transition-all duration-200
                  ${!isGuessed && !isInactive ? 'bg-[#2a1a08] border-2 border-[#8b6914] text-[#ff981f] hover:brightness-125 shadow-md active:border-[#3a1e08] cursor-pointer' : ''}
                  ${isCorrect ? 'bg-[#3a8c3a] border-2 border-[#1f4d1f] text-white shadow-inner cursor-default' : ''}
                  ${isWrong ? 'bg-[#1a0a0a] border-2 border-[#4a0a0a] text-transparent cursor-default' : ''}
                  ${isInactive ? 'bg-[#0d0a06] border-2 border-[#1a0e04] text-transparent opacity-30 cursor-default' : ''}
                  ${disabled && !isGuessed && !isInactive ? 'opacity-50 cursor-not-allowed' : ''}
                `}
              >
                {!isWrong && !isInactive && letter}
                {isWrong && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-6 h-1 bg-red-600 transform rotate-45 absolute rounded-full" />
                    <div className="w-6 h-1 bg-red-600 transform -rotate-45 absolute rounded-full" />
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
