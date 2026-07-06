import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius } from "../theme/colors";
import GlassCard from "../components/GlassCard";
import StatusPill from "../components/StatusPill";
import { useAuth } from "../context/AuthContext";
import { attendanceStats as mockAttendanceStats, events as mockEvents, notifications as mockNotifications } from "../data/mockData";
import { fetchHomeData } from "../services/backend";

const quickActions = [
  { key: "Attendance", icon: "qr-code-outline", target: "Attendance" },
  { key: "Profile", icon: "person-outline", target: "Profile" },
  { key: "Members", icon: "people-outline", target: "Members" },
  { key: "Events", icon: "calendar-outline", target: "Events" },
  { key: "ID Card", icon: "card-outline", target: "IDCard" },
  { key: "Gallery", icon: "image-outline", target: null },
  { key: "Committees", icon: "grid-outline", target: null },
  { key: "Documents", icon: "document-text-outline", target: null },
];

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const [homeData, setHomeData] = useState({
    attendanceStats: mockAttendanceStats,
    events: mockEvents,
    notifications: mockNotifications,
  });

  useEffect(() => {
    let alive = true;
    fetchHomeData()
      .then((data) => { if (alive) setHomeData(data); })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  const { attendanceStats, events, notifications } = homeData;

  const go = (target) => {
    if (!target) {
      Alert.alert("Coming soon", "This module isn't wired up in the prototype yet.");
      return;
    }
    navigation.navigate(target);
  };

  return (
    <View style={styles.fill}>
      <LinearGradient colors={[colors.royalNight, colors.royalDeep, colors.royal]} style={styles.header}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.eyebrow}>Good morning</Text>
            <Text style={styles.greetName}>{user.name.split(" ")[0]} 👋</Text>
          </View>
          <Pressable style={styles.bellBtn} onPress={() => Alert.alert("Notifications", `${notifications.length} new notifications`)}>
            <Ionicons name="notifications-outline" size={19} color="#fff" />
            <View style={styles.bellDot} />
          </Pressable>
        </View>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <GlassCard style={styles.profileCard} strong>
          <View style={styles.profileRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarTxt}>{user.initials}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.profileName}>{user.name}</Text>
              <View style={styles.tagRow}>
                <View style={styles.tag}><Text style={styles.tagTxt}>{user.id}</Text></View>
                <View style={[styles.tag, styles.tagBlood]}><Text style={[styles.tagTxt, { color: "#B8113B" }]}>{user.bloodGroup}</Text></View>
              </View>
            </View>
            <Pressable style={styles.actionIco} onPress={() => go("IDCard")}>
              <Ionicons name="card-outline" size={18} color={colors.royal} />
            </Pressable>
          </View>
        </GlassCard>

        <GlassCard style={styles.statusStrip}>
          <View style={styles.statusRow}>
            <Ionicons name="checkmark-circle-outline" size={22} color={colors.royal} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.statusBold}>Today's Attendance</Text>
              <Text style={styles.statusSub}>{attendanceStats.todayNote}</Text>
            </View>
            <StatusPill status="present" label="Present" />
          </View>
        </GlassCard>

        <Text style={styles.sectionHead}>Quick Actions</Text>
        <View style={styles.quickGrid}>
          {quickActions.map((qa) => (
            <Pressable key={qa.key} style={styles.quickItem} onPress={() => go(qa.target)}>
              <View style={styles.quickIco}>
                <Ionicons name={qa.icon} size={22} color={colors.royal} />
              </View>
              <Text style={styles.quickLabel}>{qa.key}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.sectionHeadRow}>
          <Text style={styles.sectionHead}>Upcoming Events</Text>
          <Pressable onPress={() => go("Events")}><Text style={styles.seeAll}>See all</Text></Pressable>
        </View>
        {events.filter((e) => !e.featured).slice(0, 2).map((e) => (
          <GlassCard key={e.id} style={styles.eventCard}>
            <Pressable style={styles.eventRow} onPress={() => go("Events")}>
              <LinearGradient colors={[colors.royal, colors.royalDeep]} style={styles.eventDate}>
                <Text style={styles.eventDay}>{e.day}</Text>
                <Text style={styles.eventMonth}>{e.month}</Text>
              </LinearGradient>
              <View style={{ flex: 1 }}>
                <Text style={styles.eventTitle}>{e.title}</Text>
                <Text style={styles.eventMeta}>📍 {e.location}</Text>
              </View>
            </Pressable>
          </GlassCard>
        ))}

        <Text style={styles.sectionHead}>Recent Notifications</Text>
        <GlassCard style={{ paddingVertical: 4, marginBottom: 30 }}>
          {notifications.map((n, idx) => (
            <View key={n.id} style={[styles.notifRow, idx === notifications.length - 1 && { borderBottomWidth: 0 }]}>
              <View style={[styles.notifDot, !n.read && { backgroundColor: colors.sky }]} />
              <View>
                <Text style={styles.notifTxt}>{n.text}</Text>
                <Text style={styles.notifTime}>{n.time}</Text>
              </View>
            </View>
          ))}
        </GlassCard>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: colors.white },
  header: { paddingTop: 56, paddingBottom: 44, paddingHorizontal: 22 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  eyebrow: { color: "rgba(255,255,255,0.75)", fontSize: 12, fontWeight: "700", textTransform: "uppercase" },
  greetName: { color: "#fff", fontSize: 23, fontWeight: "800", marginTop: 4 },
  bellBtn: { width: 40, height: 40, borderRadius: 14, backgroundColor: "rgba(255,255,255,0.16)", borderWidth: 1, borderColor: "rgba(255,255,255,0.25)", alignItems: "center", justifyContent: "center" },
  bellDot: { position: "absolute", top: 8, right: 9, width: 7, height: 7, borderRadius: 4, backgroundColor: colors.sky },
  scroll: { paddingHorizontal: 20, paddingTop: 0, paddingBottom: 40 },
  profileCard: { marginTop: -34, padding: 16 },
  profileRow: { flexDirection: "row", alignItems: "center", gap: 14 },
  avatar: { width: 54, height: 54, borderRadius: 18, backgroundColor: colors.royal, alignItems: "center", justifyContent: "center" },
  avatarTxt: { color: "#fff", fontWeight: "800", fontSize: 18 },
  profileName: { fontSize: 15.5, fontWeight: "800", color: colors.ink },
  tagRow: { flexDirection: "row", gap: 6, marginTop: 6, flexWrap: "wrap" },
  tag: { backgroundColor: colors.mist, borderRadius: radius.pill, paddingHorizontal: 9, paddingVertical: 4 },
  tagBlood: { backgroundColor: "#FDEAEF" },
  tagTxt: { fontSize: 10.5, fontWeight: "700", color: colors.royal },
  actionIco: { width: 36, height: 36, borderRadius: 12, backgroundColor: colors.mist, alignItems: "center", justifyContent: "center" },
  statusStrip: { marginTop: 14, padding: 14 },
  statusRow: { flexDirection: "row", alignItems: "center" },
  statusBold: { fontSize: 13.5, fontWeight: "800", color: colors.ink },
  statusSub: { fontSize: 12, color: colors.inkSoft, marginTop: 2 },
  sectionHead: { fontSize: 15.5, fontWeight: "800", color: colors.ink, marginTop: 22, marginBottom: 12 },
  sectionHeadRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 22 },
  seeAll: { fontSize: 12.5, fontWeight: "700", color: colors.royal },
  quickGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12, justifyContent: "space-between" },
  quickItem: { width: "22%", alignItems: "center", gap: 8, marginBottom: 6 },
  quickIco: { width: 54, height: 54, borderRadius: 18, backgroundColor: colors.mist, alignItems: "center", justifyContent: "center" },
  quickLabel: { fontSize: 10.5, fontWeight: "600", color: colors.inkSoft, textAlign: "center" },
  eventCard: { marginBottom: 12 },
  eventRow: { flexDirection: "row", gap: 12, padding: 14, alignItems: "center" },
  eventDate: { width: 46, height: 50, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  eventDay: { color: "#fff", fontWeight: "800", fontSize: 16 },
  eventMonth: { color: "#fff", fontWeight: "700", fontSize: 9, marginTop: 2 },
  eventTitle: { fontSize: 14, fontWeight: "800", color: colors.ink, marginBottom: 3 },
  eventMeta: { fontSize: 12, color: colors.inkSoft },
  notifRow: { flexDirection: "row", gap: 12, padding: 13, borderBottomWidth: 1, borderBottomColor: colors.line, alignItems: "flex-start" },
  notifDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: colors.line, marginTop: 6 },
  notifTxt: { fontSize: 13.5, fontWeight: "700", color: colors.ink },
  notifTime: { fontSize: 11.5, color: colors.inkSoft, marginTop: 2 },
});
