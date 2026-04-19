// src/screens/ProgressScreen.tsx
import React, { useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../utils/theme';

const { width } = Dimensions.get('window');
const CHART_WIDTH = width - SPACING.base * 2;
const CHART_HEIGHT = 160;

const ProgressScreen: React.FC = () => {
  const { sessions, clearAllSessions } = useApp();

  const stats = useMemo(() => {
    const completed = sessions.filter(s => s.completed);
    const totalCalories = completed.reduce((sum, s) => sum + s.calories, 0);
    const totalMinutes = completed.reduce((sum, s) => sum + s.duration, 0);

    // Last 7 days workout count per day
    const now = Date.now();
    const weekData = Array.from({ length: 7 }, (_, i) => {
      const day = new Date(now - (6 - i) * 86400000);
      const dayStr = day.toISOString().slice(0, 10);
      const count = completed.filter(s => s.date.startsWith(dayStr)).length;
      const label = day.toLocaleDateString('en', { weekday: 'short' }).slice(0, 2);
      return { label, count, day: dayStr };
    });

    const maxCount = Math.max(...weekData.map(d => d.count), 1);

    return { completed, totalCalories, totalMinutes, weekData, maxCount };
  }, [sessions]);

  const handleClear = () => {
    Alert.alert(
      'Clear History',
      'This will delete all your workout history. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: clearAllSessions },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <LinearGradient colors={[COLORS.bgDark, COLORS.bgCard]} style={styles.header}>
        <Text style={styles.headerTitle}>Progress</Text>
        <Text style={styles.headerSub}>Your fitness journey</Text>
      </LinearGradient>

      {/* Stats cards */}
      <View style={styles.statsGrid}>
        {[
          {
            label: 'Workouts',
            value: stats.completed.length.toString(),
            emoji: '🏋️',
            color: COLORS.primary,
          },
          {
            label: 'Calories',
            value: stats.totalCalories.toString(),
            emoji: '🔥',
            color: COLORS.warning,
          },
          {
            label: 'Minutes',
            value: stats.totalMinutes.toString(),
            emoji: '⏱️',
            color: COLORS.info,
          },
          {
            label: 'This Week',
            value: stats.weekData.reduce((s, d) => s + d.count, 0).toString(),
            emoji: '📅',
            color: COLORS.accent,
          },
        ].map(stat => (
          <View key={stat.label} style={styles.statCard}>
            <LinearGradient
              colors={[COLORS.bgCard, COLORS.bgCardLight]}
              style={styles.statGrad}
            >
              <Text style={styles.statEmoji}>{stat.emoji}</Text>
              <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </LinearGradient>
          </View>
        ))}
      </View>

      {/* Weekly Bar Chart */}
      <View style={styles.chartCard}>
        <LinearGradient colors={[COLORS.bgCard, COLORS.bgCardLight]} style={styles.chartGrad}>
          <Text style={styles.chartTitle}>Workouts This Week</Text>

          <View style={styles.barChart}>
            {stats.weekData.map((day, i) => {
              const barH = day.count > 0
                ? Math.max(16, (day.count / stats.maxCount) * (CHART_HEIGHT - 48))
                : 4;
              const isToday = day.day === new Date().toISOString().slice(0, 10);
              return (
                <View key={i} style={styles.barColumn}>
                  <View style={styles.barWrapper}>
                    <LinearGradient
                      colors={
                        day.count > 0
                          ? [COLORS.primary, COLORS.primaryDark]
                          : [COLORS.bgCardLight, COLORS.bgCardLight]
                      }
                      style={[styles.bar, { height: barH }]}
                    />
                  </View>
                  <Text style={styles.barCount}>
                    {day.count > 0 ? day.count : ''}
                  </Text>
                  <Text
                    style={[styles.barLabel, isToday && { color: COLORS.primary, fontWeight: '800' }]}
                  >
                    {day.label}
                  </Text>
                </View>
              );
            })}
          </View>

          {stats.completed.length === 0 && (
            <Text style={styles.noDataText}>
              Complete workouts to see your progress here!
            </Text>
          )}
        </LinearGradient>
      </View>

      {/* Recent Workouts */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Workouts</Text>
          {sessions.length > 0 && (
            <TouchableOpacity onPress={handleClear}>
              <Text style={styles.clearText}>Clear All</Text>
            </TouchableOpacity>
          )}
        </View>

        {sessions.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>📊</Text>
            <Text style={styles.emptyTitle}>No workouts yet</Text>
            <Text style={styles.emptySub}>
              Start your first workout to track progress!
            </Text>
          </View>
        ) : (
          sessions.slice(0, 20).map(session => {
            const date = new Date(session.date);
            const dateStr = date.toLocaleDateString('en', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            });
            const timeStr = date.toLocaleTimeString('en', {
              hour: '2-digit',
              minute: '2-digit',
            });
            return (
              <View key={session.id} style={styles.sessionCard}>
                <LinearGradient
                  colors={[COLORS.bgCard, COLORS.bgCardLight]}
                  style={styles.sessionGrad}
                >
                  <View
                    style={[
                      styles.sessionDot,
                      { backgroundColor: session.completed ? COLORS.primary : COLORS.error },
                    ]}
                  />
                  <View style={styles.sessionInfo}>
                    <Text style={styles.sessionName}>{session.workoutName}</Text>
                    <Text style={styles.sessionDate}>
                      {dateStr} · {timeStr}
                    </Text>
                  </View>
                  <View style={styles.sessionMeta}>
                    <Text style={styles.sessionCalories}>🔥 {session.calories}</Text>
                    <Text style={styles.sessionDuration}>⏱ {session.duration}m</Text>
                  </View>
                  <Ionicons
                    name={session.completed ? 'checkmark-circle' : 'close-circle'}
                    size={20}
                    color={session.completed ? COLORS.primary : COLORS.error}
                  />
                </LinearGradient>
              </View>
            );
          })
        )}
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bgDark },
  content: { paddingBottom: 24 },
  header: {
    paddingTop: 56,
    paddingHorizontal: SPACING.base,
    paddingBottom: SPACING.xl,
  },
  headerTitle: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.xxl,
    fontWeight: '900',
  },
  headerSub: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.sm,
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: SPACING.base,
    gap: SPACING.sm,
  },
  statCard: {
    width: (width - SPACING.base * 2 - SPACING.sm) / 2,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
  },
  statGrad: {
    padding: SPACING.base,
    alignItems: 'center',
  },
  statEmoji: { fontSize: 28, marginBottom: SPACING.xs },
  statValue: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: '900',
  },
  statLabel: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.sm,
    marginTop: 2,
  },
  chartCard: {
    marginHorizontal: SPACING.base,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    marginBottom: SPACING.lg,
  },
  chartGrad: { padding: SPACING.base },
  chartTitle: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.md,
    fontWeight: '800',
    marginBottom: SPACING.base,
  },
  barChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: CHART_HEIGHT,
    gap: SPACING.sm,
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: CHART_HEIGHT,
  },
  barWrapper: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
    flex: 1,
  },
  bar: {
    width: '80%',
    borderRadius: BORDER_RADIUS.sm,
    minHeight: 4,
  },
  barCount: {
    color: COLORS.primary,
    fontSize: FONTS.sizes.xs,
    fontWeight: '700',
    marginTop: 4,
    height: 16,
  },
  barLabel: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.xs,
    fontWeight: '600',
  },
  noDataText: {
    color: COLORS.textMuted,
    textAlign: 'center',
    fontSize: FONTS.sizes.sm,
    marginTop: SPACING.md,
  },
  section: {
    paddingHorizontal: SPACING.base,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.lg,
    fontWeight: '800',
  },
  clearText: {
    color: COLORS.error,
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: SPACING.xxxl,
  },
  emptyEmoji: { fontSize: 56, marginBottom: SPACING.base },
  emptyTitle: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    marginBottom: SPACING.sm,
  },
  emptySub: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.base,
    textAlign: 'center',
  },
  sessionCard: {
    borderRadius: BORDER_RADIUS.md,
    overflow: 'hidden',
    marginBottom: SPACING.sm,
  },
  sessionGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.base,
    gap: SPACING.md,
  },
  sessionDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  sessionInfo: { flex: 1 },
  sessionName: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.base,
    fontWeight: '600',
  },
  sessionDate: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.xs,
    marginTop: 2,
  },
  sessionMeta: {
    alignItems: 'flex-end',
    gap: 2,
  },
  sessionCalories: {
    color: COLORS.warning,
    fontSize: FONTS.sizes.xs,
    fontWeight: '700',
  },
  sessionDuration: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.xs,
  },
});

export default ProgressScreen;
