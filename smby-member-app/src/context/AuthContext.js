import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { demoAccounts, currentUser } from "../data/mockData";
import { isSupabaseConfigured, supabase } from "../lib/supabase";

const AuthContext = createContext(null);

function normalizeSupabaseUser(sessionUser, role = "member") {
  const meta = sessionUser?.user_metadata || {};
  const fullName = meta.full_name || meta.name || sessionUser?.email?.split("@")[0] || currentUser.name;

  return {
    ...currentUser,
    id: meta.member_id || currentUser.id,
    name: fullName,
    initials: meta.initials || fullName.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase(),
    role,
    committee: meta.committee || currentUser.committee,
    position: meta.position || currentUser.position,
    phone: meta.phone || currentUser.phone,
  };
}

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState("member");
  const [user, setUser] = useState(currentUser);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!supabase) return undefined;

    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted || !data.session?.user) return;
      const nextRole = data.session.user.user_metadata?.role || "member";
      setRole(nextRole);
      setUser(normalizeSupabaseUser(data.session.user, nextRole));
      setIsAuthenticated(true);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        setIsAuthenticated(false);
        setUser(currentUser);
        setRole("member");
        return;
      }
      const nextRole = session.user.user_metadata?.role || "member";
      setRole(nextRole);
      setUser(normalizeSupabaseUser(session.user, nextRole));
      setIsAuthenticated(true);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    setError(null);

    try {
      if (isSupabaseConfigured && supabase) {
        const { data, error: signInError } = await supabase.auth.signInWithPassword({ email, password });
        if (signInError) throw signInError;
        const nextRole = data.user?.user_metadata?.role || "member";
        setRole(nextRole);
        setUser(normalizeSupabaseUser(data.user, nextRole));
        setIsAuthenticated(true);
        return true;
      }

      const account = demoAccounts.find(
        (a) => a.email.toLowerCase() === email.trim().toLowerCase() && a.password === password
      );

      if (!account) {
        setError("Invalid email or password. Try the demo accounts listed below.");
        return false;
      }

      setRole(account.role);
      setUser({ ...currentUser, role: account.role });
      setIsAuthenticated(true);
      return true;
    } catch (err) {
      setError(err.message || "Unable to sign in. Please try again.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    if (supabase) await supabase.auth.signOut();
    setIsAuthenticated(false);
    setRole("member");
    setUser(currentUser);
    setError(null);
  };

  const value = useMemo(
    () => ({
      isAuthenticated,
      role,
      user: { ...user, role },
      error,
      loading,
      isSupabaseConfigured,
      login,
      logout,
    }),
    [isAuthenticated, role, user, error, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
