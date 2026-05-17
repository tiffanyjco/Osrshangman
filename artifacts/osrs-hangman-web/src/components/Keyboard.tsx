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
}

export function Keyboard({ guessedLetters, wordChars, onGuess, disabled }: KeyboardProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      {ROWS.map((row, i) => (
        <div key={i} className="flex justify-center gap-2">
          {row.map(letter => {
            const isGuessed = guessedLetters.has(letter);
            const isCorrect = isGuessed && wordChars.has(letter);
            const isWrong = isGuessed && !wordChars.has(letter);
            
            return (
              <button
                key={letter}
                onClick={() => onGuess(letter)}
                disabled={disabled || isGuessed}
                className={`
                  relative w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold
                  transition-all duration-200
                  ${!isGuessed ? 'bg-[#2a1a08] border-2 border-[#8b6914] text-[#ff981f] hover:brightness-125 shadow-md active:border-[#3a1e08]' : ''}
                  ${isCorrect ? 'bg-[#3a8c3a] border-2 border-[#1f4d1f] text-white shadow-inner' : ''}
                  ${isWrong ? 'bg-[#1a0a0a] border-2 border-[#4a0a0a] text-transparent' : ''}
                  ${disabled && !isGuessed ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                `}
              >
                {!isWrong && letter}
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
