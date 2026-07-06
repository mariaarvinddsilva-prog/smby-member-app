import React from "react";
import { View, Text, StyleSheet, ScrollView, Alert, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius } from "../theme/colors";
import GlassCard from "../components/GlassCard";
import { adminStats } from "../data/mockData";

const cards = [
  { key: "totalMembers", label: "Total Members", icon: "people-outline" },
  { key: "presentToday", label: "Present Today", icon: "checkmark-circle-outline" },
  { key: "upcomingEvents", label: "Upcoming Events", icon: "calendar-outline" },
  { key: "birthdaysToday", label: "Birthdays Today", icon: "gift-outline" },
  { key: "pendingRequests", label: "Pending Requests", icon: "time-outline" },
  { key: "attendancePercent", label: "Attendance %", icon: "stats-chart-outline", suffix: "%" },
];

const actions = [
  { label: "Manage Members", icon: "people-outline" },
  { label: "Create Positions", icon: "ribbon-outline" },
  { label: "Create Departments", icon: "business-outline" },
  { label: "Generate QR Attendance", icon: "qr-code-outline" },
  { label: "Export Excel", icon: "download-outline" },
  { label: "Broadcast Notification", icon: "megaphone-outline" },
  { label: "Approval Requests", icon: "checkmark-done-outline" },
  { label: "Manage Events", icon: "calendar-outline" },
];

export default function AdminDashboardScreen() {
  return (
    <View style={styles.fill}>
      <LinearGradient colors={[colors.royalNight, colors.royalDeep, colors.royal]} style={styles.header}>
        <Text style={styles.eyebrow}>Administrator</Text>
        <Text style={styles.title}>Dashboard</Text>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.statsGrid}>
          {cards.map((c) => (
            <GlassCard key={c.key} style={styles.statCard} strong>
              <Ionicons name={c.icon} size={18} color={colors.royal} />
              <Text style={styles.statNum}>{adminStats[c.key]}{c.suffix || ""}</Text>
              <Text style={styles.statLabel}>{c.label}</Text>
            </GlassCard>
          ))}
        </View>

        <Text style={styles.sectionHead}>Admin Actions</Text>
        <View style={styles.actionsGrid}>
          {actions.map((a) => (
            <Pressable
              key={a.label}
              style={styles.actionItem}
              onPress={() => Alert.alert(a.label, "This admin action is a prototype placeholder.")}
            >
              <View style={styles.actionIco}><Ionicons name={a.icon} size={20} color={colors.royal} /></View>
              <Text style={styles.actionLabel}>{a.label}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.sectionHead}>Recent Activity</Text>
        <GlassCard style={{ padding: 14, marginBottom: 30 }}>
          <Text style={styles.activityLine}>• Rohan D'Souza approved 4 attendance requests</Text>
          <Text style={styles.activityLine}>• New event "Feast Day Preparations" created</Text>
          <Text style={styles.activityLine}>• 12 members updated their profiles this week</Text>
        </GlassCard>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: colors.white },
  header: { paddingTop: 56, paddingBottom: 40, paddingHorizontal: 20 },
  eyebrow: { color: "rgba(255,255,255,0.75)", fontSize: 12, fontWeight: "700", textTransform: "uppercase" },
  title: { color: "#fff", fontSize: 22, fontWeight: "800", marginTop: 4 },
  scroll: { paddingHorizontal: 20, paddingBottom: 40 },
  statsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: -26 },
  statCard: { width: "31.5%", padding: 12, alignItems: "flex-start", gap: 6 },
  statNum: { fontSize: 18, fontWeight: "800", color: colors.ink },
  statLabel: { fontSize: 9.5, color: colors.inkSoft, fontWeight: "600" },
  sectionHead: { fontSize: 15.5, fontWeight: "800", color: colors.ink, marginTop: 24, marginBottom: 12 },
  actionsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12, justifyContent: "space-between" },
  actionItem: { width: "22%", alignItems: "center", gap: 8, marginBottom: 10 },
  actionIco: { width: 54, height: 54, borderRadius: 18, backgroundColor: colors.mist, alignItems: "center", justifyContent: "center" },
  actionLabel: { fontSize: 9.5, fontWeight: "600", color: colors.inkSoft, textAlign: "center" },
  activityLine: { fontSize: 12.5, color: colors.inkSoft, marginBottom: 8, lineHeight: 18 },
});
