export interface ArmorTier {
  name: string;
  color: string;
  minLevel: number;
  maxLevel: number;
  images: {
    helm: string;
    body: string;
    legs: string;
    gloves: string;
    boots: string;
    weapon: string;
  };
}

const W = "https://oldschool.runescape.wiki/w/Special:FilePath/";

export const ARMOR_TIERS: ArmorTier[] = [
  {
    name: "Leather",
    color: "#8b6914",
    minLevel: 1,
    maxLevel: 4,
    images: {
      helm:    W + "Leather_cowl.png",
      body:    W + "Leather_body.png",
      legs:    W + "Leather_chaps.png",
      gloves:  W + "Leather_gloves.png",
      boots:   W + "Leather_boots.png",
      weapon:  W + "Bronze_dagger.png",
    },
  },
  {
    name: "Bronze",
    color: "#a0522d",
    minLevel: 5,
    maxLevel: 9,
    images: {
      helm:    W + "Bronze_full_helm.png",
      body:    W + "Bronze_platebody.png",
      legs:    W + "Bronze_platelegs.png",
      gloves:  W + "Bronze_gloves.png",
      boots:   W + "Bronze_boots.png",
      weapon:  W + "Bronze_sword.png",
    },
  },
  {
    name: "Iron",
    color: "#787878",
    minLevel: 10,
    maxLevel: 14,
    images: {
      helm:    W + "Iron_full_helm.png",
      body:    W + "Iron_platebody.png",
      legs:    W + "Iron_platelegs.png",
      gloves:  W + "Iron_gloves.png",
      boots:   W + "Iron_boots.png",
      weapon:  W + "Iron_sword.png",
    },
  },
  {
    name: "Steel",
    color: "#b8c0cc",
    minLevel: 15,
    maxLevel: 19,
    images: {
      helm:    W + "Steel_full_helm.png",
      body:    W + "Steel_platebody.png",
      legs:    W + "Steel_platelegs.png",
      gloves:  W + "Steel_gloves.png",
      boots:   W + "Steel_boots.png",
      weapon:  W + "Steel_sword.png",
    },
  },
  {
    name: "Black",
    color: "#3a3a5c",
    minLevel: 20,
    maxLevel: 29,
    images: {
      helm:    W + "Black_full_helm.png",
      body:    W + "Black_platebody.png",
      legs:    W + "Black_platelegs.png",
      gloves:  W + "Black_gloves.png",
      boots:   W + "Black_boots.png",
      weapon:  W + "Black_sword.png",
    },
  },
  {
    name: "Mithril",
    color: "#6464c8",
    minLevel: 30,
    maxLevel: 39,
    images: {
      helm:    W + "Mithril_full_helm.png",
      body:    W + "Mithril_platebody.png",
      legs:    W + "Mithril_platelegs.png",
      gloves:  W + "Mithril_gloves.png",
      boots:   W + "Mithril_boots.png",
      weapon:  W + "Mithril_sword.png",
    },
  },
  {
    name: "Adamant",
    color: "#228b22",
    minLevel: 40,
    maxLevel: 49,
    images: {
      helm:    W + "Adamant_full_helm.png",
      body:    W + "Adamant_platebody.png",
      legs:    W + "Adamant_platelegs.png",
      gloves:  W + "Adamant_gloves.png",
      boots:   W + "Adamant_boots.png",
      weapon:  W + "Adamant_sword.png",
    },
  },
  {
    name: "Rune",
    color: "#4169e1",
    minLevel: 50,
    maxLevel: 59,
    images: {
      helm:    W + "Rune_full_helm.png",
      body:    W + "Rune_platebody.png",
      legs:    W + "Rune_platelegs.png",
      gloves:  W + "Rune_gloves.png",
      boots:   W + "Rune_boots.png",
      weapon:  W + "Rune_scimitar.png",
    },
  },
  {
    name: "Dragon",
    color: "#cc2222",
    minLevel: 60,
    maxLevel: 64,
    images: {
      helm:    W + "Dragon_full_helm.png",
      body:    W + "Dragon_platebody.png",
      legs:    W + "Dragon_platelegs.png",
      gloves:  W + "Dragon_gloves.png",
      boots:   W + "Dragon_boots.png",
      weapon:  W + "Dragon_scimitar.png",
    },
  },
  {
    name: "Barrows",
    color: "#2f4f4f",
    minLevel: 65,
    maxLevel: 69,
    images: {
      helm:    W + "Dharok%27s_helm.png",
      body:    W + "Dharok%27s_platebody.png",
      legs:    W + "Dharok%27s_platelegs.png",
      gloves:  W + "Barrows_gloves.png",
      boots:   W + "Steadfast_boots.png",
      weapon:  W + "Dharok%27s_greataxe.png",
    },
  },
  {
    name: "Bandos",
    color: "#c8a000",
    minLevel: 70,
    maxLevel: 74,
    images: {
      helm:    W + "Neitiznot_helm.png",
      body:    W + "Bandos_chestplate.png",
      legs:    W + "Bandos_tassets.png",
      gloves:  W + "Ferocious_gloves.png",
      boots:   W + "Bandos_boots.png",
      weapon:  W + "Bandos_godsword.png",
    },
  },
  {
    name: "Torva",
    color: "#5533cc",
    minLevel: 75,
    maxLevel: 79,
    images: {
      helm:    W + "Torva_full_helm.png",
      body:    W + "Torva_platebody.png",
      legs:    W + "Torva_platelegs.png",
      gloves:  W + "Ferocious_gloves.png",
      boots:   W + "Primordial_boots.png",
      weapon:  W + "Scythe_of_vitur.png",
    },
  },
  {
    name: "Justiciar",
    color: "#9090d0",
    minLevel: 80,
    maxLevel: 84,
    images: {
      helm:    W + "Justiciar_faceguard.png",
      body:    W + "Justiciar_chestguard.png",
      legs:    W + "Justiciar_legguards.png",
      gloves:  W + "Ferocious_gloves.png",
      boots:   W + "Primordial_boots.png",
      weapon:  W + "Elder_maul.png",
    },
  },
  {
    name: "Inquisitor's",
    color: "#cc2266",
    minLevel: 85,
    maxLevel: 89,
    images: {
      helm:    W + "Inquisitor%27s_helm.png",
      body:    W + "Inquisitor%27s_hauberk.png",
      legs:    W + "Inquisitor%27s_plateskirt.png",
      gloves:  W + "Ferocious_gloves.png",
      boots:   W + "Primordial_boots.png",
      weapon:  W + "Elder_maul.png",
    },
  },
  {
    name: "Crystal",
    color: "#00cccc",
    minLevel: 90,
    maxLevel: 94,
    images: {
      helm:    W + "Crystal_helm.png",
      body:    W + "Crystal_body.png",
      legs:    W + "Crystal_legs.png",
      gloves:  W + "Ferocious_gloves.png",
      boots:   W + "Primordial_boots.png",
      weapon:  W + "Bow_of_faerdhinen_%28c%29.png",
    },
  },
  {
    name: "Masori",
    color: "#ffd700",
    minLevel: 95,
    maxLevel: 99,
    images: {
      helm:    W + "Torva_full_helm.png",
      body:    W + "Torva_platebody.png",
      legs:    W + "Torva_platelegs.png",
      gloves:  W + "Ferocious_gloves.png",
      boots:   W + "Primordial_boots.png",
      weapon:  W + "Scythe_of_vitur.png",
    },
  },
];

export function getArmorTierByLevel(level: number): ArmorTier {
  return (
    ARMOR_TIERS.find((t) => level >= t.minLevel && level <= t.maxLevel) ||
    ARMOR_TIERS[ARMOR_TIERS.length - 1]
  );
}
