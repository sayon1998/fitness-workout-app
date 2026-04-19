// src/types/index.ts

export interface Exercise {
  id: string;
  name: string;
  category: WorkoutCategory;
  description: string;
  duration?: number; // seconds
  reps?: number;
  sets: number;
  restTime: number; // seconds
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  muscleGroups: string[];
  instructions: string[];
  imageUrl?: string;
  emoji: string;
}

export interface Workout {
  id: string;
  name: string;
  category: WorkoutCategory;
  description: string;
  duration: number; // minutes
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  exercises: Exercise[];
  emoji: string;
  calories: number;
}

export type WorkoutCategory =
  | 'Chest'
  | 'Abs'
  | 'Legs'
  | 'Arms'
  | 'Shoulders'
  | 'Full Body'
  | 'Yoga';

export interface WorkoutSession {
  id: string;
  workoutId: string;
  workoutName: string;
  date: string;
  duration: number; // minutes
  calories: number;
  completed: boolean;
}

export interface UserProfile {
  name: string;
  height: number; // cm
  weight: number; // kg
  age: number;
  fitnessGoal: string;
  isPremium: boolean;
}

export interface BMIResult {
  bmi: number;
  category: 'Underweight' | 'Normal' | 'Overweight' | 'Obese';
  color: string;
  advice: string;
}

export type RootStackParamList = {
  Onboarding: undefined;
  MainTabs: undefined;
  WorkoutDetail: { workout: Workout };
  WorkoutTimer: { workout: Workout };
  BMICalculator: undefined;
  Settings: undefined;
  Premium: undefined;
  PrivacyPolicy: undefined;
  About: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Workouts: undefined;
  Progress: undefined;
  Favorites: undefined;
  Profile: undefined;
};
