import React from "react";
import { StyleSheet, View, Platform } from "react-native";
import { BlurView } from "expo-blur";
import { colors, radius } from "../theme/colors";

export default function GlassCard({ children, style, intensity = 40, strong = false }) {
  return (
    <View style={[styles.wrap, strong && styles.strong, style]}>
      {Platform.OS !== "web" && (
        <BlurView intensity={intensity} tint="light" style={StyleSheet.absoluteFill} />
      )}
      <View style={styles.inner}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderRadius: radius.lg,
    backgroundColor: colors.glassFill,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    overflow: "hidden",
    shadowColor: colors.royal,
    shadowOpacity: 0.18,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  strong: {
    backgroundColor: "rgba(255,255,255,0.85)",
  },
  inner: {
    padding: 0,
  },
});
