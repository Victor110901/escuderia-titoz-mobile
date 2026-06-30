import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { authService } from "../services/authService";
import { setUnauthorizedHandler } from "../services/api";
import { tokenStorage } from "../services/tokenStorage";
import type { LoginPayload, RegisterPayload, User } from "../types/api";

type AuthContextValue = {
  user: User | null;
  bootstrapping: boolean;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
  refreshMe: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [bootstrapping, setBootstrapping] = useState(true);

  const logout = useCallback(async () => {
    await tokenStorage.clearToken();
    setUser(null);
  }, []);

  const refreshMe = useCallback(async () => {
    const me = await authService.me();
    setUser(me);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      void logout();
    });

    return () => setUnauthorizedHandler(null);
  }, [logout]);

  useEffect(() => {
    async function bootstrap() {
      const token = await tokenStorage.getToken();

      if (!token) {
        setBootstrapping(false);
        return;
      }

      try {
        await refreshMe();
      } catch {
        await logout();
      } finally {
        setBootstrapping(false);
      }
    }

    void bootstrap();
  }, [logout, refreshMe]);

  const login = useCallback(async (payload: LoginPayload) => {
    const response = await authService.login(payload);
    await tokenStorage.setToken(response.accessToken);
    setUser(response.user);
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    const response = await authService.register(payload);
    await tokenStorage.setToken(response.accessToken);
    setUser(response.user);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      bootstrapping,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === "ADMIN",
      login,
      register,
      logout,
      refreshMe,
    }),
    [bootstrapping, login, logout, refreshMe, register, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth deve ser usado dentro de AuthProvider");
  }

  return context;
}
