import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, radius } from "../theme/colors";

const map = {
  present: { bg: colors.presentBg, fg: colors.present },
  absent: { bg: colors.absentBg, fg: colors.absent },
  late: { bg: colors.lateBg, fg: colors.late },
};

export default function StatusPill({ status = "present", label }) {
  const c = map[status] || map.present;
  return (
    <View style={[styles.pill, { backgroundColor: c.bg }]}>
      <Text style={[styles.txt, { color: c.fg }]}>{label || status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: { paddingHorizontal: 11, paddingVertical: 5, borderRadius: radius.pill },
  txt: { fontSize: 11, fontWeight: "800" },
});
