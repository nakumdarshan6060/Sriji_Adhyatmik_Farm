import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/authService';
import { STORAGE_KEYS, readStorage, writeStorage } from '../utils/helpers';
import { apiData, persistUsers } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => readStorage(STORAGE_KEYS.users, apiData.defaultUsers));
  const [session, setSession] = useState(() => readStorage(STORAGE_KEYS.session, null));

  useEffect(() => {
    persistUsers(users);
  }, [users]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.session, session);
  }, [session]);

  const value = useMemo(
    () => ({
      user: session,
      users,
      updateUser: (email, updates) => {
        setUsers((current) => current.map((u) => (u.email === email ? { ...u, ...updates } : u)));
        if (session?.email === email) {
          setSession((current) => ({ ...current, ...updates }));
        }
      },
      login: ({ email, password }) => {
        const result = authService.login(users, { email, password });
        if (result.ok) {
          setSession(result.user);
        }
        return result;
      },
      register: ({ name, gender, mobile, email, fullAddress, password }) => {
        const result = authService.register(users, { name, gender, mobile, email, fullAddress, password });
        if (result.ok) {
          setUsers((currentUsers) => [...currentUsers, result.user]);
          setSession(result.user);
        }
        return result;
      },
      logout: () => setSession(null),
    }),
    [session, users],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
