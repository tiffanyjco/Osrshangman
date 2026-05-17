const SCALE = 130.34;

export const XP_TABLE: number[] = (() => {
  const table = [0];
  for (let level = 2; level <= 99; level++) {
    let xp = 0;
    for (let l = 1; l < level; l++) {
      xp += Math.floor(l + 300 * Math.pow(2, l / 7));
    }
    const scaled = Math.floor(Math.floor(xp / 4) / SCALE);
    table.push(Math.max(table[table.length - 1] + 1, scaled));
  }
  return table;
})();

export function getLevelFromXP(xp: number): number {
  for (let i = XP_TABLE.length - 1; i >= 0; i--) {
    if (xp >= XP_TABLE[i]) {
      return i + 1;
    }
  }
  return 1;
}

export function getXPForLevel(level: number): number {
  if (level < 1) return 0;
  if (level > 99) return XP_TABLE[98];
  return XP_TABLE[level - 1];
}
