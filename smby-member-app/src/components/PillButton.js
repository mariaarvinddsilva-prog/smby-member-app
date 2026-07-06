import React from "react";
import { Pressable, Text, StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius } from "../theme/colors";

export default function PillButton({
  label,
  onPress,
  icon,
  variant = "primary", // primary | ghost | outline
  style,
}) {
  const content = (
    <View style={styles.row}>
      {icon ? <Ionicons name={icon} size={17} color={variant === "primary" ? "#fff" : variant === "outline" ? "#fff" : colors.royal} style={{ marginRight: 8 }} /> : null}
      <Text style={[styles.label, variant === "ghost" && { color: colors.royal }, variant === "outline" && { color: "#fff" }]}>
        {label}
      </Text>
    </View>
  );

  if (variant === "primary") {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [style, pressed && { transform: [{ scale: 0.97 }] }]}>
        <LinearGradient colors={[colors.royal, colors.royalDeep]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.pill}>
          {content}
        </LinearGradient>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.pill,
        variant === "ghost" && { backgroundColor: colors.mist },
        variant === "outline" && { backgroundColor: "transparent", borderWidth: 1.5, borderColor: "rgba(255,255,255,0.55)" },
        style,
        pressed && { transform: [{ scale: 0.97 }] },
      ]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    borderRadius: radius.pill,
    paddingVertical: 15,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  row: { flexDirection: "row", alignItems: "center" },
  label: { color: "#fff", fontWeight: "700", fontSize: 15 },
});
