import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

import type { User } from '@/types/shop';

type StoredAccount = User & { password: string };

/**
 * No backend here — accounts live in memory for the lifetime of the app so the
 * demo login/signup flow has something to check against. Seeded with a demo
 * account so reviewers can sign in without registering first.
 */
const accounts: StoredAccount[] = [
  { id: 'u1', name: 'Demo Shopper', email: 'demo@example.com', password: 'password123' },
];

type AuthContextValue = {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback(async (email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    const account = accounts.find((entry) => entry.email === normalizedEmail);
    if (!account || account.password !== password) {
      throw new Error('Incorrect email or password.');
    }
    setUser({ id: account.id, name: account.name, email: account.email });
  }, []);

  const signup = useCallback(async (name: string, email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (accounts.some((entry) => entry.email === normalizedEmail)) {
      throw new Error('An account with this email already exists.');
    }
    const account: StoredAccount = {
      id: `u${accounts.length + 1}`,
      name: name.trim(),
      email: normalizedEmail,
      password,
    };
    accounts.push(account);
    setUser({ id: account.id, name: account.name, email: account.email });
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const value = useMemo(() => ({ user, login, signup, logout }), [user, login, signup, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
