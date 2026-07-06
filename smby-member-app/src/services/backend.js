import { supabase, isSupabaseConfigured } from "../lib/supabase";
import {
  adminStats,
  attendanceStats,
  calendarDays,
  currentUser,
  events,
  members,
  notifications,
} from "../data/mockData";

export const backendMode = isSupabaseConfigured ? "supabase" : "mock";

function normalizeEvent(row) {
  if (!row) return row;
  if (row.day && row.month) return row;

  const startsAt = row.starts_at ? new Date(row.starts_at) : null;
  const day = startsAt ? String(startsAt.getDate()).padStart(2, "0") : "--";
  const month = startsAt ? startsAt.toLocaleString("en", { month: "short" }).toUpperCase() : "---";
  const date = startsAt ? startsAt.toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : row.date;

  return {
    ...row,
    id: row.id,
    title: row.title,
    day,
    month,
    date,
    location: row.location || "Venue to be updated",
    featured: Boolean(row.featured),
  };
}

function normalizeMember(row) {
  if (!row) return row;
  return {
    ...row,
    initials: row.initials || row.name?.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase(),
    role: row.role && row.committee ? `${row.role} · ${row.committee}` : row.role || row.committee || "Member",
    phone: row.phone || "",
  };
}

export async function fetchMemberProfile(userId) {
  if (!supabase) return currentUser;

  const { data, error } = await supabase
    .from("members")
    .select("*")
    .eq("auth_user_id", userId)
    .single();

  if (error) throw error;
  return data;
}

export async function fetchHomeData() {
  if (!supabase) {
    return { attendanceStats, calendarDays, events, notifications };
  }

  const [eventsResult, notificationsResult] = await Promise.all([
    supabase.from("events").select("*").order("starts_at", { ascending: true }).limit(10),
    supabase.from("notifications").select("*").order("created_at", { ascending: false }).limit(10),
  ]);

  if (eventsResult.error) throw eventsResult.error;
  if (notificationsResult.error) throw notificationsResult.error;

  return {
    attendanceStats,
    calendarDays,
    events: (eventsResult.data || []).map(normalizeEvent),
    notifications: notificationsResult.data || [],
  };
}

export async function fetchMembers() {
  if (!supabase) return members;

  const { data, error } = await supabase
    .from("members")
    .select("id, name, role, initials, phone, committee")
    .order("name", { ascending: true });

  if (error) throw error;
  return (data || []).map(normalizeMember);
}

export async function fetchEvents() {
  if (!supabase) return events;

  const { data, error } = await supabase
    .from("events")
    .select("*")
    .order("starts_at", { ascending: true });

  if (error) throw error;
  return (data || []).map(normalizeEvent);
}

export async function fetchAdminStats() {
  if (!supabase) return adminStats;
  return adminStats;
}
