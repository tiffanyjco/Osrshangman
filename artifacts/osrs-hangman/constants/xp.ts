// OSRS XP table scaled so level 99 ≈ 100,000 XP
// (~1000 correct answers at 100 XP each to reach level 99)
const SCALE = 130.34;

function computeScaledXpTable(): number[] {
  const table: number[] = [0]; // index 0 = level 1, needs 0 XP
  for (let level = 2; level <= 99; level++) {
    let xp = 0;
    for (let l = 1; l < level; l++) {
      xp += Math.floor(l + 300 * Math.pow(2, l / 7));
    }
    const scaled = Math.floor(Math.floor(xp / 4) / SCALE);
    // Ensure strictly increasing — early OSRS levels collapse to 0 when scaled
    table.push(Math.max(table[table.length - 1] + 1, scaled));
  }
  return table;
}

export const XP_TABLE = computeScaledXpTable();
export const XP_PER_WORD = 100;
export const MAX_LEVEL = 99;
export const MAX_WRONG_GUESSES = 6;

export function getLevelFromXp(xp: number): number {
  let level = 1;
  for (let i = 1; i < XP_TABLE.length; i++) {
    if (xp >= XP_TABLE[i]) {
      level = i + 1;
    } else {
      break;
    }
  }
  return Math.min(level, MAX_LEVEL);
}

export function getXpForLevel(level: number): number {
  const idx = Math.min(level - 1, XP_TABLE.length - 1);
  return XP_TABLE[idx];
}

export function getXpForNextLevel(level: number): number {
  if (level >= MAX_LEVEL) return XP_TABLE[XP_TABLE.length - 1];
  return XP_TABLE[level]; // level + 1 threshold
}

export function getLevelProgress(xp: number, level: number): number {
  if (level >= MAX_LEVEL) return 1;
  const currentLevelXp = getXpForLevel(level);
  const nextLevelXp = getXpForNextLevel(level);
  const range = nextLevelXp - currentLevelXp;
  if (range <= 0) return 1;
  return (xp - currentLevelXp) / range;
}

export type ArmorTier = {
  name: string;
  color: string;
  secondaryColor: string;
  minLevel: number;
};

export const ARMOR_TIERS: ArmorTier[] = [
  { name: "Bronze",     color: "#a0522d", secondaryColor: "#7a3f22", minLevel: 1  },
  { name: "Iron",       color: "#787878", secondaryColor: "#555555", minLevel: 5  },
  { name: "Steel",      color: "#b8c0cc", secondaryColor: "#8898a8", minLevel: 10 },
  { name: "Black",      color: "#1a1a2e", secondaryColor: "#0d0d1a", minLevel: 20 },
  { name: "Mithril",    color: "#6464c8", secondaryColor: "#4040a0", minLevel: 30 },
  { name: "Adamant",    color: "#228b22", secondaryColor: "#145a14", minLevel: 40 },
  { name: "Rune",       color: "#4169e1", secondaryColor: "#2040b0", minLevel: 50 },
  { name: "Dragon",     color: "#cc2222", secondaryColor: "#881111", minLevel: 60 },
  { name: "Barrows",    color: "#2f4f4f", secondaryColor: "#1a2f2f", minLevel: 65 },
  { name: "Bandos",     color: "#c8a000", secondaryColor: "#8a6e00", minLevel: 70 },
  { name: "Torva",      color: "#1a0066", secondaryColor: "#0d0044", minLevel: 75 },
  { name: "Justiciar",  color: "#9090d0", secondaryColor: "#6060b0", minLevel: 80 },
  { name: "Inquisitor", color: "#800040", secondaryColor: "#500028", minLevel: 85 },
  { name: "Crystal",    color: "#00cccc", secondaryColor: "#009999", minLevel: 90 },
  { name: "Masori",     color: "#ffd700", secondaryColor: "#c8a000", minLevel: 95 },
];

export function getArmorTierForLevel(level: number): ArmorTier {
  let tier = ARMOR_TIERS[0];
  for (const t of ARMOR_TIERS) {
    if (level >= t.minLevel) tier = t;
  }
  return tier;
}
