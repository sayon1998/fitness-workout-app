// src/utils/storage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { WorkoutSession, UserProfile } from '../types';

const KEYS = {
  WORKOUT_SESSIONS: '@fitness_sessions',
  FAVORITES: '@fitness_favorites',
  USER_PROFILE: '@fitness_profile',
  ONBOARDING_DONE: '@fitness_onboarding',
  DARK_MODE: '@fitness_darkmode',
  IS_PREMIUM: '@fitness_premium',
};

// ── Sessions ────────────────────────────────────────────
export const getSessions = async (): Promise<WorkoutSession[]> => {
  try {
    const data = await AsyncStorage.getItem(KEYS.WORKOUT_SESSIONS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const saveSession = async (session: WorkoutSession): Promise<void> => {
  try {
    const existing = await getSessions();
    const updated = [session, ...existing];
    await AsyncStorage.setItem(KEYS.WORKOUT_SESSIONS, JSON.stringify(updated));
  } catch (e) {
    console.error('Error saving session:', e);
  }
};

export const clearSessions = async (): Promise<void> => {
  await AsyncStorage.removeItem(KEYS.WORKOUT_SESSIONS);
};

// ── Favorites ───────────────────────────────────────────
export const getFavorites = async (): Promise<string[]> => {
  try {
    const data = await AsyncStorage.getItem(KEYS.FAVORITES);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const toggleFavorite = async (workoutId: string): Promise<boolean> => {
  try {
    const favorites = await getFavorites();
    const isCurrentlyFav = favorites.includes(workoutId);
    const updated = isCurrentlyFav
      ? favorites.filter(id => id !== workoutId)
      : [...favorites, workoutId];
    await AsyncStorage.setItem(KEYS.FAVORITES, JSON.stringify(updated));
    return !isCurrentlyFav;
  } catch {
    return false;
  }
};

// ── User Profile ─────────────────────────────────────────
export const getUserProfile = async (): Promise<UserProfile | null> => {
  try {
    const data = await AsyncStorage.getItem(KEYS.USER_PROFILE);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
};

export const saveUserProfile = async (profile: UserProfile): Promise<void> => {
  await AsyncStorage.setItem(KEYS.USER_PROFILE, JSON.stringify(profile));
};

// ── Settings ─────────────────────────────────────────────
export const getOnboardingDone = async (): Promise<boolean> => {
  const val = await AsyncStorage.getItem(KEYS.ONBOARDING_DONE);
  return val === 'true';
};

export const setOnboardingDone = async (): Promise<void> => {
  await AsyncStorage.setItem(KEYS.ONBOARDING_DONE, 'true');
};

export const getDarkMode = async (): Promise<boolean> => {
  const val = await AsyncStorage.getItem(KEYS.DARK_MODE);
  return val !== 'false'; // Default dark
};

export const setDarkMode = async (value: boolean): Promise<void> => {
  await AsyncStorage.setItem(KEYS.DARK_MODE, value.toString());
};

export const getIsPremium = async (): Promise<boolean> => {
  const val = await AsyncStorage.getItem(KEYS.IS_PREMIUM);
  return val === 'true';
};

export const setIsPremium = async (value: boolean): Promise<void> => {
  await AsyncStorage.setItem(KEYS.IS_PREMIUM, value.toString());
};
