// src/screens/WorkoutTimerScreen.tsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import * as Haptics from 'expo-haptics';
import { useApp } from '../context/AppContext';
import { showInterstitialAd } from '../services/admob';
import { RootStackParamList, WorkoutSession } from '../types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../utils/theme';

type RoutePropType = RouteProp<RootStackParamList, 'WorkoutTimer'>;

const WorkoutTimerScreen: React.FC = () => {
  const route = useRoute<RoutePropType>();
  const navigation = useNavigation();
  const { workout } = route.params;
  const { addSession, isPremium } = useApp();

  const [timeLeft, setTimeLeft] = useState(workout.duration * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [currentExercise, setCurrentExercise] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const totalTime = workout.duration * 60;

  // Pulse animation while running
  useEffect(() => {
    if (isRunning) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, { toValue: 1.05, duration: 800, useNativeDriver: true }),
          Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
        ])
      ).start();
    } else {
      pulseAnim.stopAnimation();
      Animated.timing(pulseAnim, { toValue: 1, duration: 200, useNativeDriver: true }).start();
    }
  }, [isRunning]);

  // Countdown tick
  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            handleComplete();
            return 0;
          }
          // Advance exercise based on time
          const elapsed = totalTime - (t - 1);
          const exerciseDuration = totalTime / workout.exercises.length;
          const newExIdx = Math.min(
            Math.floor(elapsed / exerciseDuration),
            workout.exercises.length - 1
          );
          if (newExIdx !== currentExercise) {
            setCurrentExercise(newExIdx);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, timeLeft]);

  const handleComplete = useCallback(async () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsRunning(false);
    setIsFinished(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    const session: WorkoutSession = {
      id: Date.now().toString(),
      workoutId: workout.id,
      workoutName: workout.name,
      date: new Date().toISOString(),
      duration: workout.duration,
      calories: workout.calories,
      completed: true,
    };
    await addSession(session);

    // Show interstitial ad after completion (non-premium)
    if (!isPremium) {
      await showInterstitialAd();
    }
  }, [workout, addSession, isPremium]);

  const toggleTimer = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsRunning(r => !r);
  };

  const resetTimer = () => {
    Alert.alert('Reset Timer', 'Are you sure you want to reset?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Reset',
        onPress: () => {
          if (intervalRef.current) clearInterval(intervalRef.current);
          setIsRunning(false);
          setTimeLeft(totalTime);
          setIsFinished(false);
          setCurrentExercise(0);
        },
      },
    ]);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = 1 - timeLeft / totalTime;
  const circumference = 2 * Math.PI * 110;
  const strokeDashoffset = circumference * (1 - progress);

  const ex = workout.exercises[currentExercise];

  return (
    <LinearGradient colors={[COLORS.bgDark, COLORS.bgCard]} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.workoutName} numberOfLines={1}>{workout.name}</Text>
        <View style={{ width: 40 }} />
      </View>

      {!isFinished ? (
        <>
          {/* Timer circle */}
          <View style={styles.timerSection}>
            <Animated.View style={[styles.timerRing, { transform: [{ scale: pulseAnim }] }]}>
              {/* SVG would be ideal; using view-based ring approximation */}
              <View style={[styles.outerRing, { borderColor: COLORS.primary + '30' }]}>
                <View style={[styles.innerRing, { borderColor: isRunning ? COLORS.primary : COLORS.textMuted }]}>
                  <Text style={styles.timerText}>
                    {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                  </Text>
                  <Text style={styles.timerLabel}>
                    {isRunning ? 'Running' : timeLeft === totalTime ? 'Ready' : 'Paused'}
                  </Text>
                </View>
              </View>
            </Animated.View>

            {/* Progress bar */}
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
            </View>
            <Text style={styles.progressText}>{Math.round(progress * 100)}% complete</Text>
          </View>

          {/* Current exercise */}
          <View style={styles.exerciseCard}>
            <LinearGradient
              colors={[COLORS.bgCard, COLORS.bgCardLight]}
              style={styles.exerciseGrad}
            >
              <Text style={styles.nowLabel}>NOW PERFORMING</Text>
              <View style={styles.exerciseRow}>
                <Text style={styles.exerciseEmoji}>{ex.emoji}</Text>
                <View style={styles.exerciseInfo}>
                  <Text style={styles.exerciseName}>{ex.name}</Text>
                  <Text style={styles.exerciseMeta}>
                    {ex.sets} sets
                    {ex.reps != null ? ` · ${ex.reps} reps` : ''}
                    {ex.duration != null ? ` · ${ex.duration}s` : ''}
                  </Text>
                </View>
                <View style={styles.exIndexBadge}>
                  <Text style={styles.exIndexText}>
                    {currentExercise + 1}/{workout.exercises.length}
                  </Text>
                </View>
              </View>
            </LinearGradient>
          </View>

          {/* Controls */}
          <View style={styles.controls}>
            <TouchableOpacity onPress={resetTimer} style={styles.controlBtn}>
              <Ionicons name="refresh" size={24} color={COLORS.textSecondary} />
            </TouchableOpacity>

            <TouchableOpacity onPress={toggleTimer} activeOpacity={0.9}>
              <LinearGradient
                colors={isRunning ? [COLORS.error, '#FF8C42'] : [COLORS.primary, COLORS.primaryDark]}
                style={styles.playBtn}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Ionicons
                  name={isRunning ? 'pause' : 'play'}
                  size={36}
                  color="#fff"
                />
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleComplete}
              style={styles.controlBtn}
            >
              <Ionicons name="checkmark-done" size={24} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>
        </>
      ) : (
        /* Completion screen */
        <View style={styles.completion}>
          <Text style={styles.completionEmoji}>🎉</Text>
          <Text style={styles.completionTitle}>Workout Complete!</Text>
          <Text style={styles.completionSub}>Amazing work! You crushed it!</Text>

          <View style={styles.completionStats}>
            {[
              { label: 'Duration', value: `${workout.duration} min`, icon: '⏱️' },
              { label: 'Calories', value: `${workout.calories} kcal`, icon: '🔥' },
              { label: 'Exercises', value: `${workout.exercises.length}`, icon: '💪' },
            ].map(s => (
              <View key={s.label} style={styles.completionStat}>
                <Text style={styles.completionStatEmoji}>{s.icon}</Text>
                <Text style={styles.completionStatVal}>{s.value}</Text>
                <Text style={styles.completionStatLabel}>{s.label}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity
            onPress={() => navigation.goBack()}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={[COLORS.primary, COLORS.primaryDark]}
              style={styles.doneBtn}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.doneBtnText}>Done</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      )}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 56,
    paddingHorizontal: SPACING.base,
    paddingBottom: SPACING.base,
  },
  backBtn: {
    backgroundColor: COLORS.bgCardLight,
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  workoutName: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.md,
    fontWeight: '700',
    textAlign: 'center',
  },
  timerSection: {
    alignItems: 'center',
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.lg,
  },
  timerRing: { marginBottom: SPACING.xl },
  outerRing: {
    width: 240,
    height: 240,
    borderRadius: 120,
    borderWidth: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerRing: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerText: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.hero,
    fontWeight: '900',
    letterSpacing: 2,
  },
  timerLabel: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    marginTop: 4,
  },
  progressTrack: {
    width: '80%',
    height: 6,
    backgroundColor: COLORS.bgCardLight,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 3,
  },
  progressText: {
    color: COLORS.textMuted,
    fontSize: FONTS.sizes.sm,
    marginTop: SPACING.sm,
  },
  exerciseCard: {
    marginHorizontal: SPACING.base,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    marginBottom: SPACING.xl,
  },
  exerciseGrad: { padding: SPACING.base },
  nowLabel: {
    color: COLORS.primary,
    fontSize: FONTS.sizes.xs,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: SPACING.sm,
  },
  exerciseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  exerciseEmoji: { fontSize: 36 },
  exerciseInfo: { flex: 1 },
  exerciseName: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.md,
    fontWeight: '700',
  },
  exerciseMeta: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.sm,
    marginTop: 2,
  },
  exIndexBadge: {
    backgroundColor: COLORS.primary + '20',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.full,
  },
  exIndexText: {
    color: COLORS.primary,
    fontSize: FONTS.sizes.xs,
    fontWeight: '700',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.xxl,
  },
  controlBtn: {
    backgroundColor: COLORS.bgCard,
    padding: SPACING.base,
    borderRadius: BORDER_RADIUS.full,
    width: 56,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playBtn: {
    width: 88,
    height: 88,
    borderRadius: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Completion
  completion: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
  },
  completionEmoji: { fontSize: 80, marginBottom: SPACING.xl },
  completionTitle: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.xxxl,
    fontWeight: '900',
    marginBottom: SPACING.sm,
  },
  completionSub: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.base,
    marginBottom: SPACING.xxxl,
  },
  completionStats: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginBottom: SPACING.xxxl,
  },
  completionStat: {
    backgroundColor: COLORS.bgCard,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.base,
    alignItems: 'center',
    flex: 1,
  },
  completionStatEmoji: { fontSize: 28, marginBottom: 4 },
  completionStatVal: {
    color: COLORS.primary,
    fontSize: FONTS.sizes.lg,
    fontWeight: '800',
  },
  completionStatLabel: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.xs,
  },
  doneBtn: {
    paddingHorizontal: 64,
    paddingVertical: SPACING.base,
    borderRadius: BORDER_RADIUS.full,
  },
  doneBtnText: {
    color: '#fff',
    fontSize: FONTS.sizes.md,
    fontWeight: '800',
  },
});

export default WorkoutTimerScreen;
