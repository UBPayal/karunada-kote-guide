import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useColors } from "@/hooks/useColors";

interface AudioPlayerProps {
  durationSeconds: number;
  language: "EN" | "KN";
}

type PlayState = "idle" | "loading" | "playing" | "paused" | "finished";

export function AudioPlayer({ durationSeconds, language }: AudioPlayerProps) {
  const colors = useColors();
  const [state, setState] = useState<PlayState>("idle");
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  useEffect(() => {
    setState("idle");
    setElapsed(0);
    clearTimer();
  }, [language, clearTimer]);

  const startPlaying = useCallback(() => {
    intervalRef.current = setInterval(() => {
      setElapsed((prev) => {
        if (prev >= durationSeconds) {
          clearTimer();
          setState("finished");
          return durationSeconds;
        }
        return prev + 0.5;
      });
    }, 500);
  }, [durationSeconds, clearTimer]);

  const handlePlay = useCallback(async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (state === "idle" || state === "finished") {
      setState("loading");
      setElapsed(0);
      setTimeout(() => {
        setState("playing");
        startPlaying();
      }, 800);
    } else if (state === "paused") {
      setState("playing");
      startPlaying();
    }
  }, [state, startPlaying]);

  const handlePause = useCallback(async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    clearTimer();
    setState("paused");
  }, [clearTimer]);

  const handleReplay = useCallback(async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    clearTimer();
    setElapsed(0);
    setState("playing");
    startPlaying();
  }, [clearTimer, startPlaying]);

  const progress = durationSeconds > 0 ? elapsed / durationSeconds : 0;

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.card,
      borderRadius: colors.radius,
      borderWidth: 1,
      borderColor: colors.border,
      padding: 16,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 12,
      gap: 8,
    },
    headerText: {
      fontSize: 13,
      fontFamily: "Inter_600SemiBold",
      color: colors.accent,
      letterSpacing: 1,
      textTransform: "uppercase",
    },
    langBadge: {
      backgroundColor: colors.accent,
      borderRadius: 4,
      paddingHorizontal: 8,
      paddingVertical: 2,
    },
    langBadgeText: {
      color: colors.accentForeground,
      fontSize: 11,
      fontFamily: "Inter_700Bold",
    },
    controls: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },
    playBtn: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: colors.primary,
      alignItems: "center",
      justifyContent: "center",
    },
    replayBtn: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: colors.muted,
      alignItems: "center",
      justifyContent: "center",
    },
    progressContainer: {
      flex: 1,
    },
    progressTrack: {
      height: 4,
      backgroundColor: colors.border,
      borderRadius: 2,
      overflow: "hidden",
      marginBottom: 4,
    },
    progressFill: {
      height: "100%",
      backgroundColor: colors.accent,
      borderRadius: 2,
    },
    times: {
      flexDirection: "row",
      justifyContent: "space-between",
    },
    timeText: {
      fontSize: 11,
      fontFamily: "Inter_400Regular",
      color: colors.mutedForeground,
    },
    statusText: {
      fontSize: 12,
      fontFamily: "Inter_500Medium",
      color: colors.mutedForeground,
      marginTop: 8,
      textAlign: "center",
    },
  });

  const isPlaying = state === "playing";
  const showReplay = state === "finished" || state === "paused" || state === "playing";

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Feather name="volume-2" size={16} color={colors.accent} />
        <Text style={styles.headerText}>Audio Narration</Text>
        <View style={styles.langBadge}>
          <Text style={styles.langBadgeText}>{language}</Text>
        </View>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity
          style={styles.playBtn}
          onPress={isPlaying ? handlePause : handlePlay}
          activeOpacity={0.8}
        >
          {state === "loading" ? (
            <ActivityIndicator color={colors.primaryForeground} size="small" />
          ) : (
            <Feather
              name={isPlaying ? "pause" : "play"}
              size={22}
              color={colors.primaryForeground}
            />
          )}
        </TouchableOpacity>

        {showReplay && (
          <TouchableOpacity
            style={styles.replayBtn}
            onPress={handleReplay}
            activeOpacity={0.8}
          >
            <Feather name="rotate-ccw" size={16} color={colors.foreground} />
          </TouchableOpacity>
        )}

        <View style={styles.progressContainer}>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
          </View>
          <View style={styles.times}>
            <Text style={styles.timeText}>{formatTime(elapsed)}</Text>
            <Text style={styles.timeText}>{formatTime(durationSeconds)}</Text>
          </View>
        </View>
      </View>

      {state === "finished" && (
        <Text style={styles.statusText}>Narration complete — tap replay to listen again</Text>
      )}
      {state === "idle" && (
        <Text style={styles.statusText}>Tap play to hear the story of this landmark</Text>
      )}
    </View>
  );
}
