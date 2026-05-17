import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { useColors } from "@/hooks/useColors";

interface KeyboardProps {
  guessedLetters: Set<string>;
  correctLetters: Set<string>;
  onGuess: (letter: string) => void;
  disabled?: boolean;
}

const ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["Z", "X", "C", "V", "B", "N", "M"],
];

export default function Keyboard({ guessedLetters, correctLetters, onGuess, disabled }: KeyboardProps) {
  const colors = useColors();

  return (
    <View style={styles.container}>
      {ROWS.map((row, rowIdx) => (
        <View key={rowIdx} style={styles.row}>
          {row.map((letter) => {
            const isGuessed = guessedLetters.has(letter);
            const isCorrect = correctLetters.has(letter);
            const isWrong = isGuessed && !isCorrect;

            return (
              <Pressable
                key={letter}
                onPress={() => !isGuessed && !disabled && onGuess(letter)}
                style={({ pressed }) => [
                  styles.key,
                  {
                    backgroundColor: isCorrect
                      ? colors.success
                      : isWrong
                      ? "#1a0a0a"
                      : pressed
                      ? "#3a2a0a"
                      : "#2a1a08",
                    borderColor: isCorrect
                      ? colors.success
                      : isWrong
                      ? "#5a1010"
                      : "#8b6914",
                    opacity: isGuessed ? 0.75 : 1,
                  },
                ]}
                disabled={isGuessed || disabled}
              >
                {isWrong ? (
                  <View style={styles.crossContainer}>
                    <View style={[styles.crossLine1, { backgroundColor: "#cc2222" }]} />
                    <View style={[styles.crossLine2, { backgroundColor: "#cc2222" }]} />
                  </View>
                ) : (
                  <Text
                    style={[
                      styles.keyText,
                      {
                        color: isCorrect ? "#ffffff" : "#ff981f",
                        fontFamily: "Inter_700Bold",
                      },
                    ]}
                  >
                    {letter}
                  </Text>
                )}
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const KEY_SIZE = 31;
const KEY_GAP = 3;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: KEY_GAP,
  },
  row: {
    flexDirection: "row",
    gap: KEY_GAP,
    alignItems: "center",
    justifyContent: "center",
  },
  key: {
    width: KEY_SIZE,
    height: KEY_SIZE,
    borderRadius: KEY_SIZE / 2,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  keyText: {
    fontSize: 12,
    fontWeight: "700",
  },
  crossContainer: {
    width: 14,
    height: 14,
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  crossLine1: {
    position: "absolute",
    width: 14,
    height: 2.5,
    borderRadius: 1,
    transform: [{ rotate: "45deg" }],
  },
  crossLine2: {
    position: "absolute",
    width: 14,
    height: 2.5,
    borderRadius: 1,
    transform: [{ rotate: "-45deg" }],
  },
});
