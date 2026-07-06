import React from "react";
import { View, Text, StyleSheet, ScrollView, Alert, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius } from "../theme/colors";
import PillButton from "../components/PillButton";
import { useAuth } from "../context/AuthContext";

export default function IDCardScreen({ navigation }) {
  const { user } = useAuth();

  return (
    <LinearGradient colors={[colors.royalNight, colors.royalDeep, colors.royal]} style={styles.fill}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Digital Membership Card</Text>
          <Pressable style={styles.closeBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="close" size={18} color="#fff" />
          </Pressable>
        </View>
        <Text style={styles.sub}>Present at events, kiosks, or gatherings</Text>

        <LinearGradient colors={[colors.royalNight, colors.royalDeep, colors.royal]} style={styles.card}>
          <View style={styles.cardTop}>
            <View style={styles.brandRow}>
              <View style={styles.mono}><Text style={styles.monoTxt}>SM</Text></View>
              <View>
                <Text style={styles.brandName}>SMBY</Text>
                <Text style={styles.brandSub}>MEMBER IDENTITY</Text>
              </View>
            </View>
            <View style={styles.chip} />
          </View>

          <View style={styles.cardMid}>
            <View style={styles.photo}><Text style={styles.photoTxt}>{user.initials}</Text></View>
            <View>
              <Text style={styles.who}>{user.name}</Text>
              <Text style={styles.mno}>{user.id.replace("-", " · ")}</Text>
              <Text style={styles.role}>{user.committee} · {user.position}</Text>
            </View>
          </View>

          <View style={styles.cardBottom}>
            <View style={styles.qr}>
              <Ionicons name="qr-code" size={44} color={colors.ink} />
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.validLabel}>VALID THROUGH</Text>
              <Text style={styles.validDate}>{user.validThrough}</Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.actionsRow}>
          <PillButton
            label="Save as PDF"
            icon="download-outline"
            style={{ flex: 1 }}
            onPress={() => Alert.alert("Saved", "Membership card saved as PDF ✓ (mock)")}
          />
          <Pressable style={styles.outlineBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="close" size={18} color="#fff" />
          </Pressable>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  scroll: { paddingHorizontal: 22, paddingTop: 60, paddingBottom: 40 },
  headerRow: { flexDirection: "row", alignItems: "center", justifyContent: "center", position: "relative" },
  title: { color: "#fff", fontSize: 18, fontWeight: "800", textAlign: "center" },
  closeBtn: { position: "absolute", right: 0, width: 32, height: 32, borderRadius: 10, backgroundColor: "rgba(255,255,255,0.15)", alignItems: "center", justifyContent: "center" },
  sub: { color: "rgba(255,255,255,0.7)", textAlign: "center", fontSize: 12.5, marginTop: 4, marginBottom: 24 },
  card: {
    borderRadius: 26,
    padding: 22,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  cardTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  mono: { width: 36, height: 36, borderRadius: 11, backgroundColor: "rgba(255,255,255,0.16)", borderWidth: 1, borderColor: "rgba(255,255,255,0.3)", alignItems: "center", justifyContent: "center" },
  monoTxt: { color: "#fff", fontWeight: "800", fontSize: 13 },
  brandName: { color: "#fff", fontWeight: "800", fontSize: 12.5 },
  brandSub: { color: "rgba(255,255,255,0.65)", fontSize: 9, fontWeight: "600" },
  chip: { width: 30, height: 22, borderRadius: 5, backgroundColor: "#c9a84c" },
  cardMid: { flexDirection: "row", gap: 16, marginTop: 24, alignItems: "center" },
  photo: { width: 62, height: 62, borderRadius: 16, backgroundColor: colors.sky, borderWidth: 2, borderColor: "rgba(255,255,255,0.6)", alignItems: "center", justifyContent: "center" },
  photoTxt: { color: colors.royalDeep, fontWeight: "800", fontSize: 20 },
  who: { color: "#fff", fontSize: 16, fontWeight: "800" },
  mno: { color: "rgba(255,255,255,0.75)", fontSize: 11.5, marginTop: 3, letterSpacing: 0.5 },
  role: { color: "rgba(255,255,255,0.8)", fontSize: 11, marginTop: 6, fontWeight: "600" },
  cardBottom: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", marginTop: 24 },
  qr: { width: 56, height: 56, borderRadius: 8, backgroundColor: "#fff", alignItems: "center", justifyContent: "center" },
  validLabel: { color: "rgba(255,255,255,0.6)", fontSize: 9, fontWeight: "700", letterSpacing: 0.5 },
  validDate: { color: "#fff", fontSize: 12.5, fontWeight: "700", marginTop: 2 },
  actionsRow: { flexDirection: "row", gap: 10, marginTop: 24 },
  outlineBtn: { width: 52, borderRadius: radius.pill, borderWidth: 1.5, borderColor: "rgba(255,255,255,0.55)", alignItems: "center", justifyContent: "center" },
});
