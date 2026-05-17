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

export const ARMOR_TIERS: ArmorTier[] = [
  {
    name: "Bronze",
    color: "#a0522d",
    minLevel: 1,
    maxLevel: 4,
    images: {
      helm: "https://oldschool.runescape.wiki/images/Bronze_full_helm.png",
      body: "https://oldschool.runescape.wiki/images/Bronze_platebody.png",
      legs: "https://oldschool.runescape.wiki/images/Bronze_platelegs.png",
      gloves: "https://oldschool.runescape.wiki/images/Bronze_gauntlets.png",
      boots: "https://oldschool.runescape.wiki/images/Bronze_boots.png",
      weapon: "https://oldschool.runescape.wiki/images/Bronze_sword.png"
    }
  },
  {
    name: "Iron",
    color: "#787878",
    minLevel: 5,
    maxLevel: 9,
    images: {
      helm: "https://oldschool.runescape.wiki/images/Iron_full_helm.png",
      body: "https://oldschool.runescape.wiki/images/Iron_platebody.png",
      legs: "https://oldschool.runescape.wiki/images/Iron_platelegs.png",
      gloves: "https://oldschool.runescape.wiki/images/Iron_gauntlets.png",
      boots: "https://oldschool.runescape.wiki/images/Iron_boots.png",
      weapon: "https://oldschool.runescape.wiki/images/Iron_sword.png"
    }
  },
  {
    name: "Steel",
    color: "#b8c0cc",
    minLevel: 10,
    maxLevel: 19,
    images: {
      helm: "https://oldschool.runescape.wiki/images/Steel_full_helm.png",
      body: "https://oldschool.runescape.wiki/images/Steel_platebody.png",
      legs: "https://oldschool.runescape.wiki/images/Steel_platelegs.png",
      gloves: "https://oldschool.runescape.wiki/images/Steel_gauntlets.png",
      boots: "https://oldschool.runescape.wiki/images/Steel_boots.png",
      weapon: "https://oldschool.runescape.wiki/images/Steel_sword.png"
    }
  },
  {
    name: "Black",
    color: "#1a1a2e",
    minLevel: 20,
    maxLevel: 29,
    images: {
      helm: "https://oldschool.runescape.wiki/images/Black_full_helm.png",
      body: "https://oldschool.runescape.wiki/images/Black_platebody.png",
      legs: "https://oldschool.runescape.wiki/images/Black_platelegs.png",
      gloves: "https://oldschool.runescape.wiki/images/Black_gauntlets.png",
      boots: "https://oldschool.runescape.wiki/images/Black_boots.png",
      weapon: "https://oldschool.runescape.wiki/images/Black_sword.png"
    }
  },
  {
    name: "Mithril",
    color: "#6464c8",
    minLevel: 30,
    maxLevel: 39,
    images: {
      helm: "https://oldschool.runescape.wiki/images/Mithril_full_helm.png",
      body: "https://oldschool.runescape.wiki/images/Mithril_platebody.png",
      legs: "https://oldschool.runescape.wiki/images/Mithril_platelegs.png",
      gloves: "https://oldschool.runescape.wiki/images/Mithril_gauntlets.png",
      boots: "https://oldschool.runescape.wiki/images/Mithril_boots.png",
      weapon: "https://oldschool.runescape.wiki/images/Mithril_sword.png"
    }
  },
  {
    name: "Adamant",
    color: "#228b22",
    minLevel: 40,
    maxLevel: 49,
    images: {
      helm: "https://oldschool.runescape.wiki/images/Adamant_full_helm.png",
      body: "https://oldschool.runescape.wiki/images/Adamant_platebody.png",
      legs: "https://oldschool.runescape.wiki/images/Adamant_platelegs.png",
      gloves: "https://oldschool.runescape.wiki/images/Adamant_gauntlets.png",
      boots: "https://oldschool.runescape.wiki/images/Adamant_boots.png",
      weapon: "https://oldschool.runescape.wiki/images/Adamant_sword.png"
    }
  },
  {
    name: "Rune",
    color: "#4169e1",
    minLevel: 50,
    maxLevel: 59,
    images: {
      helm: "https://oldschool.runescape.wiki/images/Rune_full_helm.png",
      body: "https://oldschool.runescape.wiki/images/Rune_platebody.png",
      legs: "https://oldschool.runescape.wiki/images/Rune_platelegs.png",
      gloves: "https://oldschool.runescape.wiki/images/Rune_gauntlets.png",
      boots: "https://oldschool.runescape.wiki/images/Rune_boots.png",
      weapon: "https://oldschool.runescape.wiki/images/Rune_sword.png"
    }
  },
  {
    name: "Dragon",
    color: "#cc2222",
    minLevel: 60,
    maxLevel: 64,
    images: {
      helm: "https://oldschool.runescape.wiki/images/Dragon_full_helm.png",
      body: "https://oldschool.runescape.wiki/images/Dragon_platebody.png",
      legs: "https://oldschool.runescape.wiki/images/Dragon_platelegs.png",
      gloves: "https://oldschool.runescape.wiki/images/Dragon_gauntlets.png",
      boots: "https://oldschool.runescape.wiki/images/Dragon_boots.png",
      weapon: "https://oldschool.runescape.wiki/images/Dragon_scimitar.png"
    }
  },
  {
    name: "Barrows",
    color: "#2f4f4f",
    minLevel: 65,
    maxLevel: 69,
    images: {
      helm: "https://oldschool.runescape.wiki/images/Dharok%27s_helm.png",
      body: "https://oldschool.runescape.wiki/images/Dharok%27s_platebody.png",
      legs: "https://oldschool.runescape.wiki/images/Dharok%27s_platelegs.png",
      gloves: "https://oldschool.runescape.wiki/images/Barrows_gloves.png",
      boots: "https://oldschool.runescape.wiki/images/Steadfast_boots.png",
      weapon: "https://oldschool.runescape.wiki/images/Dharok%27s_greataxe.png"
    }
  },
  {
    name: "Bandos",
    color: "#c8a000",
    minLevel: 70,
    maxLevel: 74,
    images: {
      helm: "https://oldschool.runescape.wiki/images/Neitiznot_helm.png",
      body: "https://oldschool.runescape.wiki/images/Bandos_chestplate.png",
      legs: "https://oldschool.runescape.wiki/images/Bandos_tassets.png",
      gloves: "https://oldschool.runescape.wiki/images/Ferocious_gloves.png",
      boots: "https://oldschool.runescape.wiki/images/Bandos_boots.png",
      weapon: "https://oldschool.runescape.wiki/images/Bandos_godsword.png"
    }
  },
  {
    name: "Torva",
    color: "#1a0066",
    minLevel: 75,
    maxLevel: 79,
    images: {
      helm: "https://oldschool.runescape.wiki/images/Torva_full_helm.png",
      body: "https://oldschool.runescape.wiki/images/Torva_platebody.png",
      legs: "https://oldschool.runescape.wiki/images/Torva_platelegs.png",
      gloves: "https://oldschool.runescape.wiki/images/Ferocious_gloves.png",
      boots: "https://oldschool.runescape.wiki/images/Primordial_boots.png",
      weapon: "https://oldschool.runescape.wiki/images/Scythe_of_vitur.png"
    }
  },
  {
    name: "Justiciar",
    color: "#9090d0",
    minLevel: 80,
    maxLevel: 84,
    images: {
      helm: "https://oldschool.runescape.wiki/images/Justiciar_faceguard.png",
      body: "https://oldschool.runescape.wiki/images/Justiciar_chestguard.png",
      legs: "https://oldschool.runescape.wiki/images/Justiciar_legguards.png",
      gloves: "https://oldschool.runescape.wiki/images/Ferocious_gloves.png",
      boots: "https://oldschool.runescape.wiki/images/Primordial_boots.png",
      weapon: "https://oldschool.runescape.wiki/images/Elder_maul.png"
    }
  },
  {
    name: "Inquisitor's",
    color: "#800040",
    minLevel: 85,
    maxLevel: 89,
    images: {
      helm: "https://oldschool.runescape.wiki/images/Inquisitor%27s_helm.png",
      body: "https://oldschool.runescape.wiki/images/Inquisitor%27s_hauberk.png",
      legs: "https://oldschool.runescape.wiki/images/Inquisitor%27s_plateskirt.png",
      gloves: "https://oldschool.runescape.wiki/images/Ferocious_gloves.png",
      boots: "https://oldschool.runescape.wiki/images/Primordial_boots.png",
      weapon: "https://oldschool.runescape.wiki/images/Elder_maul.png"
    }
  },
  {
    name: "Crystal",
    color: "#00cccc",
    minLevel: 90,
    maxLevel: 94,
    images: {
      helm: "https://oldschool.runescape.wiki/images/Crystal_helm.png",
      body: "https://oldschool.runescape.wiki/images/Crystal_body.png",
      legs: "https://oldschool.runescape.wiki/images/Crystal_legs.png",
      gloves: "https://oldschool.runescape.wiki/images/Ferocious_gloves.png",
      boots: "https://oldschool.runescape.wiki/images/Primordial_boots.png",
      weapon: "https://oldschool.runescape.wiki/images/Twisted_bow.png"
    }
  },
  {
    name: "Masori",
    color: "#ffd700",
    minLevel: 95,
    maxLevel: 99,
    images: {
      helm: "https://oldschool.runescape.wiki/images/Torva_full_helm.png",
      body: "https://oldschool.runescape.wiki/images/Torva_platebody.png",
      legs: "https://oldschool.runescape.wiki/images/Torva_platelegs.png",
      gloves: "https://oldschool.runescape.wiki/images/Ferocious_gloves.png",
      boots: "https://oldschool.runescape.wiki/images/Primordial_boots.png",
      weapon: "https://oldschool.runescape.wiki/images/Scythe_of_vitur.png"
    }
  }
];

export function getArmorTierByLevel(level: number): ArmorTier {
  return ARMOR_TIERS.find(t => level >= t.minLevel && level <= t.maxLevel) || ARMOR_TIERS[ARMOR_TIERS.length - 1];
}
