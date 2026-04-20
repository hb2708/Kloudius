import type React from "react";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { type SessionUser, StorageService, type UserData } from "../services/storage";

interface AuthContextType {
  user: SessionUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  signup: (
    name: string,
    email: string,
    password: string
  ) => Promise<{ success: boolean; message?: string }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize: Check for existing session on app launch
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const persistedUser = await StorageService.getCurrentUser();
        if (persistedUser) {
          setUser(persistedUser);
        }
      } catch (error) {
        console.error("Auth initialization error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    try {
      const users = await StorageService.getUsers();
      const foundUser = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

      if (!foundUser || foundUser.password !== password) {
        return { success: false, message: "Invalid email or password" };
      }

      // Strip password before setting session
      const { password: _, ...sessionUser } = foundUser;

      await StorageService.setCurrentUser(sessionUser);
      setUser(sessionUser);

      return { success: true };
    } catch (_error) {
      return { success: false, message: "An error occurred during login. Please try again." };
    }
  }, []);

  const signup = useCallback(async (name: string, email: string, password: string) => {
    try {
      const users = await StorageService.getUsers();
      const userExists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());

      if (userExists) {
        return { success: false, message: "An account with this email already exists" };
      }

      const newUser: UserData = {
        id: Date.now().toString(),
        name,
        email,
        password,
      };

      await StorageService.saveUser(newUser);

      const { password: _, ...sessionUser } = newUser;

      await StorageService.setCurrentUser(sessionUser);
      setUser(sessionUser);

      return { success: true };
    } catch (_error) {
      return { success: false, message: "Could not complete signup. Please try again." };
    }
  }, []);

  /**
   * Logout function
   */
  const logout = useCallback(async () => {
    try {
      await StorageService.clearSession();
      setUser(null);
    } catch (error) {
      console.error("Logout error:", error);
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      isLoading,
      login,
      signup,
      logout,
    }),
    [user, isLoading, login, signup, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
