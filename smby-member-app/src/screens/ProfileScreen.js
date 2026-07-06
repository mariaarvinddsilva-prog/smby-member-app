import React from "react";
import { View, Text, StyleSheet, ScrollView, Alert } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import GlassCard from "../components/GlassCard";
import PillButton from "../components/PillButton";
import { useAuth } from "../context/AuthContext";

const rows = (u) => [
  { icon: "gift-outline", label: "Date of Birth", value: u.dob },
  { icon: "call-outline", label: "Phone", value: u.phone },
  { icon: "business-outline", label: "Parish", value: u.parish },
  { icon: "water-outline", label: "Blood Group", value: u.bloodGroup },
  { icon: "briefcase-outline", label: "Profession", value: u.profession },
  { icon: "time-outline", label: "Volunteer Hours", value: `${u.volunteerHours} hrs this year` },
];

export default function ProfileScreen({ navigation }) {
  const { user, logout, role } = useAuth();

  return (
    <View style={styles.fill}>
      <LinearGradient colors={[colors.royalNight, colors.royalDeep, colors.royal]} style={styles.hero}>
        <View style={styles.avatarLg}>
          <Text style={styles.avatarLgTxt}>{user.initials}</Text>
        </View>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.mid}>{user.id} · {user.committee.toUpperCase()}</Text>
        <View style={styles.roleTag}>
          <Text style={styles.roleTagTxt}>{role.toUpperCase()}</Text>
        </View>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.scroll}>
        <GlassCard style={styles.infoList}>
          {rows(user).map((r, idx) => (
            <View key={r.label} style={[styles.infoRow, idx === rows(user).length - 1 && { borderBottomWidth: 0 }]}>
              <View style={styles.ico}><Ionicons name={r.icon} size={17} color={colors.royal} /></View>
              <View>
                <Text style={styles.lb}>{r.label}</Text>
                <Text style={styles.val}>{r.value}</Text>
              </View>
            </View>
          ))}
        </GlassCard>

        <PillButton label="Edit Profile" icon="create-outline" onPress={() => Alert.alert("Edit Profile", "Opening edit form (mock)")} />
        <View style={{ height: 10 }} />
        <PillButton label="Download Membership Card" icon="card-outline" variant="ghost" onPress={() => navigation.navigate("IDCard")} />
        <View style={{ height: 10 }} />
        <PillButton label="Log Out" icon="log-out-outline" variant="ghost" onPress={logout} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: colors.white },
  hero: { paddingTop: 56, paddingBottom: 40, alignItems: "center" },
  avatarLg: { width: 84, height: 84, borderRadius: 26, backgroundColor: colors.sky, borderWidth: 3, borderColor: "rgba(255,255,255,0.5)", alignItems: "center", justifyContent: "center", marginBottom: 12 },
  avatarLgTxt: { color: "#fff", fontWeight: "800", fontSize: 26 },
  name: { color: "#fff", fontSize: 18, fontWeight: "800" },
  mid: { color: "rgba(255,255,255,0.75)", fontSize: 12, letterSpacing: 1, marginTop: 4 },
  roleTag: { marginTop: 10, backgroundColor: "rgba(255,255,255,0.18)", paddingHorizontal: 12, paddingVertical: 5, borderRadius: 999 },
  roleTagTxt: { color: "#fff", fontSize: 10, fontWeight: "800", letterSpacing: 0.5 },
  scroll: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 40 },
  infoList: { marginBottom: 20 },
  infoRow: { flexDirection: "row", alignItems: "center", gap: 13, padding: 14, borderBottomWidth: 1, borderBottomColor: colors.line },
  ico: { width: 36, height: 36, borderRadius: 12, backgroundColor: colors.mist, alignItems: "center", justifyContent: "center" },
  lb: { fontSize: 11, color: colors.inkSoft, fontWeight: "600" },
  val: { fontSize: 13.5, fontWeight: "700", color: colors.ink, marginTop: 1 },
});
