import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Switch,
  Pressable,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius } from "../theme/colors";
import PillButton from "../components/PillButton";
import { useAuth } from "../context/AuthContext";

export default function LoginScreen() {
  const { login, error, loading, isSupabaseConfigured } = useAuth();
  const [email, setEmail] = useState("john.paul@smby.org");
  const [password, setPassword] = useState("member123");
  const [remember, setRemember] = useState(true);

  return (
    <LinearGradient colors={[colors.royalNight, colors.royalDeep, colors.royal]} style={styles.fill}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.fill}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.logo}>
            <Text style={styles.logoTxt}>SM</Text>
          </View>
          <Text style={styles.title}>St. Mary's Basilican Youth</Text>
          <Text style={styles.sub}>Sign in to your member account</Text>
          <Text style={styles.modeTxt}>{isSupabaseConfigured ? "Live backend mode" : "Demo mode · add Supabase keys to go live"}</Text>

          <View style={styles.card}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              placeholder="you@parish.org"
            />
            <View style={{ height: 14 }} />
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholder="••••••••"
            />

            {error ? <Text style={styles.errorTxt}>{error}</Text> : null}

            <View style={styles.rowBetween}>
              <View style={styles.rememberRow}>
                <Switch
                  value={remember}
                  onValueChange={setRemember}
                  trackColor={{ true: colors.royal, false: colors.line }}
                  thumbColor="#fff"
                />
                <Text style={styles.rememberTxt}>Remember me</Text>
              </View>
              <Pressable>
                <Text style={styles.forgot}>Forgot?</Text>
              </Pressable>
            </View>

            <PillButton label={loading ? "Signing In..." : "Sign In"} icon="log-in-outline" onPress={() => login(email, password)} />

            <View style={styles.dividerRow}>
              <View style={styles.line} />
              <Text style={styles.dividerTxt}>OR CONTINUE WITH</Text>
              <View style={styles.line} />
            </View>
            <View style={styles.altRow}>
              <View style={styles.altBtn}>
                <Ionicons name="finger-print-outline" size={16} color={colors.ink} />
                <Text style={styles.altTxt}>Biometric</Text>
              </View>
              <View style={styles.altBtn}>
                <Ionicons name="keypad-outline" size={16} color={colors.ink} />
                <Text style={styles.altTxt}>OTP</Text>
              </View>
            </View>

            <View style={styles.demoBox}>
              <Text style={styles.demoTitle}>Demo accounts</Text>
              <Text style={styles.demoLine}>Member: john.paul@smby.org / member123</Text>
              <Text style={styles.demoLine}>Executive: anita.rodrigues@smby.org / exec123</Text>
              <Text style={styles.demoLine}>Admin: admin@smby.org / admin123</Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  scroll: { flexGrow: 1, paddingHorizontal: 26, paddingTop: 90, paddingBottom: 40 },
  logo: {
    width: 74,
    height: 74,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.14)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  logoTxt: { color: "#fff", fontWeight: "800", fontSize: 22 },
  title: { color: "#fff", textAlign: "center", fontSize: 22, fontWeight: "800" },
  sub: { color: "rgba(255,255,255,0.72)", textAlign: "center", fontSize: 14, marginTop: 6, marginBottom: 30 },
  card: { backgroundColor: "rgba(255,255,255,0.96)", borderRadius: 24, padding: 22 },
  label: { fontSize: 12, fontWeight: "700", color: colors.inkSoft, textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 7 },
  input: {
    borderWidth: 1.5,
    borderColor: colors.line,
    borderRadius: radius.sm,
    paddingHorizontal: 15,
    paddingVertical: 13,
    fontSize: 14.5,
    color: colors.ink,
    backgroundColor: "#fff",
  },
  errorTxt: { color: colors.absent, fontSize: 12.5, fontWeight: "600", marginTop: 10 },
  rowBetween: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginVertical: 16 },
  rememberRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  rememberTxt: { fontSize: 13, color: colors.inkSoft, fontWeight: "500" },
  forgot: { fontSize: 13, color: colors.royal, fontWeight: "700" },
  dividerRow: { flexDirection: "row", alignItems: "center", gap: 10, marginVertical: 18 },
  line: { flex: 1, height: 1, backgroundColor: colors.line },
  dividerTxt: { fontSize: 11, color: colors.inkSoft, fontWeight: "700" },
  altRow: { flexDirection: "row", gap: 10 },
  altBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderWidth: 1.5,
    borderColor: colors.line,
    borderRadius: radius.sm,
    paddingVertical: 12,
  },
  altTxt: { fontSize: 12.5, fontWeight: "700", color: colors.ink },
  demoBox: { marginTop: 20, padding: 12, backgroundColor: colors.mist2, borderRadius: radius.sm },
  demoTitle: { fontSize: 11, fontWeight: "800", color: colors.inkSoft, marginBottom: 5, textTransform: "uppercase" },
  demoLine: { fontSize: 11.5, color: colors.inkSoft, marginTop: 2 },
  modeTxt: { color: "rgba(255,255,255,0.78)", textAlign: "center", fontSize: 12, fontWeight: "700", marginTop: -20, marginBottom: 22 },
});
