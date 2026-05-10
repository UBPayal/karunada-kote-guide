import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import {
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ProgressBar } from "@/components/ProgressBar";
import { useProgress } from "@/context/ProgressContext";
import { FORTS, type Fort } from "@/constants/fortData";
import { useColors } from "@/hooks/useColors";

function FortCard({ fort }: { fort: Fort }) {
  const colors = useColors();
  const { getFortProgress } = useProgress();
  const progress = getFortProgress(fort.id);

  const styles = StyleSheet.create({
    card: {
      marginHorizontal: 16,
      marginBottom: 20,
      borderRadius: colors.radius + 4,
      backgroundColor: colors.card,
      overflow: "hidden",
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: "#2C1A0E",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 4,
    },
    imageContainer: {
      height: 180,
      position: "relative",
    },
    image: {
      width: "100%",
      height: "100%",
    },
    imageGradient: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      height: 80,
    },
    eraBadge: {
      position: "absolute",
      top: 12,
      right: 12,
      backgroundColor: "rgba(44,26,14,0.75)",
      borderRadius: 6,
      paddingHorizontal: 10,
      paddingVertical: 4,
    },
    eraBadgeText: {
      color: "#FAF0DC",
      fontSize: 11,
      fontFamily: "Inter_600SemiBold",
    },
    imageTitle: {
      position: "absolute",
      bottom: 12,
      left: 14,
      right: 14,
    },
    fortName: {
      fontSize: 22,
      fontFamily: "Inter_700Bold",
      color: "#FAF0DC",
    },
    fortSubtitle: {
      fontSize: 13,
      fontFamily: "Inter_400Regular",
      color: "#E8D5B0",
      marginTop: 2,
    },
    body: {
      padding: 16,
      gap: 12,
    },
    description: {
      fontSize: 14,
      fontFamily: "Inter_400Regular",
      color: colors.mutedForeground,
      lineHeight: 21,
    },
    footer: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
    },
    startBtn: {
      flex: 1,
      backgroundColor: colors.primary,
      borderRadius: colors.radius,
      paddingVertical: 12,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
    },
    startBtnText: {
      color: colors.primaryForeground,
      fontSize: 15,
      fontFamily: "Inter_600SemiBold",
    },
    challengesBtn: {
      width: 44,
      height: 44,
      borderRadius: colors.radius,
      backgroundColor: colors.muted,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: colors.border,
    },
    progressBtn: {
      width: 44,
      height: 44,
      borderRadius: colors.radius,
      backgroundColor: colors.muted,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: colors.border,
    },
  });

  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        <Image source={fort.image} style={styles.image} contentFit="cover" />
        <LinearGradient
          colors={["transparent", "rgba(44,26,14,0.85)"]}
          style={styles.imageGradient}
        />
        <View style={styles.eraBadge}>
          <Text style={styles.eraBadgeText}>{fort.era}</Text>
        </View>
        <View style={styles.imageTitle}>
          <Text style={styles.fortName}>{fort.name}</Text>
          <Text style={styles.fortSubtitle}>{fort.subtitle}</Text>
        </View>
      </View>

      <View style={styles.body}>
        <Text style={styles.description} numberOfLines={3}>
          {fort.description}
        </Text>

        <ProgressBar
          percentage={progress.percentage}
          visited={progress.visited}
          total={progress.total}
          compact
        />

        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.startBtn}
            onPress={() => router.push(`/fort/${fort.id}`)}
            activeOpacity={0.85}
          >
            <Feather name="map" size={18} color={colors.primaryForeground} />
            <Text style={styles.startBtnText}>Start Tour</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.challengesBtn}
            onPress={() => router.push(`/challenges/${fort.id}`)}
            activeOpacity={0.8}
          >
            <Feather name="camera" size={18} color={colors.foreground} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.progressBtn}
            onPress={() => router.push(`/progress/${fort.id}`)}
            activeOpacity={0.8}
          >
            <Feather name="award" size={18} color={colors.foreground} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      paddingTop: insets.top + (Platform.OS === "web" ? 67 : 16),
      paddingHorizontal: 20,
      paddingBottom: 20,
      backgroundColor: colors.card,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    headerRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      marginBottom: 4,
    },
    appIcon: {
      width: 36,
      height: 36,
      borderRadius: 8,
    },
    headerTitle: {
      fontSize: 24,
      fontFamily: "Inter_700Bold",
      color: colors.foreground,
      letterSpacing: -0.5,
    },
    headerSubtitle: {
      fontSize: 13,
      fontFamily: "Inter_400Regular",
      color: colors.mutedForeground,
      marginTop: 2,
    },
    divider: {
      height: 1,
      backgroundColor: colors.border,
      marginHorizontal: 16,
      marginBottom: 4,
    },
    sectionLabel: {
      fontSize: 11,
      fontFamily: "Inter_600SemiBold",
      color: colors.accent,
      letterSpacing: 2,
      textTransform: "uppercase",
      paddingHorizontal: 16,
      paddingVertical: 16,
    },
    list: {
      paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 20),
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Image
            source={require("../assets/images/icon.png")}
            style={styles.appIcon}
            contentFit="cover"
          />
          <Text style={styles.headerTitle}>Karunada Kote Guide</Text>
        </View>
        <Text style={styles.headerSubtitle}>
          Virtual Historian — Karnataka Forts
        </Text>
      </View>

      <FlatList
        data={FORTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <FortCard fort={item} />}
        ListHeaderComponent={
          <>
            <Text style={styles.sectionLabel}>Choose Your Fort</Text>
          </>
        }
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
