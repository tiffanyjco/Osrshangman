export interface WordEntry {
  word: string;
  category: string;
  hint: string;
}

// All words uppercase. Spaces auto-revealed in hangman.
export const WORD_LIST: WordEntry[] = [
  // Melee Armour - Free to Play
  { word: "BRONZE HELM", category: "Armour", hint: "The weakest metal helm in Gielinor" },
  { word: "IRON HELM", category: "Armour", hint: "Smelted from iron ore, a basic helm" },
  { word: "STEEL HELM", category: "Armour", hint: "Forged from steel, stronger than iron" },
  { word: "MITHRIL HELM", category: "Armour", hint: "Lightweight blue-purple metallic helm" },
  { word: "ADAMANT HELM", category: "Armour", hint: "Green-tinted helm, stronger than mithril" },
  { word: "RUNE FULL HELM", category: "Armour", hint: "Iconic blue helm, best free-to-play" },
  { word: "BRONZE PLATEBODY", category: "Armour", hint: "Weakest platebody, copper-coloured" },
  { word: "IRON PLATEBODY", category: "Armour", hint: "Grey heavy body armour from iron" },
  { word: "STEEL PLATEBODY", category: "Armour", hint: "Silver platebody, requires level 5 defence" },
  { word: "MITHRIL PLATEBODY", category: "Armour", hint: "Blue-purple platebody, requires 20 defence" },
  { word: "ADAMANT PLATEBODY", category: "Armour", hint: "Green platebody, requires 30 defence" },
  { word: "RUNE PLATEBODY", category: "Armour", hint: "Best F2P body armour, bright blue" },
  { word: "BRONZE PLATELEGS", category: "Armour", hint: "Weakest leg armour in the game" },
  { word: "RUNE PLATELEGS", category: "Armour", hint: "Best F2P leg protection, blue" },
  { word: "RUNE KITESHIELD", category: "Armour", hint: "Large blue shield, best F2P shield" },
  { word: "BRONZE SQUARE SHIELD", category: "Armour", hint: "Basic brown square shield" },
  { word: "RUNE CHAINBODY", category: "Armour", hint: "Blue chainmail body, weaker than plate" },

  // Dragon Armour
  { word: "DRAGON MED HELM", category: "Armour", hint: "Red dragon-scale helmet, 60 defence required" },
  { word: "DRAGON PLATELEGS", category: "Armour", hint: "Red dragon-scale leg armour, members" },
  { word: "DRAGON PLATESKIRT", category: "Armour", hint: "Alternative to dragon platelegs, skirt version" },
  { word: "DRAGON CHAINBODY", category: "Armour", hint: "Red chainmail, dropped by dust devils" },
  { word: "DRAGON FULL HELM", category: "Armour", hint: "Rare red helm, obtained from dagannoth kings" },
  { word: "DRAGON SQUARE SHIELD", category: "Armour", hint: "Made from shield left half and right half" },
  { word: "DRAGON BOOTS", category: "Armour", hint: "Red boots dropped by skeletal wyverns" },
  { word: "DRAGON GLOVES", category: "Armour", hint: "Red gloves from Recipe for Disaster" },
  { word: "DRAGON DEFENDER", category: "Armour", hint: "Offhand from warrior guild cyclops" },

  // Barrows
  { word: "DHAROKS HELM", category: "Barrows", hint: "Barrows brother who gains strength when damaged" },
  { word: "DHAROKS PLATEBODY", category: "Barrows", hint: "Part of the great axe barrows set" },
  { word: "DHAROKS GREATAXE", category: "Barrows", hint: "Iconic two-handed barrows weapon" },
  { word: "TORAGS HELM", category: "Barrows", hint: "Barrows brother with flail weapons" },
  { word: "TORAGS PLATEBODY", category: "Barrows", hint: "Highest prayer bonus barrows body" },
  { word: "VERACS HELM", category: "Barrows", hint: "Barrows set that ignores prayer" },
  { word: "GUTHANS HELM", category: "Barrows", hint: "Barrows set that heals the wearer" },
  { word: "GUTHANS WARSPEAR", category: "Barrows", hint: "Heals hp on hit when full set worn" },
  { word: "AHRIMS HOOD", category: "Barrows", hint: "Magic barrows brother, robes set" },
  { word: "KARILS COIF", category: "Barrows", hint: "Ranged barrows brother with crossbow" },
  { word: "BARROWS", category: "Barrows", hint: "Crypt beneath Morytania housing six brothers" },

  // God Wars Dungeon Armour
  { word: "BANDOS CHESTPLATE", category: "Armour", hint: "Brown armour from General Graardor" },
  { word: "BANDOS TASSETS", category: "Armour", hint: "BIS leg armour from General Graardor" },
  { word: "BANDOS BOOTS", category: "Armour", hint: "Brown boots from Bandos followers" },
  { word: "ARMADYL HELMET", category: "Armour", hint: "White ranged helmet from Kree Arra" },
  { word: "ARMADYL CHESTPLATE", category: "Armour", hint: "White ranged body from K'ril's aviansie" },
  { word: "SARADOMIN SWORD", category: "Weapons", hint: "Blue sword from Commander Zilyana" },

  // Nex Armour
  { word: "TORVA FULL HELM", category: "Armour", hint: "Nex melee helmet, best-in-slot head" },
  { word: "TORVA PLATEBODY", category: "Armour", hint: "BIS melee body from Nex, dark blue" },
  { word: "TORVA PLATELEGS", category: "Armour", hint: "BIS melee legs from Nex, dark blue" },
  { word: "ZARYTE VAMBRACES", category: "Armour", hint: "Nex ranged gloves, purple" },

  // Void & Special Sets
  { word: "VOID KNIGHT TOP", category: "Armour", hint: "White armour for all combat styles, from pest control" },
  { word: "VOID KNIGHT ROBE", category: "Armour", hint: "Void legs piece from Pest Control minigame" },
  { word: "VOID MELEE HELM", category: "Armour", hint: "Void helmet for melee, has horns" },
  { word: "FIGHTER TORSO", category: "Armour", hint: "Barbarian Assault reward body armour" },
  { word: "OBSIDIAN PLATEBODY", category: "Armour", hint: "Volcanic TzHaar armour, lava black" },
  { word: "OBSIDIAN HELM", category: "Armour", hint: "From the TzHaar city, fiery appearance" },

  // Justiciar & Inquisitor
  { word: "JUSTICIAR FACEGUARD", category: "Armour", hint: "Theatre of Blood helmet, reduces damage taken" },
  { word: "JUSTICIAR CHESTGUARD", category: "Armour", hint: "TOB body piece with passive defence buff" },
  { word: "JUSTICIAR LEGGUARDS", category: "Armour", hint: "TOB legs, with set effect reducing damage" },
  { word: "INQUISITORS HELM", category: "Armour", hint: "Dark red helm, best vs crush defence" },
  { word: "INQUISITORS HAUBERK", category: "Armour", hint: "Body armour with bonus vs crush style" },

  // Weapons
  { word: "ABYSSAL WHIP", category: "Weapons", hint: "Iconic slash weapon from abyssal demons" },
  { word: "DRAGON SCIMITAR", category: "Weapons", hint: "Fast slash weapon from Monkey Madness" },
  { word: "RUNE SCIMITAR", category: "Weapons", hint: "Best F2P fast weapon, blue curved blade" },
  { word: "ARMADYL GODSWORD", category: "Weapons", hint: "Spec boosts max hit by 37.5%" },
  { word: "BANDOS GODSWORD", category: "Weapons", hint: "Spec drains defence and prayer" },
  { word: "SARADOMIN GODSWORD", category: "Weapons", hint: "Spec heals hp and prayer points" },
  { word: "ZAMORAK GODSWORD", category: "Weapons", hint: "Spec freezes the opponent in place" },
  { word: "ELDER MAUL", category: "Weapons", hint: "Chambers of Xeric crush weapon" },
  { word: "TWISTED BOW", category: "Weapons", hint: "Scales with enemy magic level, from CoX" },
  { word: "SCYTHE OF VITUR", category: "Weapons", hint: "Theatre of Blood weapon hits 3 targets" },
  { word: "TOXIC BLOWPIPE", category: "Weapons", hint: "Fast ranged weapon using scales and darts" },
  { word: "DRAGON HUNTER LANCE", category: "Weapons", hint: "Extra bonus against draconic creatures" },
  { word: "BERSERKER NECKLACE", category: "Items", hint: "Increases obsidian weapon damage" },
  { word: "AMULET OF FURY", category: "Items", hint: "Onyx amulet, balanced combat stats" },
  { word: "AMULET OF TORTURE", category: "Items", hint: "Zenyte amulet, best melee neck slot" },
  { word: "BERSERKER RING", category: "Items", hint: "Dagannoth Rex drop, imbued for melee" },
  { word: "PRIMORDIAL BOOTS", category: "Items", hint: "BIS melee boots, from Cerberus" },
  { word: "PEGASIAN BOOTS", category: "Items", hint: "BIS ranged boots, from Cerberus" },
  { word: "ETERNAL BOOTS", category: "Items", hint: "BIS magic boots, from Cerberus" },
  { word: "GRANITE MAUL", category: "Weapons", hint: "Fast spec weapon, popular for pking" },
  { word: "FIRE CAPE", category: "Items", hint: "Reward for defeating Jad in Fight Caves" },
  { word: "INFERNAL CAPE", category: "Items", hint: "Best melee cape, from defeating Zuk" },
  { word: "AVERNIC DEFENDER", category: "Items", hint: "Upgrade to dragon defender, from TOB" },
  { word: "DRAGONFIRE SHIELD", category: "Items", hint: "Anti-dragon shield upgraded with vials" },
  { word: "SERPENTINE HELM", category: "Items", hint: "From Zulrah, provides venom immunity" },

  // Bosses
  { word: "ZULRAH", category: "Bosses", hint: "Serpent boss with three phases: melee, mage, range" },
  { word: "VORKATH", category: "Bosses", hint: "Blue undead dragon on Ungael island" },
  { word: "CERBERUS", category: "Bosses", hint: "Three-headed hellhound, drops primordial crystal" },
  { word: "HYDRA", category: "Bosses", hint: "Four-headed dragon boss in Karuulm Slayer Dungeon" },
  { word: "KRAKEN", category: "Bosses", hint: "Tentacled sea monster boss in cave" },
  { word: "CORPOREAL BEAST", category: "Bosses", hint: "Massive beast requiring corp spear to damage effectively" },
  { word: "GIANT MOLE", category: "Bosses", hint: "Underground boss beneath Falador Park" },
  { word: "KALPHITE QUEEN", category: "Bosses", hint: "Desert boss that changes forms twice" },
  { word: "GENERAL GRAARDOR", category: "Bosses", hint: "Bandos general in God Wars Dungeon" },
  { word: "COMMANDER ZILYANA", category: "Bosses", hint: "Saradomin commander in God Wars Dungeon" },
  { word: "KREEARRA", category: "Bosses", hint: "Armadyl general, aviansie in God Wars" },
  { word: "KRIL TSUTSAROTH", category: "Bosses", hint: "K'ril, Zamorak's general in God Wars" },
  { word: "DAGANNOTH REX", category: "Bosses", hint: "Melee dagannoth king in Waterbirth Island" },
  { word: "DAGANNOTH PRIME", category: "Bosses", hint: "Magic dagannoth king in Waterbirth Island" },
  { word: "DAGANNOTH SUPREME", category: "Bosses", hint: "Ranged dagannoth king in Waterbirth Island" },
  { word: "SARACHNIS", category: "Bosses", hint: "Giant spider boss in Forthos Dungeon" },
  { word: "GROTESQUE GUARDIANS", category: "Bosses", hint: "Gargoyle duo boss on Slayer Tower roof" },
  { word: "CHAOS ELEMENTAL", category: "Bosses", hint: "Wilderness boss that unequips your gear" },
  { word: "KING BLACK DRAGON", category: "Bosses", hint: "Three-headed black dragon in the Wilderness" },
  { word: "NEX", category: "Bosses", hint: "Ancient Prison boss who drops torva and zaryte" },
  { word: "NIGHTMARE", category: "Bosses", hint: "Sleeper boss in Slepe, drops mace and staff" },
  { word: "SCORPIA", category: "Bosses", hint: "Wilderness scorpion boss, drops odium and malediction" },

  // Raids
  { word: "CHAMBERS OF XERIC", category: "Raids", hint: "First OSRS raid, located in Kebos Lowlands" },
  { word: "THEATRE OF BLOOD", category: "Raids", hint: "Vampyre raid in Ver Sinhaza, second OSRS raid" },
  { word: "TOMBS OF AMASCUT", category: "Raids", hint: "Kharidian desert raid, Nex-era loot" },
  { word: "INFERNO", category: "Raids", hint: "Hardest PvE challenge, 69 waves, defeat Zuk" },

  // Skills
  { word: "WOODCUTTING", category: "Skills", hint: "Chop trees to gather logs" },
  { word: "MINING", category: "Skills", hint: "Extract ores from rock formations" },
  { word: "SMITHING", category: "Skills", hint: "Craft metal armour and weapons" },
  { word: "FISHING", category: "Skills", hint: "Catch fish from water bodies" },
  { word: "COOKING", category: "Skills", hint: "Prepare raw food to restore health" },
  { word: "FIREMAKING", category: "Skills", hint: "Light fires with logs and a tinderbox" },
  { word: "CRAFTING", category: "Skills", hint: "Create jewellery, armour, and glassware" },
  { word: "FLETCHING", category: "Skills", hint: "Make bows, arrows, and crossbows" },
  { word: "HERBLORE", category: "Skills", hint: "Mix potions from herbs and secondary ingredients" },
  { word: "AGILITY", category: "Skills", hint: "Run obstacle courses to restore run energy faster" },
  { word: "THIEVING", category: "Skills", hint: "Pickpocket NPCs and steal from market stalls" },
  { word: "SLAYER", category: "Skills", hint: "Kill assigned monsters from a Slayer master" },
  { word: "FARMING", category: "Skills", hint: "Grow crops and trees in patches" },
  { word: "RUNECRAFTING", category: "Skills", hint: "Craft runes from essence at altars" },
  { word: "CONSTRUCTION", category: "Skills", hint: "Build and furnish your player-owned house" },
  { word: "PRAYER", category: "Skills", hint: "Bury bones to unlock combat blessings" },
  { word: "MAGIC", category: "Skills", hint: "Cast spells using runes" },
  { word: "RANGED", category: "Skills", hint: "Attack from a distance with bows and crossbows" },

  // Locations
  { word: "LUMBRIDGE", category: "Locations", hint: "Starting town in OSRS, castle by a river" },
  { word: "VARROCK", category: "Locations", hint: "Largest city, home of the Grand Exchange" },
  { word: "FALADOR", category: "Locations", hint: "White knight city, home of the palace" },
  { word: "ARDOUGNE", category: "Locations", hint: "Large city with a famous zoo" },
  { word: "CAMELOT", category: "Locations", hint: "Castle associated with the Knights of the Round Table" },
  { word: "YANILLE", category: "Locations", hint: "Southern city home to the Wizards Guild" },
  { word: "KELDAGRIM", category: "Locations", hint: "Underground dwarven city north of Rellekka" },
  { word: "GRAND EXCHANGE", category: "Locations", hint: "Central trading hub in Varrock" },
  { word: "EDGEVILLE", category: "Locations", hint: "Small town on the edge of the Wilderness" },
  { word: "KARAMJA", category: "Locations", hint: "Tropical island south of the main continent" },
  { word: "MORYTANIA", category: "Locations", hint: "Undead-infested swamp region east of Canifis" },
  { word: "ZEAH", category: "Locations", hint: "New continent added in 2016, home of the Kourend kingdom" },
  { word: "FOSSIL ISLAND", category: "Locations", hint: "Members-only island with museum ship and wyverns" },
  { word: "RELLEKKA", category: "Locations", hint: "Viking-themed town, home of Fremennik people" },
  { word: "PRIFFDDINAS", category: "Locations", hint: "Elven city, accessible after Song of the Elves" },

  // NPCs & Misc
  { word: "ABYSSAL DEMON", category: "Monsters", hint: "Slayer creature that drops the iconic whip" },
  { word: "BLUE DRAGON", category: "Monsters", hint: "Fire-breathing dragon in Taverley Dungeon" },
  { word: "BLACK DEMON", category: "Monsters", hint: "Demon slayer task found in many dungeons" },
  { word: "FIRE GIANT", category: "Monsters", hint: "Large giant found in Waterfall Dungeon" },
  { word: "DARK BEAST", category: "Monsters", hint: "High level slayer creature dropping dark bows" },
  { word: "SPIRITUAL MAGE", category: "Monsters", hint: "Drops clue scrolls and god items in GWD" },
  { word: "NIEVE", category: "NPCs", hint: "Advanced Slayer master in Gnome Stronghold" },
  { word: "DURADEL", category: "NPCs", hint: "Highest level Slayer master in Shilo Village" },
  { word: "TURAEL", category: "NPCs", hint: "Lowest level Slayer master in Burthorpe" },
  { word: "CHAELDAR", category: "NPCs", hint: "Slayer master in the Lost City of Zanaris" },

  // Potions & Consumables
  { word: "SARADOMIN BREW", category: "Items", hint: "Heals HP above max but drains combat stats" },
  { word: "SUPER RESTORE", category: "Items", hint: "Restores all drained stats including prayer" },
  { word: "PRAYER POTION", category: "Items", hint: "Restores prayer points when drunk" },
  { word: "STAMINA POTION", category: "Items", hint: "Drains run energy slowly for four minutes" },
  { word: "SHARK", category: "Items", hint: "Heals 20 hp, popular mid-tier food" },
  { word: "ANGLERFISH", category: "Items", hint: "Heals above maximum hitpoints when eaten" },

  // Minigames
  { word: "BARBARIAN ASSAULT", category: "Minigames", hint: "Co-op minigame rewarding Fighter Torso" },
  { word: "PEST CONTROL", category: "Minigames", hint: "Defend the void knight from attacking monsters" },
  { word: "CASTLE WARS", category: "Minigames", hint: "Team capture-the-flag style minigame" },
  { word: "FIGHT CAVES", category: "Minigames", hint: "Solo wave challenge ending with TzTok-Jad" },
  { word: "BLAST FURNACE", category: "Minigames", hint: "Smithing minigame using half the coal" },
];

export function getRandomWord(): WordEntry {
  const idx = Math.floor(Math.random() * WORD_LIST.length);
  return WORD_LIST[idx];
}
