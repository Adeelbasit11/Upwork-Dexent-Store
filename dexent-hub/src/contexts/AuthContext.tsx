import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { authService, type UserData, type LoginData, type RegisterData, type UpdateProfileData } from "@/services/authService";

interface AuthContextType {
  user: UserData | null;
  loading: boolean;
  login: (data: LoginData) => Promise<UserData>;
  register: (data: RegisterData) => Promise<UserData>;
  logout: () => void;
  updateProfile: (data: UpdateProfileData) => Promise<UserData>;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserData | null>(authService.getCurrentUser());
  const [loading, setLoading] = useState(false);

  // Verify token on mount
  useEffect(() => {
    const verifyUser = async () => {
      if (authService.isLoggedIn()) {
        try {
          const me = await authService.getMe();
          setUser((prev) => (prev ? { ...prev, ...me } : null));
        } catch {
          authService.logout();
          setUser(null);
        }
      }
    };
    verifyUser();
  }, []);

  const login = async (data: LoginData) => {
    setLoading(true);
    try {
      const userData = await authService.login(data);
      setUser(userData);
      return userData;
    } finally {
      setLoading(false);
    }
  };

  const register = async (data: RegisterData) => {
    setLoading(true);
    try {
      const userData = await authService.register(data);
      setUser(userData);
      return userData;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const updateProfile = async (data: UpdateProfileData) => {
    const updated = await authService.updateProfile(data);
    setUser((prev) => (prev ? { ...prev, ...updated } : null));
    localStorage.setItem("user", JSON.stringify({ ...user, ...updated }));
    return updated;
  };

  const isAdmin = user?.role === "admin";

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
