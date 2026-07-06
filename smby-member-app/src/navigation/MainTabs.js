import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { StyleSheet, Platform } from "react-native";
import { colors } from "../theme/colors";
import { useAuth } from "../context/AuthContext";

import HomeScreen from "../screens/HomeScreen";
import AttendanceScreen from "../screens/AttendanceScreen";
import EventsScreen from "../screens/EventsScreen";
import MembersScreen from "../screens/MembersScreen";
import ProfileScreen from "../screens/ProfileScreen";
import AdminDashboardScreen from "../screens/AdminDashboardScreen";

const Tab = createBottomTabNavigator();

const iconFor = {
  Home: "home-outline",
  Attendance: "qr-code-outline",
  Events: "calendar-outline",
  Members: "people-outline",
  Profile: "person-outline",
  Dashboard: "speedometer-outline",
};

export default function MainTabs() {
  const { role } = useAuth();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.royal,
        tabBarInactiveTintColor: colors.inkSoft,
        tabBarShowLabel: true,
        tabBarStyle: styles.tabBar,
        tabBarBackground: () =>
          Platform.OS !== "web" ? (
            <BlurView intensity={50} tint="light" style={StyleSheet.absoluteFill} />
          ) : null,
        tabBarIcon: ({ color, size }) => (
          <Ionicons name={iconFor[route.name]} size={20} color={color} />
        ),
        tabBarLabelStyle: { fontSize: 10, fontWeight: "700" },
      })}
    >
      {role === "admin" && (
        <Tab.Screen name="Dashboard" component={AdminDashboardScreen} />
      )}
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Attendance" component={AttendanceScreen} />
      <Tab.Screen name="Events" component={EventsScreen} />
      <Tab.Screen name="Members" component={MembersScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 20,
    borderRadius: 26,
    height: 68,
    borderTopWidth: 0,
    elevation: 0,
    backgroundColor: Platform.OS === "web" ? "rgba(255,255,255,0.9)" : "transparent",
    shadowColor: colors.royal,
    shadowOpacity: 0.2,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
  },
});
