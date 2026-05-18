import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as api from '@/lib/api';

interface User {
  id: number;
  username: string;
}

interface AuthContextValue {
  user: User | null;
  token: string | null;
  initialStats: api.PlayerStatsResponse | null;
  initialAchievements: string[];
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [initialStats, setInitialStats] = useState<api.PlayerStatsResponse | null>(null);
  const [initialAchievements, setInitialAchievements] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem("osrs_token");
    const storedUser = localStorage.getItem("osrs_user");
    if (storedToken && storedUser) {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      } catch {}
    }
    setIsLoading(false);
  }, []);

  const applyAuth = useCallback((res: api.AuthResponse) => {
    setToken(res.token);
    setUser(res.user);
    setInitialStats(res.stats);
    setInitialAchievements(res.achievements);
    localStorage.setItem("osrs_token", res.token);
    localStorage.setItem("osrs_user", JSON.stringify(res.user));
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    const res = await api.login(username, password);
    applyAuth(res);
  }, [applyAuth]);

  const register = useCallback(async (username: string, password: string) => {
    const res = await api.register(username, password);
    applyAuth(res);
  }, [applyAuth]);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    setInitialStats(null);
    setInitialAchievements([]);
    localStorage.removeItem("osrs_token");
    localStorage.removeItem("osrs_user");
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, initialStats, initialAchievements, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
