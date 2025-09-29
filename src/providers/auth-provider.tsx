"use client";

import {
  useState,
  useEffect,
  createContext,
  useContext,
  type ReactNode,
} from "react";
import {
  AuthService,
  type User,
  type LoginCredentials,
  type SignupData,
} from "@/lib/auth";

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  signup: (data: SignupData) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored auth data on mount
    const storedToken = localStorage.getItem("auth_token");
    const storedRefreshToken = localStorage.getItem("refresh_token");

    if (storedToken) {
      setToken(storedToken);
      AuthService.getCurrentUser(storedToken)
        .then(setUser)
        .catch(() => {
          // Token might be expired, try refresh
          if (storedRefreshToken) {
            AuthService.refreshToken(storedRefreshToken)
              .then((auth) => {
                setToken(auth.access_token);
                localStorage.setItem("auth_token", auth.access_token);
                localStorage.setItem("refresh_token", auth.refresh_token);
                return AuthService.getCurrentUser(auth.access_token);
              })
              .then(setUser)
              .catch(() => {
                localStorage.removeItem("auth_token");
                localStorage.removeItem("refresh_token");
              });
          }
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (credentials: LoginCredentials) => {
    const auth = await AuthService.login(credentials);
    setToken(auth.access_token);
    localStorage.setItem("auth_token", auth.access_token);
    localStorage.setItem("refresh_token", auth.refresh_token);

    const userData = await AuthService.getCurrentUser(auth.access_token);
    setUser(userData);
  };

  const signup = async (data: SignupData) => {
    await AuthService.signup(data);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("auth_token");
    localStorage.removeItem("refresh_token");
  };

  return (
    <AuthContext.Provider
      value={{ user, token, login, signup, logout, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
