import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { ArmorTier } from "@/constants/xp";

interface HangmanFigureProps {
  wrongGuesses: number;
  armorTier: ArmorTier;
}

// Piece indices: 0=helm, 1=body, 2=legs, 3=gloves+arms, 4=boots, 5=weapon
export default function HangmanFigure({ wrongGuesses, armorTier }: HangmanFigureProps) {
  const c = armorTier.color;
  const c2 = armorTier.secondaryColor;
  const show = (piece: number) => wrongGuesses > piece;

  return (
    <View style={styles.container}>
      {/* Gallows */}
      <View style={[styles.gallowsBase]} />
      <View style={[styles.gallowsPost]} />
      <View style={[styles.gallowsBeam]} />
      <View style={[styles.gallowsRope]} />

      {/* Wrong guess 1: HELM */}
      {show(0) && (
        <>
          {/* Helm visor */}
          <View style={[styles.helmBase, { backgroundColor: c, borderColor: c2 }]} />
          <View style={[styles.helmVisor, { backgroundColor: c2 }]} />
          <View style={[styles.helmCrest, { backgroundColor: c }]} />
        </>
      )}

      {/* Wrong guess 2: PLATEBODY */}
      {show(1) && (
        <>
          <View style={[styles.body, { backgroundColor: c, borderColor: c2 }]} />
          <View style={[styles.bodyDetail, { backgroundColor: c2 }]} />
          {/* Arms attached to body */}
          <View style={[styles.leftArm, { backgroundColor: c, borderColor: c2 }]} />
          <View style={[styles.rightArm, { backgroundColor: c, borderColor: c2 }]} />
        </>
      )}

      {/* Wrong guess 3: PLATELEGS */}
      {show(2) && (
        <>
          <View style={[styles.leftLeg, { backgroundColor: c, borderColor: c2 }]} />
          <View style={[styles.rightLeg, { backgroundColor: c, borderColor: c2 }]} />
        </>
      )}

      {/* Wrong guess 4: GLOVES */}
      {show(3) && (
        <>
          <View style={[styles.leftGlove, { backgroundColor: c, borderColor: c2 }]} />
          <View style={[styles.rightGlove, { backgroundColor: c, borderColor: c2 }]} />
        </>
      )}

      {/* Wrong guess 5: BOOTS */}
      {show(4) && (
        <>
          <View style={[styles.leftBoot, { backgroundColor: c, borderColor: c2 }]} />
          <View style={[styles.rightBoot, { backgroundColor: c, borderColor: c2 }]} />
        </>
      )}

      {/* Wrong guess 6: WEAPON (sword held in right hand) */}
      {show(5) && (
        <>
          <View style={[styles.weaponBlade, { backgroundColor: c }]} />
          <View style={[styles.weaponGuard, { backgroundColor: c2 }]} />
          <View style={[styles.weaponHandle, { backgroundColor: "#8b6914" }]} />
        </>
      )}

      {/* Armor tier label */}
      <Text style={[styles.tierLabel, { color: c }]}>{armorTier.name}</Text>
    </View>
  );
}

// Layout origin: container is 180 wide × 210 tall
// Gallows post left edge at x=18, top at y=0
// Figure center x=112, rope end y=30
const styles = StyleSheet.create({
  container: {
    width: 180,
    height: 210,
    position: "relative",
  },
  // Gallows
  gallowsBase: {
    position: "absolute",
    left: 0,
    bottom: 14,
    width: 180,
    height: 8,
    backgroundColor: "#5a3a1a",
    borderRadius: 2,
  },
  gallowsPost: {
    position: "absolute",
    left: 18,
    top: 0,
    width: 10,
    height: 192,
    backgroundColor: "#5a3a1a",
    borderRadius: 2,
  },
  gallowsBeam: {
    position: "absolute",
    left: 18,
    top: 0,
    width: 94,
    height: 10,
    backgroundColor: "#5a3a1a",
    borderRadius: 2,
  },
  gallowsRope: {
    position: "absolute",
    left: 107,
    top: 10,
    width: 5,
    height: 22,
    backgroundColor: "#8b6914",
    borderRadius: 1,
  },

  // HEAD: helm
  // Center at x=112, top at y=32
  helmBase: {
    position: "absolute",
    left: 96,
    top: 32,
    width: 32,
    height: 28,
    borderWidth: 2,
    borderRadius: 4,
  },
  helmVisor: {
    position: "absolute",
    left: 101,
    top: 42,
    width: 22,
    height: 10,
    borderRadius: 2,
    opacity: 0.6,
  },
  helmCrest: {
    position: "absolute",
    left: 108,
    top: 27,
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  // BODY: platebody
  // Starts just below helm (y=60)
  body: {
    position: "absolute",
    left: 98,
    top: 60,
    width: 28,
    height: 38,
    borderWidth: 2,
    borderRadius: 3,
  },
  bodyDetail: {
    position: "absolute",
    left: 107,
    top: 66,
    width: 10,
    height: 4,
    borderRadius: 2,
    opacity: 0.6,
  },
  // Arms attached to body sides
  leftArm: {
    position: "absolute",
    left: 74,
    top: 64,
    width: 24,
    height: 10,
    borderWidth: 2,
    borderRadius: 3,
    transform: [{ rotate: "15deg" }],
  },
  rightArm: {
    position: "absolute",
    left: 126,
    top: 64,
    width: 24,
    height: 10,
    borderWidth: 2,
    borderRadius: 3,
    transform: [{ rotate: "-15deg" }],
  },

  // LEGS: platelegs (y=98)
  leftLeg: {
    position: "absolute",
    left: 95,
    top: 98,
    width: 13,
    height: 44,
    borderWidth: 2,
    borderRadius: 3,
    transform: [{ rotate: "5deg" }],
  },
  rightLeg: {
    position: "absolute",
    left: 116,
    top: 98,
    width: 13,
    height: 44,
    borderWidth: 2,
    borderRadius: 3,
    transform: [{ rotate: "-5deg" }],
  },

  // GLOVES (at end of arms)
  leftGlove: {
    position: "absolute",
    left: 63,
    top: 62,
    width: 14,
    height: 14,
    borderWidth: 2,
    borderRadius: 7,
  },
  rightGlove: {
    position: "absolute",
    left: 147,
    top: 62,
    width: 14,
    height: 14,
    borderWidth: 2,
    borderRadius: 7,
  },

  // BOOTS (below legs)
  leftBoot: {
    position: "absolute",
    left: 88,
    top: 138,
    width: 18,
    height: 10,
    borderWidth: 2,
    borderRadius: 3,
  },
  rightBoot: {
    position: "absolute",
    left: 112,
    top: 138,
    width: 18,
    height: 10,
    borderWidth: 2,
    borderRadius: 3,
  },

  // WEAPON (sword to the right of body)
  weaponBlade: {
    position: "absolute",
    left: 152,
    top: 50,
    width: 8,
    height: 50,
    borderRadius: 4,
    opacity: 0.9,
  },
  weaponGuard: {
    position: "absolute",
    left: 148,
    top: 96,
    width: 16,
    height: 6,
    borderRadius: 2,
  },
  weaponHandle: {
    position: "absolute",
    left: 153,
    top: 102,
    width: 6,
    height: 18,
    borderRadius: 3,
  },

  tierLabel: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    textAlign: "center",
    fontSize: 11,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1,
    opacity: 0.7,
  },
});
