// src/context/AppContext.tsx
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from 'react';
import { WorkoutSession, UserProfile } from '../types';
import * as Storage from '../utils/storage';

interface AppContextType {
  // Theme
  isDarkMode: boolean;
  toggleDarkMode: () => void;

  // Premium
  isPremium: boolean;
  upgradeToPremium: () => void;

  // Sessions
  sessions: WorkoutSession[];
  addSession: (session: WorkoutSession) => Promise<void>;
  clearAllSessions: () => Promise<void>;

  // Favorites
  favorites: string[];
  toggleFavorite: (workoutId: string) => Promise<void>;
  isFavorite: (workoutId: string) => boolean;

  // User Profile
  userProfile: UserProfile | null;
  saveProfile: (profile: UserProfile) => Promise<void>;

  // Loading
  isLoading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isPremium, setIsPremium] = useState(false);
  const [sessions, setSessions] = useState<WorkoutSession[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load all data on mount
  useEffect(() => {
    const load = async () => {
      const [dark, premium, storedSessions, storedFavs, profile] =
        await Promise.all([
          Storage.getDarkMode(),
          Storage.getIsPremium(),
          Storage.getSessions(),
          Storage.getFavorites(),
          Storage.getUserProfile(),
        ]);

      setIsDarkMode(dark);
      setIsPremium(premium);
      setSessions(storedSessions);
      setFavorites(storedFavs);
      setUserProfile(profile);
      setIsLoading(false);
    };
    load();
  }, []);

  const toggleDarkMode = useCallback(async () => {
    const newVal = !isDarkMode;
    setIsDarkMode(newVal);
    await Storage.setDarkMode(newVal);
  }, [isDarkMode]);

  const upgradeToPremium = useCallback(async () => {
    setIsPremium(true);
    await Storage.setIsPremium(true);
  }, []);

  const addSession = useCallback(async (session: WorkoutSession) => {
    await Storage.saveSession(session);
    setSessions(prev => [session, ...prev]);
  }, []);

  const clearAllSessions = useCallback(async () => {
    await Storage.clearSessions();
    setSessions([]);
  }, []);

  const toggleFavorite = useCallback(
    async (workoutId: string) => {
      const isNowFav = await Storage.toggleFavorite(workoutId);
      setFavorites(prev =>
        isNowFav ? [...prev, workoutId] : prev.filter(id => id !== workoutId)
      );
    },
    []
  );

  const isFavorite = useCallback(
    (workoutId: string) => favorites.includes(workoutId),
    [favorites]
  );

  const saveProfile = useCallback(async (profile: UserProfile) => {
    await Storage.saveUserProfile(profile);
    setUserProfile(profile);
  }, []);

  return (
    <AppContext.Provider
      value={{
        isDarkMode,
        toggleDarkMode,
        isPremium,
        upgradeToPremium,
        sessions,
        addSession,
        clearAllSessions,
        favorites,
        toggleFavorite,
        isFavorite,
        userProfile,
        saveProfile,
        isLoading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
};
