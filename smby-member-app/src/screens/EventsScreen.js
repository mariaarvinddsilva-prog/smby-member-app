import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius } from "../theme/colors";
import GlassCard from "../components/GlassCard";
import PillButton from "../components/PillButton";
import { events as mockEvents } from "../data/mockData";
import { fetchEvents } from "../services/backend";
import { useAuth } from "../context/AuthContext";

const filters = ["Upcoming", "Past", "My RSVPs"];

export default function EventsScreen() {
  const { role } = useAuth();
  const [active, setActive] = useState("Upcoming");
  const [eventList, setEventList] = useState(mockEvents);
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    let alive = true;
    fetchEvents()
      .then((data) => { if (alive) setEventList(data); })
      .catch((err) => { if (alive) setLoadError(err.message || "Unable to load events."); });
    return () => { alive = false; };
  }, []);

  const featured = eventList.find((e) => e.featured);
  const rest = eventList.filter((e) => !e.featured);

  return (
    <View style={styles.fill}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.eyebrow}>Calendar</Text>
            <Text style={styles.title}>Events</Text>
          </View>
          {(role === "executive" || role === "admin") ? (
            <Pressable style={styles.headerIco} onPress={() => Alert.alert("Create Event", "Opening event creation form (mock)")}>
              <Ionicons name="add" size={20} color={colors.royal} />
            </Pressable>
          ) : (
            <View style={styles.headerIco}><Ionicons name="calendar-outline" size={18} color={colors.royal} /></View>
          )}
        </View>
        <View style={styles.chipRow}>
          {filters.map((f) => (
            <Pressable key={f} onPress={() => setActive(f)} style={[styles.chip, active === f && styles.chipActive]}>
              <Text style={[styles.chipTxt, active === f && styles.chipTxtActive]}>{f}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {loadError ? <Text style={styles.eventMeta}>{loadError}</Text> : null}
        {featured && (
          <GlassCard style={{ padding: 0, overflow: "hidden", marginBottom: 16 }}>
            <LinearGradient colors={[colors.royalNight, colors.sky]} style={styles.featuredBanner}>
              <Text style={styles.featuredEyebrow}>FEATURED</Text>
              <Text style={styles.featuredTitle}>{featured.title}</Text>
            </LinearGradient>
            <View style={{ padding: 16 }}>
              <Text style={styles.featuredMeta}>📍 {featured.date} · {featured.location}</Text>
              <View style={{ flexDirection: "row", gap: 10 }}>
                <PillButton label="RSVP" onPress={() => Alert.alert("RSVP", "RSVP confirmed ✓ (mock)")} style={{ flex: 1 }} />
                <PillButton label="Map" icon="location-outline" variant="ghost" onPress={() => Alert.alert("Map", "Opening map (mock)")} style={{ flex: 1 }} />
              </View>
            </View>
          </GlassCard>
        )}

        {rest.map((e) => (
          <GlassCard key={e.id} style={{ marginBottom: 12 }}>
            <Pressable style={styles.eventRow}>
              <LinearGradient colors={[colors.sky, colors.royal]} style={styles.eventDate}>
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
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: colors.white },
  header: { paddingTop: 56, paddingHorizontal: 20, paddingBottom: 10 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  eyebrow: { color: colors.inkSoft, fontSize: 12, fontWeight: "700", textTransform: "uppercase" },
  title: { color: colors.ink, fontSize: 20, fontWeight: "800", marginTop: 4 },
  headerIco: { width: 40, height: 40, borderRadius: 14, backgroundColor: colors.mist, alignItems: "center", justifyContent: "center" },
  chipRow: { flexDirection: "row", gap: 8, marginTop: 14 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: radius.pill, backgroundColor: colors.mist },
  chipActive: { backgroundColor: colors.royal },
  chipTxt: { fontSize: 12, fontWeight: "700", color: colors.royal },
  chipTxtActive: { color: "#fff" },
  scroll: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 40 },
  featuredBanner: { height: 110, justifyContent: "flex-end", padding: 16 },
  featuredEyebrow: { color: "rgba(255,255,255,0.85)", fontSize: 10.5, fontWeight: "700", letterSpacing: 0.5 },
  featuredTitle: { color: "#fff", fontSize: 16, fontWeight: "800", marginTop: 2 },
  featuredMeta: { fontSize: 12.5, color: colors.inkSoft, marginBottom: 10 },
  eventRow: { flexDirection: "row", gap: 12, padding: 14, alignItems: "center" },
  eventDate: { width: 46, height: 50, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  eventDay: { color: "#fff", fontWeight: "800", fontSize: 16 },
  eventMonth: { color: "#fff", fontWeight: "700", fontSize: 9, marginTop: 2 },
  eventTitle: { fontSize: 14, fontWeight: "800", color: colors.ink, marginBottom: 3 },
  eventMeta: { fontSize: 12, color: colors.inkSoft },
});
