export interface Achievement {
  key: string;
  name: string;
  description: string;
  icon: string;
  coinReward: number;
}

const W = "https://oldschool.runescape.wiki/w/Special:FilePath/";

// Armor tier names that map to armor_<lower> achievement keys
export const ARMOR_TIER_KEYS = [
  "leather","bronze","iron","steel","black","mithril",
  "adamant","rune","dragon","barrows","bandos","torva",
  "justiciar","inquisitors","crystal","masori"
];

export const ACHIEVEMENTS: Achievement[] = [
  // ── Progress ───────────────────────────────────────────────────────────────
  { key: "first_word",     name: "First Blood",       description: "Answer your first word correctly",           icon: W+"Bronze_sword.png",        coinReward: 100  },
  { key: "words_10",       name: "Bookworm",           description: "Answer 10 words correctly",                  icon: W+"Book_of_knowledge.png",   coinReward: 100  },
  { key: "words_100",      name: "Adventurer",         description: "Answer 100 words correctly",                 icon: W+"Clue_scroll_(easy).png",  coinReward: 500  },
  { key: "words_500",      name: "Quest Cape",         description: "Answer 500 words correctly",                 icon: W+"Quest_point_cape.png",    coinReward: 2000 },
  { key: "words_1000",     name: "Completionist",      description: "Answer 1,000 words correctly",              icon: W+"Achievement_diary_cape.png",coinReward: 5000 },
  // ── Perfects ──────────────────────────────────────────────────────────────
  { key: "first_perfect",  name: "Flawless",           description: "Answer a word with no wrong guesses",        icon: W+"Diamond.png",             coinReward: 200  },
  { key: "perfects_10",    name: "Sharp Mind",         description: "Get 10 perfect words",                       icon: W+"Onyx.png",                coinReward: 500  },
  { key: "perfects_50",    name: "Elite Scholar",      description: "Get 50 perfect words",                       icon: W+"Zenyte.png",              coinReward: 2000 },
  { key: "perfects_100",   name: "Grand Master",       description: "Get 100 perfect words",                      icon: W+"Infernal_cape.png",       coinReward: 5000 },
  // ── Streaks ───────────────────────────────────────────────────────────────
  { key: "streak_5",       name: "Hot Streak",         description: "Win 5 words in a row",                       icon: W+"Fire_cape.png",           coinReward: 200  },
  { key: "streak_10",      name: "On Fire",            description: "Win 10 words in a row",                      icon: W+"Fire_cape.png",           coinReward: 500  },
  { key: "streak_25",      name: "Unstoppable",        description: "Win 25 words in a row",                      icon: W+"Fire_cape.png",           coinReward: 2000 },
  { key: "streak_50",      name: "Legend",             description: "Win 50 words in a row",                      icon: W+"Mythical_cape.png",       coinReward: 5000 },
  // ── Coins ─────────────────────────────────────────────────────────────────
  { key: "coins_1000",     name: "Coin Pouch",         description: "Accumulate 1,000 coins",                     icon: W+"Coins_100.png",           coinReward: 0    },
  { key: "coins_10000",    name: "Treasure Hunter",    description: "Accumulate 10,000 coins",                    icon: W+"Coins_10000.png",         coinReward: 0    },
  { key: "coins_50000",    name: "Dragon's Hoard",     description: "Accumulate 50,000 coins",                    icon: W+"Coins_10000.png",         coinReward: 0    },
  // ── Levels ────────────────────────────────────────────────────────────────
  { key: "level_bronze",   name: "Bronze Knight",      description: "Reach Bronze tier (level 5)",                icon: W+"Bronze_full_helm.png",    coinReward: 100  },
  { key: "level_rune",     name: "Rune Knight",        description: "Reach Rune tier (level 50)",                 icon: W+"Rune_full_helm.png",      coinReward: 500  },
  { key: "level_dragon",   name: "Dragon Warrior",     description: "Reach Dragon tier (level 60)",               icon: W+"Dragon_full_helm.png",    coinReward: 1000 },
  { key: "level_torva",    name: "Torva Champion",     description: "Reach Torva tier (level 75)",                icon: W+"Torva_full_helm.png",     coinReward: 2000 },
  { key: "level_masori",   name: "Masori Legend",      description: "Reach Masori tier (level 95)",               icon: W+"Masori_mask.png",         coinReward: 5000 },
  { key: "level_99",       name: "Max Cape",           description: "Reach level 99",                             icon: W+"Max_cape.png",            coinReward: 10000},
  // ── Hints ─────────────────────────────────────────────────────────────────
  { key: "hints_5",        name: "Hint Seeker",        description: "Use 5 hints",                                icon: W+"Magnifying_glass.png",    coinReward: 0    },
  { key: "hints_50",       name: "Hint Master",        description: "Use 50 hints",                               icon: W+"Magnifying_glass.png",    coinReward: 0    },
  // ── Ironman ───────────────────────────────────────────────────────────────
  { key: "ironman",        name: "Ironman",            description: "Reach level 99 without using any hints",     icon: W+"Ironman_chat_badge.png",  coinReward: 25000},
  // ── Armor Collectors (one per tier — earned by losing while wearing that tier) ─
  { key: "armor_leather",   name: "Leather Collector",    description: "Take a loss while wearing Leather tier",    icon: W+"Leather_body.png",        coinReward: 250  },
  { key: "armor_bronze",    name: "Bronze Collector",     description: "Take a loss while wearing Bronze tier",     icon: W+"Bronze_full_helm.png",    coinReward: 250  },
  { key: "armor_iron",      name: "Iron Collector",       description: "Take a loss while wearing Iron tier",       icon: W+"Iron_full_helm.png",      coinReward: 250  },
  { key: "armor_steel",     name: "Steel Collector",      description: "Take a loss while wearing Steel tier",      icon: W+"Steel_full_helm.png",     coinReward: 250  },
  { key: "armor_black",     name: "Black Collector",      description: "Take a loss while wearing Black tier",      icon: W+"Black_full_helm.png",     coinReward: 250  },
  { key: "armor_mithril",   name: "Mithril Collector",    description: "Take a loss while wearing Mithril tier",    icon: W+"Mithril_full_helm.png",   coinReward: 250  },
  { key: "armor_adamant",   name: "Adamant Collector",    description: "Take a loss while wearing Adamant tier",    icon: W+"Adamant_full_helm.png",   coinReward: 250  },
  { key: "armor_rune",      name: "Rune Collector",       description: "Take a loss while wearing Rune tier",       icon: W+"Rune_full_helm.png",      coinReward: 500  },
  { key: "armor_dragon",    name: "Dragon Collector",     description: "Take a loss while wearing Dragon tier",     icon: W+"Dragon_full_helm.png",    coinReward: 500  },
  { key: "armor_barrows",   name: "Barrows Collector",    description: "Take a loss while wearing Barrows tier",    icon: W+"Dharoks_helm.png",        coinReward: 500  },
  { key: "armor_bandos",    name: "Bandos Collector",     description: "Take a loss while wearing Bandos tier",     icon: W+"Bandos_chestplate.png",   coinReward: 1000 },
  { key: "armor_torva",     name: "Torva Collector",      description: "Take a loss while wearing Torva tier",      icon: W+"Torva_full_helm.png",     coinReward: 1000 },
  { key: "armor_justiciar", name: "Justiciar Collector",  description: "Take a loss while wearing Justiciar tier",  icon: W+"Justiciar_faceguard.png", coinReward: 1000 },
  { key: "armor_inquisitors",name:"Inquisitor's Collector",description:"Take a loss while wearing Inquisitor's tier",icon: W+"Inquisitor%27s_great_helm.png", coinReward: 1000 },
  { key: "armor_crystal",   name: "Crystal Collector",    description: "Take a loss while wearing Crystal tier",    icon: W+"Crystal_helm.png",        coinReward: 2000 },
  { key: "armor_masori",    name: "Masori Collector",     description: "Take a loss while wearing Masori tier",     icon: W+"Masori_mask.png",         coinReward: 2000 },
  // ── Armor set collection milestones ───────────────────────────────────────
  { key: "armor_set_3",     name: "Collection Novice",    description: "Collect 3 different armor sets",             icon: W+"Armour.png",              coinReward: 1000 },
  { key: "armor_set_6",     name: "Collection Veteran",   description: "Collect 6 different armor sets",             icon: W+"Armour.png",              coinReward: 3000 },
  { key: "armor_set_all",   name: "Grand Collector",      description: "Collect all 16 armor sets",                  icon: W+"Armour.png",              coinReward: 10000},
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
    collectedArmors: Set<string>;
    justReached99: boolean;
  }
): Achievement[] {
  const collectedCount = stats.collectedArmors.size;
  const checks: Record<string, boolean> = {
    first_word:      stats.totalWords >= 1,
    words_10:        stats.totalWords >= 10,
    words_100:       stats.totalWords >= 100,
    words_500:       stats.totalWords >= 500,
    words_1000:      stats.totalWords >= 1000,
    first_perfect:   stats.perfects >= 1,
    perfects_10:     stats.perfects >= 10,
    perfects_50:     stats.perfects >= 50,
    perfects_100:    stats.perfects >= 100,
    streak_5:        stats.bestStreak >= 5,
    streak_10:       stats.bestStreak >= 10,
    streak_25:       stats.bestStreak >= 25,
    streak_50:       stats.bestStreak >= 50,
    coins_1000:      stats.coins >= 1000,
    coins_10000:     stats.coins >= 10000,
    coins_50000:     stats.coins >= 50000,
    level_bronze:    stats.level >= 5,
    level_rune:      stats.level >= 50,
    level_dragon:    stats.level >= 60,
    level_torva:     stats.level >= 75,
    level_masori:    stats.level >= 95,
    level_99:        stats.level >= 99,
    hints_5:         stats.hintsUsed >= 5,
    hints_50:        stats.hintsUsed >= 50,
    ironman:         stats.justReached99 && stats.hintsUsed === 0,
    armor_set_3:     collectedCount >= 3,
    armor_set_6:     collectedCount >= 6,
    armor_set_all:   collectedCount >= 16,
    ...ARMOR_TIER_KEYS.reduce((acc, t) => ({
      ...acc,
      [`armor_${t}`]: stats.collectedArmors.has(t),
    }), {}),
  };

  return ACHIEVEMENTS.filter(a => !earned.has(a.key) && checks[a.key] === true);
}
