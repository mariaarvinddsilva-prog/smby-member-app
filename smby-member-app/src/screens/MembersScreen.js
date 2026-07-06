import React, { useEffect, useMemo, useState } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput, Linking, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius } from "../theme/colors";
import GlassCard from "../components/GlassCard";
import { members as mockMembers } from "../data/mockData";
import { fetchMembers } from "../services/backend";

const filters = ["All", "Media Committee", "Youth Wing", "O+ Blood", "Executive"];
const avatarColors = ["#0A4FD6", "#3FA9F5", "#7c9cff", "#073B9E", "#3FA9F5", "#6b8cff"];

export default function MembersScreen() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("All");
  const [directory, setDirectory] = useState(mockMembers);
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    let alive = true;
    fetchMembers()
      .then((data) => { if (alive) setDirectory(data); })
      .catch((err) => { if (alive) setLoadError(err.message || "Unable to load members."); });
    return () => { alive = false; };
  }, []);

  const filtered = useMemo(() => {
    return directory.filter((m) => {
      const matchesQuery = (m.name + m.role).toLowerCase().includes(query.toLowerCase());
      const matchesFilter = active === "All" || m.role.includes(active.replace(" Blood", ""));
      return matchesQuery && matchesFilter;
    });
  }, [query, active, directory]);

  return (
    <View style={styles.fill}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>Directory</Text>
        <Text style={styles.title}>Members</Text>
        <GlassCard style={styles.searchBar}>
          <View style={styles.searchRow}>
            <Ionicons name="search-outline" size={18} color={colors.inkSoft} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search by name, committee, area…"
              value={query}
              onChangeText={setQuery}
            />
          </View>
        </GlassCard>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 12 }}>
          <View style={{ flexDirection: "row", gap: 8 }}>
            {filters.map((f) => (
              <Pressable key={f} onPress={() => setActive(f)} style={[styles.chip, active === f && styles.chipActive]}>
                <Text style={[styles.chipTxt, active === f && styles.chipTxtActive]}>{f}</Text>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {loadError ? <Text style={styles.emptyTxt}>{loadError}</Text> : null}
        {filtered.length === 0 && (
          <Text style={styles.emptyTxt}>No members match your search.</Text>
        )}
        {filtered.map((m, idx) => (
          <GlassCard key={m.id} style={{ marginBottom: 10 }}>
            <View style={styles.row}>
              <View style={[styles.avatar, { backgroundColor: avatarColors[idx % avatarColors.length] }]}>
                <Text style={styles.avatarTxt}>{m.initials}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.mName}>{m.name}</Text>
                <Text style={styles.mRole}>{m.role}</Text>
              </View>
              <Pressable style={styles.actionIco} onPress={() => Linking.openURL(`tel:${m.phone}`)}>
                <Ionicons name="call-outline" size={16} color={colors.royal} />
              </Pressable>
              <Pressable style={styles.actionIco} onPress={() => Alert.alert("WhatsApp", `Opening chat with ${m.name} (mock)`)}>
                <Ionicons name="chatbubble-outline" size={16} color={colors.royal} />
              </Pressable>
            </View>
          </GlassCard>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: colors.white },
  header: { paddingTop: 56, paddingHorizontal: 20, paddingBottom: 6 },
  eyebrow: { color: colors.inkSoft, fontSize: 12, fontWeight: "700", textTransform: "uppercase" },
  title: { color: colors.ink, fontSize: 20, fontWeight: "800", marginTop: 4, marginBottom: 14 },
  searchBar: { paddingHorizontal: 4 },
  searchRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 14, paddingVertical: 12 },
  searchInput: { flex: 1, fontSize: 14, color: colors.ink },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: radius.pill, backgroundColor: colors.mist },
  chipActive: { backgroundColor: colors.royal },
  chipTxt: { fontSize: 12, fontWeight: "700", color: colors.royal },
  chipTxtActive: { color: "#fff" },
  scroll: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 40 },
  emptyTxt: { textAlign: "center", color: colors.inkSoft, marginTop: 30, fontSize: 13.5 },
  row: { flexDirection: "row", alignItems: "center", gap: 12, padding: 13 },
  avatar: { width: 44, height: 44, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  avatarTxt: { color: "#fff", fontWeight: "800", fontSize: 14 },
  mName: { fontSize: 13.5, fontWeight: "800", color: colors.ink },
  mRole: { fontSize: 11.5, color: colors.inkSoft, marginTop: 1 },
  actionIco: { width: 34, height: 34, borderRadius: 11, backgroundColor: colors.mist, alignItems: "center", justifyContent: "center", marginLeft: 6 },
});
