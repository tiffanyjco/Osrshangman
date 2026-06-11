// ~10,000 correct answers to reach level 99. 1 XP per correct answer.
// Wrong answer XP penalty scales with level.

export const XP_TABLE: number[] = (() => {
  const t: number[] = [0]; // level 1 = 0 XP
  for (let lv = 2; lv <= 99; lv++) {
    let v: number;
    if (lv <= 10)  v = lv - 1;
    else if (lv <= 25) v = 9 + (lv - 10) * 5;
    else if (lv <= 50) v = 84 + (lv - 25) * 15;
    else if (lv <= 70) v = 459 + (lv - 50) * 100;
    else if (lv <= 90) v = 2459 + (lv - 70) * 250;
    else              v = 7459 + (lv - 90) * 300;
    t.push(v);
  }
  return t;
})();
// XP_TABLE[98] = 10159 — level 99 requires 10,159 total XP

export function getLevelFromXP(xp: number): number {
  for (let i = XP_TABLE.length - 1; i >= 0; i--) {
    if (xp >= XP_TABLE[i]) return i + 1;
  }
  return 1;
}

export function getXPForLevel(level: number): number {
  if (level < 1) return 0;
  if (level > 99) return XP_TABLE[98];
  return XP_TABLE[level - 1];
}

/** XP lost per wrong guess (deducted but never drops below current level floor) */
export function getXPPenalty(level: number): number {
  if (level <= 20) return 0;
  if (level <= 40) return 1;
  if (level <= 60) return 3;
  if (level <= 80) return 5;
  return 10;
}
