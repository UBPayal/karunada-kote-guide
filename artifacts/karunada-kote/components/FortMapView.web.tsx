import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { useProgress } from "@/context/ProgressContext";
import { type Fort } from "@/constants/fortData";
import { useColors } from "@/hooks/useColors";

interface FortMapViewProps {
  fort: Fort;
  headerHeight: number;
  bottomOffset: number;
}

export default function FortMapView({ fort, headerHeight }: FortMapViewProps) {
  const colors = useColors();
  const { visitedLandmarks } = useProgress();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      marginTop: headerHeight,
      backgroundColor: colors.background,
      padding: 20,
    },
    notice: {
      backgroundColor: colors.muted,
      borderRadius: colors.radius,
      padding: 16,
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      marginBottom: 20,
      borderWidth: 1,
      borderColor: colors.border,
    },
    noticeText: {
      flex: 1,
      fontSize: 13,
      fontFamily: "Inter_400Regular",
      color: colors.mutedForeground,
      lineHeight: 19,
    },
    sectionLabel: {
      fontSize: 11,
      fontFamily: "Inter_600SemiBold",
      color: colors.accent,
      letterSpacing: 2,
      textTransform: "uppercase",
      marginBottom: 12,
    },
    landmarkItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      backgroundColor: colors.card,
      borderRadius: colors.radius,
      padding: 14,
      marginBottom: 10,
      borderWidth: 1,
      borderColor: colors.border,
    },
    dot: {
      width: 10,
      height: 10,
      borderRadius: 5,
    },
    landmarkName: {
      flex: 1,
      fontSize: 15,
      fontFamily: "Inter_600SemiBold",
      color: colors.foreground,
    },
    landmarkSub: {
      fontSize: 12,
      fontFamily: "Inter_400Regular",
      color: colors.mutedForeground,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.notice}>
        <Feather name="smartphone" size={20} color={colors.mutedForeground} />
        <Text style={styles.noticeText}>
          The interactive GPS map is available in the Expo Go mobile app. Scan the QR code in the
          URL bar to explore the fort on your device.
        </Text>
      </View>

      <Text style={styles.sectionLabel}>Landmarks — Tap to Explore</Text>

      {fort.landmarks.map((landmark) => {
        const visited = visitedLandmarks.has(landmark.id);
        return (
          <TouchableOpacity
            key={landmark.id}
            style={styles.landmarkItem}
            onPress={() => router.push(`/landmark/${landmark.fortId}/${landmark.id}`)}
            activeOpacity={0.8}
          >
            <View
              style={[
                styles.dot,
                { backgroundColor: visited ? colors.accent : colors.border },
              ]}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.landmarkName}>{landmark.name}</Text>
              <Text style={styles.landmarkSub}>{landmark.subtitle}</Text>
            </View>
            <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
