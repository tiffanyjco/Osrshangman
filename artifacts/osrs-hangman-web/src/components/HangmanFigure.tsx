import React from 'react';
import { ArmorTier } from '@/data/armorTiers';

export function HangmanFigure({ wrongGuesses, tier }: { wrongGuesses: number; tier: ArmorTier }) {
  return (
    <div className="relative w-[300px] h-[350px] mx-auto flex items-center justify-center">
      {/* Gallows SVG */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 350" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Base */}
        <rect x="20" y="330" width="160" height="15" fill="#3a1e08" />
        <rect x="20" y="325" width="160" height="5" fill="#5c3613" />
        {/* Pillar */}
        <rect x="50" y="50" width="15" height="280" fill="#3a1e08" />
        <rect x="50" y="50" width="5" height="280" fill="#5c3613" />
        {/* Beam */}
        <rect x="50" y="50" width="150" height="15" fill="#3a1e08" />
        <rect x="50" y="50" width="150" height="5" fill="#5c3613" />
        {/* Angle support */}
        <polygon points="50,100 65,100 115,50 100,50" fill="#3a1e08" />
        {/* Rope */}
        <rect x="185" y="65" width="4" height="40" fill="#b08d5b" />
      </svg>
      
      {/* Stick Figure */}
      <div className="absolute top-[105px] left-[187px] flex flex-col items-center" style={{ transform: 'translateX(-50%)' }}>
        
        {/* Head / Helm */}
        <div className="w-[60px] h-[60px] relative z-20">
          <div className="w-[30px] h-[30px] rounded-full border-4 border-[#3a1e08] absolute top-2 left-1/2 -translate-x-1/2 bg-[#c8a96e]" />
          {wrongGuesses >= 1 && (
            <img src={tier.images.helm} alt="Helm" className="absolute inset-0 w-full h-full object-contain animate-in fade-in zoom-in duration-300" />
          )}
        </div>
        
        {/* Body / Torso */}
        <div className="w-[70px] h-[80px] relative z-10 -mt-2">
          <div className="w-1 h-[60px] bg-[#3a1e08] absolute top-0 left-1/2 -translate-x-1/2" />
          {wrongGuesses >= 2 && (
            <img src={tier.images.body} alt="Body" className="absolute inset-0 w-full h-full object-contain animate-in fade-in zoom-in duration-300" />
          )}
        </div>
        
        {/* Legs */}
        <div className="w-[70px] h-[80px] relative z-0 -mt-4">
          <div className="w-[35px] h-[60px] absolute top-0 left-1/2 -translate-x-1/2 flex justify-between">
             <div className="w-1 h-full bg-[#3a1e08] transform rotate-[15deg] origin-top-left" />
             <div className="w-1 h-full bg-[#3a1e08] transform -rotate-[15deg] origin-top-right" />
          </div>
          {wrongGuesses >= 3 && (
            <img src={tier.images.legs} alt="Legs" className="absolute inset-0 w-full h-full object-contain animate-in fade-in zoom-in duration-300" />
          )}
        </div>
        
        {/* Gloves (Arms) */}
        <div className="w-[120px] h-[40px] absolute top-[70px] left-1/2 -translate-x-1/2 flex justify-between px-1 pointer-events-none z-20">
          <div className="w-[30px] h-1 bg-[#3a1e08] absolute top-0 left-[20px] transform rotate-[30deg] origin-top-right" />
          <div className="w-[30px] h-1 bg-[#3a1e08] absolute top-0 right-[20px] transform -rotate-[30deg] origin-top-left" />
          
          {wrongGuesses >= 4 && (
            <>
              <img src={tier.images.gloves} alt="Gloves L" className="w-[35px] h-[35px] object-contain absolute top-[15px] -left-2 animate-in fade-in zoom-in duration-300 transform -scale-x-100" />
              <img src={tier.images.gloves} alt="Gloves R" className="w-[35px] h-[35px] object-contain absolute top-[15px] -right-2 animate-in fade-in zoom-in duration-300" />
            </>
          )}
        </div>
        
        {/* Boots */}
        <div className="w-[80px] h-[40px] absolute top-[200px] left-1/2 -translate-x-1/2 flex justify-between px-2 z-10 pointer-events-none">
          {wrongGuesses >= 5 && (
            <>
              <img src={tier.images.boots} alt="Boots L" className="w-[35px] h-[30px] object-contain absolute bottom-0 left-0 animate-in fade-in zoom-in duration-300 transform -scale-x-100" />
              <img src={tier.images.boots} alt="Boots R" className="w-[35px] h-[30px] object-contain absolute bottom-0 right-0 animate-in fade-in zoom-in duration-300" />
            </>
          )}
        </div>
        
        {/* Weapon */}
        {wrongGuesses >= 6 && (
          <div className="absolute top-[75px] -right-[50px] w-[60px] h-[120px] z-30 pointer-events-none">
            <img src={tier.images.weapon} alt="Weapon" className="w-full h-full object-contain animate-in fade-in zoom-in duration-300 transform -rotate-12" />
          </div>
        )}
      </div>
    </div>
  );
}
