import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";

const KEYS = {
  USERS: "auth_app_users_list",
  CURRENT_USER: "auth_app_current_session",
};

// Types for our data structures
export interface UserData {
  id: string;
  name: string;
  email: string;
  password?: string;
}

export type SessionUser = Omit<UserData, "password">;

export const StorageService = {
  /**
   * Fetch all registered users from the device
   */
  getUsers: async (): Promise<UserData[]> => {
    try {
      const data = await AsyncStorage.getItem(KEYS.USERS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Failed to fetch users from storage:", error);
      return [];
    }
  },

  /**
   * Save a new user to the local "database"
   */
  saveUser: async (user: UserData): Promise<void> => {
    try {
      const existingUsers = await StorageService.getUsers();
      const updatedUsers = [...existingUsers, user];
      await AsyncStorage.setItem(KEYS.USERS, JSON.stringify(updatedUsers));
    } catch (error) {
      console.error("Failed to save user to storage:", error);
      throw new Error("Storage error: Could not complete registration");
    }
  },

  /**
   * Persist the currently logged-in user securely
   */
  setCurrentUser: async (user: SessionUser | null): Promise<void> => {
    try {
      if (user) {
        await SecureStore.setItemAsync(KEYS.CURRENT_USER, JSON.stringify(user));
      } else {
        await SecureStore.deleteItemAsync(KEYS.CURRENT_USER);
      }
    } catch (error) {
      console.error("Failed to set current session securely:", error);
    }
  },

  /**
   * Retrieve the current session securely
   */
  getCurrentUser: async (): Promise<SessionUser | null> => {
    try {
      const data = await SecureStore.getItemAsync(KEYS.CURRENT_USER);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error("Failed to retrieve secure session:", error);
      return null;
    }
  },

  /**
   * Clear the entire session securely
   */
  clearSession: async (): Promise<void> => {
    try {
      await SecureStore.deleteItemAsync(KEYS.CURRENT_USER);
    } catch (error) {
      console.error("Failed to clear secure session:", error);
    }
  },
};
