export interface Achievement {
  key: string;
  name: string;
  description: string;
  icon: string;
}

const W = "https://oldschool.runescape.wiki/w/Special:FilePath/";

export const ACHIEVEMENTS: Achievement[] = [
  { key: "first_word",     name: "First Blood",       description: "Complete your first word",              icon: W + "Bronze_sword.png" },
  { key: "words_10",       name: "Bookworm",           description: "Complete 10 words",                     icon: W + "Book_of_knowledge.png" },
  { key: "words_100",      name: "Adventurer",         description: "Complete 100 words",                    icon: W + "Clue_scroll_(easy).png" },
  { key: "words_500",      name: "Quest Cape",         description: "Complete 500 words",                    icon: W + "Quest_point_cape.png" },
  { key: "first_perfect",  name: "Flawless",           description: "Complete a word without any mistakes",  icon: W + "Diamond.png" },
  { key: "perfects_10",    name: "Sharp Mind",         description: "Get 10 perfect words",                  icon: W + "Onyx.png" },
  { key: "perfects_50",    name: "Elite Scholar",      description: "Get 50 perfect words",                  icon: W + "Zenyte.png" },
  { key: "perfects_100",   name: "Grand Master",       description: "Get 100 perfect words",                 icon: W + "Infernal_cape.png" },
  { key: "streak_5",       name: "Hot Streak",         description: "Win 5 words in a row",                  icon: W + "Fire_cape.png" },
  { key: "streak_10",      name: "On Fire",            description: "Win 10 words in a row",                 icon: W + "Fire_cape.png" },
  { key: "streak_25",      name: "Unstoppable",        description: "Win 25 words in a row",                 icon: W + "Fire_cape.png" },
  { key: "streak_50",      name: "Legend",             description: "Win 50 words in a row",                 icon: W + "Mythical_cape.png" },
  { key: "coins_1000",     name: "Coin Pouch",         description: "Earn 1,000 coins total",                icon: W + "Coins_100.png" },
  { key: "coins_10000",    name: "Treasure Hunter",    description: "Earn 10,000 coins total",               icon: W + "Coins_10000.png" },
  { key: "coins_50000",    name: "Dragon's Hoard",     description: "Earn 50,000 coins total",               icon: W + "Coins_10000.png" },
  { key: "level_bronze",   name: "Bronze Knight",      description: "Reach Bronze tier (level 5)",           icon: W + "Bronze_full_helm.png" },
  { key: "level_rune",     name: "Rune Knight",        description: "Reach Rune tier (level 50)",            icon: W + "Rune_full_helm.png" },
  { key: "level_dragon",   name: "Dragon Warrior",     description: "Reach Dragon tier (level 60)",          icon: W + "Dragon_full_helm.png" },
  { key: "level_torva",    name: "Torva Champion",     description: "Reach Torva tier (level 75)",           icon: W + "Torva_full_helm.png" },
  { key: "level_masori",   name: "Masori Legend",      description: "Reach Masori tier (level 95)",          icon: W + "Masori_mask.png" },
  { key: "level_99",       name: "Max Cape",           description: "Reach level 99",                       icon: W + "Max_cape.png" },
  { key: "hints_5",        name: "Hint Seeker",        description: "Use 5 hints",                          icon: W + "Magnifying_glass.png" },
  { key: "hints_50",       name: "Hint Master",        description: "Use 50 hints",                         icon: W + "Magnifying_glass.png" },
  { key: "no_hints_10",    name: "Purist",             description: "Win 10 words without using any hints", icon: W + "Amulet_of_glory.png" },
];

export function checkNewAchievements(
  earned: Set<string>,
  stats: {
    totalWords: number;
    perfects: number;
    streak: number;
    bestStreak: number;
    coins: number;
    level: number;
    hintsUsed: number;
    noHintWins: number;
  }
): Achievement[] {
  const newOnes: Achievement[] = [];

  const checks: Record<string, boolean> = {
    first_word:    stats.totalWords >= 1,
    words_10:      stats.totalWords >= 10,
    words_100:     stats.totalWords >= 100,
    words_500:     stats.totalWords >= 500,
    first_perfect: stats.perfects >= 1,
    perfects_10:   stats.perfects >= 10,
    perfects_50:   stats.perfects >= 50,
    perfects_100:  stats.perfects >= 100,
    streak_5:      stats.bestStreak >= 5,
    streak_10:     stats.bestStreak >= 10,
    streak_25:     stats.bestStreak >= 25,
    streak_50:     stats.bestStreak >= 50,
    coins_1000:    stats.coins >= 1000,
    coins_10000:   stats.coins >= 10000,
    coins_50000:   stats.coins >= 50000,
    level_bronze:  stats.level >= 5,
    level_rune:    stats.level >= 50,
    level_dragon:  stats.level >= 60,
    level_torva:   stats.level >= 75,
    level_masori:  stats.level >= 95,
    level_99:      stats.level >= 99,
    hints_5:       stats.hintsUsed >= 5,
    hints_50:      stats.hintsUsed >= 50,
    no_hints_10:   stats.noHintWins >= 10,
  };

  for (const ach of ACHIEVEMENTS) {
    if (!earned.has(ach.key) && checks[ach.key]) {
      newOnes.push(ach);
    }
  }

  return newOnes;
}
