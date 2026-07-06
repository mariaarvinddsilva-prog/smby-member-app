import React, { useEffect, useRef, useState } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, Alert, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius } from "../theme/colors";
import GlassCard from "../components/GlassCard";
import PillButton from "../components/PillButton";
import { attendanceStats, calendarDays } from "../data/mockData";
import { useAuth } from "../context/AuthContext";

const dayLetters = ["S", "M", "T", "W", "T", "F", "S"];
const cellStyleFor = (v) => {
  if (v === 1) return { bg: colors.presentBg, fg: colors.present };
  if (v === 0) return { bg: colors.absentBg, fg: colors.absent };
  if (v === 2) return { bg: colors.lateBg, fg: colors.late };
  return { bg: colors.mist2, fg: colors.inkSoft };
};

export default function AttendanceScreen() {
  const { role } = useAuth();
  const scanAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scanAnim, { toValue: 1, duration: 1300, useNativeDriver: true }),
        Animated.timing(scanAnim, { toValue: 0, duration: 1300, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const scanTranslate = scanAnim.interpolate({ inputRange: [0, 1], outputRange: [8, 132] });

  return (
    <View style={styles.fill}>
      <LinearGradient colors={[colors.royalNight, colors.royalDeep, colors.royal]} style={styles.header}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.eyebrow}>Attendance</Text>
            <Text style={styles.greetName}>Mark & Track</Text>
          </View>
          <Pressable style={styles.headerIco} onPress={() => Alert.alert("Export", "Attendance report exported (mock).")}>
            <Ionicons name="download-outline" size={18} color="#fff" />
          </Pressable>
        </View>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <GlassCard style={styles.qrCard} strong>
          <Text style={styles.qrHint}>Scan at kiosk or let a coordinator verify</Text>
          <View style={styles.qrBox}>
            <View style={[styles.corner, styles.tl]} />
            <View style={[styles.corner, styles.tr]} />
            <View style={[styles.corner, styles.bl]} />
            <Animated.View style={[styles.scanLine, { transform: [{ translateY: scanTranslate }] }]} />
            <Ionicons name="qr-code" size={92} color={colors.royal} style={{ opacity: 0.85 }} />
          </View>
          <PillButton
            label="Mark Attendance"
            icon="qr-code-outline"
            onPress={() => Alert.alert("Attendance", "Attendance marked ✓ (mock)")}
          />
          <View style={styles.statRow}>
            <View style={styles.statChip}><Text style={styles.statBig}>{attendanceStats.overallPercent}%</Text><Text style={styles.statLabel}>OVERALL</Text></View>
            <View style={styles.statChip}><Text style={styles.statBig}>{attendanceStats.present}</Text><Text style={styles.statLabel}>PRESENT</Text></View>
            <View style={styles.statChip}><Text style={styles.statBig}>{attendanceStats.absent}</Text><Text style={styles.statLabel}>ABSENT</Text></View>
          </View>
        </GlassCard>

        <View style={styles.sectionHeadRow}>
          <Text style={styles.sectionHead}>July 2026</Text>
          <Text style={styles.seeAll}>Full history</Text>
        </View>
        <GlassCard style={{ padding: 16 }}>
          <View style={styles.calGrid}>
            {dayLetters.map((l, i) => (
              <View key={`h${i}`} style={styles.calCellHeader}><Text style={styles.calHeaderTxt}>{l}</Text></View>
            ))}
            {calendarDays.map((v, i) => {
              if (v === null && i < 7) return <View key={i} style={styles.calCellBlank} />;
              const c = cellStyleFor(v);
              return (
                <View key={i} style={[styles.calCell, { backgroundColor: c.bg }]}>
                  <Text style={[styles.calTxt, { color: c.fg }]}>{i - 1}</Text>
                </View>
              );
            })}
          </View>
          <View style={styles.legendRow}>
            <View style={styles.legendItem}><View style={[styles.legendDot, { backgroundColor: colors.present }]} /><Text style={styles.legendTxt}>Present</Text></View>
            <View style={styles.legendItem}><View style={[styles.legendDot, { backgroundColor: colors.absent }]} /><Text style={styles.legendTxt}>Absent</Text></View>
            <View style={styles.legendItem}><View style={[styles.legendDot, { backgroundColor: colors.late }]} /><Text style={styles.legendTxt}>Late</Text></View>
          </View>
        </GlassCard>

        {(role === "executive" || role === "admin") && (
          <>
            <Text style={styles.sectionHead}>Executive Actions</Text>
            <GlassCard style={{ padding: 14, marginBottom: 30 }}>
              <PillButton label="Approve Pending Attendance (6)" icon="checkmark-done-outline" variant="ghost" onPress={() => Alert.alert("Approvals", "Opening approval queue (mock)")} />
              <View style={{ height: 10 }} />
              <PillButton label="Generate QR for Event" icon="qr-code-outline" variant="ghost" onPress={() => Alert.alert("QR", "New event QR generated (mock)")} />
            </GlassCard>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: colors.white },
  header: { paddingTop: 56, paddingBottom: 30, paddingHorizontal: 22 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  eyebrow: { color: "rgba(255,255,255,0.75)", fontSize: 12, fontWeight: "700", textTransform: "uppercase" },
  greetName: { color: "#fff", fontSize: 20, fontWeight: "800", marginTop: 4 },
  headerIco: { width: 40, height: 40, borderRadius: 14, backgroundColor: "rgba(255,255,255,0.16)", borderWidth: 1, borderColor: "rgba(255,255,255,0.25)", alignItems: "center", justifyContent: "center" },
  scroll: { paddingHorizontal: 20, paddingBottom: 40 },
  qrCard: { marginTop: -34, padding: 22, alignItems: "center" },
  qrHint: { fontSize: 12.5, fontWeight: "700", color: colors.inkSoft, textAlign: "center" },
  qrBox: { width: 150, height: 150, borderRadius: 18, backgroundColor: "#fff", borderWidth: 1, borderColor: colors.line, marginVertical: 14, alignItems: "center", justifyContent: "center", overflow: "hidden" },
  corner: { position: "absolute", width: 24, height: 24, borderColor: colors.royal, borderWidth: 4 },
  tl: { top: 8, left: 8, borderRightWidth: 0, borderBottomWidth: 0 },
  tr: { top: 8, right: 8, borderLeftWidth: 0, borderBottomWidth: 0 },
  bl: { bottom: 8, left: 8, borderRightWidth: 0, borderTopWidth: 0 },
  scanLine: { position: "absolute", left: 8, right: 8, height: 2, backgroundColor: colors.sky },
  statRow: { flexDirection: "row", gap: 10, marginTop: 16, width: "100%" },
  statChip: { flex: 1, backgroundColor: "rgba(255,255,255,0.9)", borderRadius: radius.md, paddingVertical: 14, alignItems: "center" },
  statBig: { fontSize: 19, fontWeight: "800", color: colors.royal },
  statLabel: { fontSize: 10, color: colors.inkSoft, fontWeight: "700", marginTop: 2 },
  sectionHead: { fontSize: 15.5, fontWeight: "800", color: colors.ink, marginTop: 22, marginBottom: 12 },
  sectionHeadRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 22 },
  seeAll: { fontSize: 12.5, fontWeight: "700", color: colors.royal },
  calGrid: { flexDirection: "row", flexWrap: "wrap" },
  calCellHeader: { width: "14.28%", alignItems: "center", paddingVertical: 6 },
  calHeaderTxt: { fontSize: 12, fontWeight: "700", color: colors.inkSoft },
  calCellBlank: { width: "14.28%", aspectRatio: 1 },
  calCell: { width: "14.28%", aspectRatio: 1, alignItems: "center", justifyContent: "center", borderRadius: 10, marginBottom: 4 },
  calTxt: { fontSize: 12, fontWeight: "700" },
  legendRow: { flexDirection: "row", gap: 14, marginTop: 12, flexWrap: "wrap" },
  legendItem: { flexDirection: "row", alignItems: "center", gap: 6 },
  legendDot: { width: 9, height: 9, borderRadius: 3 },
  legendTxt: { fontSize: 11, color: colors.inkSoft, fontWeight: "600" },
});
