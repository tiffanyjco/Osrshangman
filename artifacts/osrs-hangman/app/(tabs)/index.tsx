import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Platform,
  Pressable,
  Animated,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from "expo-haptics";
import { Feather } from "@expo/vector-icons";

import HangmanFigure from "@/components/HangmanFigure";
import Keyboard from "@/components/Keyboard";
import { WORD_LIST, WordEntry } from "@/constants/words";
import {
  getLevelFromXp,
  getLevelProgress,
  getArmorTierForLevel,
  getXpForNextLevel,
  getXpForLevel,
  XP_PER_WORD,
  MAX_LEVEL,
  MAX_WRONG_GUESSES,
} from "@/constants/xp";

const STORAGE_KEY = "osrs_hangman_progress";

interface GameProgress {
  totalXp: number;
  level: number;
  wins: number;
  losses: number;
}

function pickWord(exclude?: string): WordEntry {
  const candidates = exclude ? WORD_LIST.filter((w) => w.word !== exclude) : WORD_LIST;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

export default function GameScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const topPad = isWeb ? 67 : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const [progress, setProgress] = useState<GameProgress>({ totalXp: 0, level: 1, wins: 0, losses: 0 });
  const [currentWord, setCurrentWord] = useState<WordEntry>(() => pickWord());
  const [guessedLetters, setGuessedLetters] = useState<Set<string>>(new Set());
  const [gameState, setGameState] = useState<"playing" | "won" | "lost">("playing");
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [levelUpTier, setLevelUpTier] = useState("");

  const levelUpAnim = useRef(new Animated.Value(0)).current;
  const xpGainAnim = useRef(new Animated.Value(0)).current;
  const [xpGainText, setXpGainText] = useState("");

  // Load progress from storage
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((data) => {
      if (data) {
        const saved: GameProgress = JSON.parse(data);
        setProgress(saved);
      }
    });
  }, []);

  const saveProgress = useCallback((p: GameProgress) => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  }, []);

  const level = getLevelFromXp(progress.totalXp);
  const armorTier = getArmorTierForLevel(level);
  const levelProgress = getLevelProgress(progress.totalXp, level);
  const nextLevelXp = getXpForNextLevel(level);
  const currentLevelXp = getXpForLevel(level);
  const xpInLevel = progress.totalXp - currentLevelXp;
  const xpNeeded = nextLevelXp - currentLevelXp;

  const wordLetters = currentWord.word.split("").filter((c) => c !== " ");
  const correctLetters = new Set(
    currentWord.word.split("").filter((c) => c !== " " && guessedLetters.has(c))
  );
  const wrongGuesses = [...guessedLetters].filter(
    (l) => !currentWord.word.includes(l)
  ).length;

  const wordComplete = wordLetters.every((l) => guessedLetters.has(l));
  const gameLost = wrongGuesses >= MAX_WRONG_GUESSES;

  // Trigger level up animation
  const triggerLevelUp = useCallback((newLevel: number, tierName: string) => {
    setLevelUpTier(`Level ${newLevel}! ${tierName} tier unlocked`);
    setShowLevelUp(true);
    Animated.sequence([
      Animated.timing(levelUpAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.delay(2000),
      Animated.timing(levelUpAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start(() => setShowLevelUp(false));
  }, [levelUpAnim]);

  // Show XP gain
  const showXpGain = useCallback((xp: number) => {
    setXpGainText(`+${xp} XP`);
    xpGainAnim.setValue(1);
    Animated.timing(xpGainAnim, { toValue: 0, duration: 1500, useNativeDriver: true }).start();
  }, [xpGainAnim]);

  // Handle game end state
  useEffect(() => {
    if (wordComplete && gameState === "playing") {
      setGameState("won");
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      const xpGain = XP_PER_WORD;
      const newXp = progress.totalXp + xpGain;
      const newLevel = getLevelFromXp(newXp);
      const newProgress: GameProgress = {
        ...progress,
        totalXp: newXp,
        level: newLevel,
        wins: progress.wins + 1,
      };
      setProgress(newProgress);
      saveProgress(newProgress);
      showXpGain(xpGain);

      if (newLevel > level) {
        const newTier = getArmorTierForLevel(newLevel);
        triggerLevelUp(newLevel, newTier.name);
      }
    } else if (gameLost && gameState === "playing") {
      setGameState("lost");
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      const newProgress: GameProgress = { ...progress, losses: progress.losses + 1 };
      setProgress(newProgress);
      saveProgress(newProgress);
    }
  }, [wordComplete, gameLost]);

  const handleGuess = useCallback((letter: string) => {
    if (gameState !== "playing") return;
    const newGuessed = new Set(guessedLetters).add(letter);
    setGuessedLetters(newGuessed);

    if (currentWord.word.includes(letter)) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } else {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  }, [guessedLetters, currentWord, gameState]);

  const nextRound = useCallback(() => {
    setCurrentWord(pickWord(currentWord.word));
    setGuessedLetters(new Set());
    setGameState("playing");
  }, [currentWord]);

  const resetProgress = useCallback(() => {
    const fresh: GameProgress = { totalXp: 0, level: 1, wins: 0, losses: 0 };
    setProgress(fresh);
    saveProgress(fresh);
    nextRound();
  }, [nextRound, saveProgress]);

  // Render word with dashes
  const renderWord = () => {
    return currentWord.word.split("").map((char, idx) => {
      if (char === " ") {
        return <View key={idx} style={styles.letterSpace} />;
      }
      const revealed = guessedLetters.has(char) || gameState !== "playing";
      const isWrong = gameState === "lost" && !guessedLetters.has(char);
      return (
        <View key={idx} style={styles.letterBox}>
          <Text
            style={[
              styles.letterText,
              { color: isWrong ? "#cc2222" : revealed ? "#ffd700" : "transparent" },
            ]}
          >
            {char}
          </Text>
          <View style={[styles.letterUnderline, { backgroundColor: isWrong ? "#cc2222" : "#8b6914" }]} />
        </View>
      );
    });
  };

  // Render skull icons for wrong guesses
  const renderLives = () => {
    const items = [];
    for (let i = 0; i < MAX_WRONG_GUESSES; i++) {
      items.push(
        <View key={i} style={styles.lifeIcon}>
          <Feather
            name={i < wrongGuesses ? "x-circle" : "circle"}
            size={16}
            color={i < wrongGuesses ? "#cc2222" : "#5a3a1a"}
          />
        </View>
      );
    }
    return items;
  };

  return (
    <View style={[styles.screen, { paddingTop: topPad, paddingBottom: bottomPad }]}>
      {/* Header: Level + XP */}
      <View style={styles.header}>
        <View style={[styles.levelBadge, { borderColor: armorTier.color }]}>
          <Text style={styles.levelLabel}>LVL</Text>
          <Text style={[styles.levelNum, { color: armorTier.color }]}>{level}</Text>
        </View>
        <View style={styles.xpBarContainer}>
          <View style={styles.xpBarTrack}>
            <Animated.View
              style={[
                styles.xpBarFill,
                {
                  width: `${Math.round(levelProgress * 100)}%`,
                  backgroundColor: armorTier.color,
                },
              ]}
            />
          </View>
          <Text style={styles.xpBarLabel}>
            {level < MAX_LEVEL
              ? `${xpInLevel} / ${xpNeeded} XP`
              : "MAX LEVEL"}
          </Text>
        </View>
        <View style={styles.statsBox}>
          <Text style={styles.statsText}>{progress.wins}W</Text>
          <Text style={[styles.statsText, { color: "#cc2222" }]}>{progress.losses}L</Text>
        </View>
      </View>

      {/* Hangman Figure */}
      <View style={styles.figureContainer}>
        <HangmanFigure wrongGuesses={wrongGuesses} armorTier={armorTier} />
      </View>

      {/* Word Display */}
      <View style={styles.wordRow}>{renderWord()}</View>

      {/* Category & Hint */}
      <View style={styles.hintArea}>
        <Text style={styles.categoryTag}>{currentWord.category.toUpperCase()}</Text>
        <Text style={styles.hintText} numberOfLines={2}>{currentWord.hint}</Text>
      </View>

      {/* Lives / Wrong guesses */}
      <View style={styles.livesRow}>{renderLives()}</View>

      {/* Keyboard or result overlay */}
      {gameState === "playing" ? (
        <View style={styles.keyboardContainer}>
          <Keyboard
            guessedLetters={guessedLetters}
            correctLetters={correctLetters}
            onGuess={handleGuess}
          />
        </View>
      ) : (
        <View style={styles.resultContainer}>
          {gameState === "won" ? (
            <>
              <Text style={styles.resultTitle}>WORD FOUND!</Text>
              <Text style={styles.resultSub}>+{XP_PER_WORD} XP gained</Text>
            </>
          ) : (
            <>
              <Text style={[styles.resultTitle, { color: "#cc2222" }]}>SLAIN!</Text>
              <Text style={styles.resultSub}>
                The word was: <Text style={{ color: "#ffd700" }}>{currentWord.word}</Text>
              </Text>
            </>
          )}
          <Pressable
            style={[styles.nextBtn, { borderColor: armorTier.color }]}
            onPress={nextRound}
          >
            <Text style={[styles.nextBtnText, { color: armorTier.color }]}>NEXT WORD</Text>
          </Pressable>
          {level >= MAX_LEVEL && (
            <Pressable style={styles.resetBtn} onPress={resetProgress}>
              <Text style={styles.resetBtnText}>RESET PROGRESS</Text>
            </Pressable>
          )}
        </View>
      )}

      {/* Level up toast */}
      {showLevelUp && (
        <Animated.View
          style={[
            styles.levelUpToast,
            { borderColor: armorTier.color, opacity: levelUpAnim },
            {
              transform: [
                {
                  translateY: levelUpAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [20, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <Feather name="arrow-up" size={16} color={armorTier.color} />
          <Text style={[styles.levelUpText, { color: armorTier.color }]}>{levelUpTier}</Text>
        </Animated.View>
      )}

      {/* XP gain float */}
      <Animated.Text
        style={[
          styles.xpFloat,
          {
            opacity: xpGainAnim,
            transform: [
              {
                translateY: xpGainAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-40, 0],
                }),
              },
            ],
          },
        ]}
      >
        {xpGainText}
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#0d0a06",
    alignItems: "center",
    paddingHorizontal: 12,
  },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    gap: 10,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#3a2010",
    marginBottom: 6,
  },
  levelBadge: {
    borderWidth: 2,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    alignItems: "center",
    minWidth: 46,
  },
  levelLabel: {
    fontSize: 9,
    fontFamily: "Inter_700Bold",
    color: "#8a6a4a",
    letterSpacing: 1,
  },
  levelNum: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
    lineHeight: 24,
  },
  xpBarContainer: {
    flex: 1,
    gap: 3,
  },
  xpBarTrack: {
    height: 10,
    backgroundColor: "#2a1a08",
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#5a3a1a",
    overflow: "hidden",
  },
  xpBarFill: {
    height: "100%",
    borderRadius: 5,
  },
  xpBarLabel: {
    fontSize: 9,
    fontFamily: "Inter_400Regular",
    color: "#8a6a4a",
    letterSpacing: 0.5,
  },
  statsBox: {
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
  },
  statsText: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    color: "#4caf50",
  },

  // Figure
  figureContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },

  // Word row
  wordRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "flex-end",
    gap: 3,
    marginBottom: 6,
    paddingHorizontal: 8,
    minHeight: 36,
  },
  letterBox: {
    alignItems: "center",
    minWidth: 16,
  },
  letterText: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1,
  },
  letterUnderline: {
    height: 2,
    width: "100%",
    minWidth: 14,
    marginTop: 1,
    borderRadius: 1,
  },
  letterSpace: {
    width: 14,
  },

  // Hint
  hintArea: {
    alignItems: "center",
    marginBottom: 6,
    paddingHorizontal: 16,
    gap: 2,
  },
  categoryTag: {
    fontSize: 9,
    fontFamily: "Inter_700Bold",
    color: "#c0a030",
    letterSpacing: 2,
    backgroundColor: "#2a1a08",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: "#5a3a1a",
  },
  hintText: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    color: "#e8c87e",
    textAlign: "center",
    lineHeight: 17,
  },

  // Lives
  livesRow: {
    flexDirection: "row",
    gap: 6,
    marginBottom: 8,
    alignItems: "center",
  },
  lifeIcon: {
    width: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
  },

  // Keyboard
  keyboardContainer: {
    width: "100%",
    alignItems: "center",
  },

  // Result screen
  resultContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingBottom: 20,
  },
  resultTitle: {
    fontSize: 32,
    fontFamily: "Inter_700Bold",
    color: "#ffd700",
    letterSpacing: 3,
  },
  resultSub: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    color: "#c8a96e",
    textAlign: "center",
  },
  nextBtn: {
    borderWidth: 2,
    borderRadius: 4,
    paddingHorizontal: 32,
    paddingVertical: 12,
    marginTop: 10,
  },
  nextBtnText: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
    letterSpacing: 2,
  },
  resetBtn: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#5a3a1a",
  },
  resetBtnText: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    color: "#8a6a4a",
    letterSpacing: 1,
  },

  // Level up toast
  levelUpToast: {
    position: "absolute",
    top: 80,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#1c1208",
    borderWidth: 2,
    borderRadius: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  levelUpText: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1,
  },

  // XP float
  xpFloat: {
    position: "absolute",
    top: 200,
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    color: "#ffd700",
  },
});
