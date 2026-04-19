// src/screens/WorkoutDetailScreen.tsx
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types';
import { WORKOUT_CATEGORIES } from '../data/workouts';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../utils/theme';

type RoutePropType = RouteProp<RootStackParamList, 'WorkoutDetail'>;
type NavProp = NativeStackNavigationProp<RootStackParamList>;

const WorkoutDetailScreen: React.FC = () => {
  const route = useRoute<RoutePropType>();
  const navigation = useNavigation<NavProp>();
  const { workout } = route.params;
  const { toggleFavorite, isFavorite } = useApp();

  const catData = WORKOUT_CATEGORIES.find(c => c.name === workout.category);
  const categoryColor = catData?.color ?? COLORS.primary;
  const fav = isFavorite(workout.id);

  const difficultyColor =
    workout.difficulty === 'Beginner'
      ? COLORS.success
      : workout.difficulty === 'Intermediate'
      ? COLORS.warning
      : COLORS.error;

  return (
    <View style={styles.container}>
      {/* Hero */}
      <LinearGradient
        colors={[COLORS.bgCard, COLORS.bgDark]}
        style={styles.hero}
      >
        <View style={[styles.colorAccent, { backgroundColor: categoryColor }]} />

        {/* Back & Fav buttons */}
        <View style={styles.heroButtons}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.iconBtn}
          >
            <Ionicons name="arrow-back" size={22} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => toggleFavorite(workout.id)}
            style={styles.iconBtn}
          >
            <Ionicons
              name={fav ? 'heart' : 'heart-outline'}
              size={22}
              color={fav ? COLORS.error : COLORS.textPrimary}
            />
          </TouchableOpacity>
        </View>

        {/* Emoji & Title */}
        <View style={[styles.emojiRing, { borderColor: categoryColor + '50' }]}>
          <Text style={styles.heroEmoji}>{workout.emoji}</Text>
        </View>
        <Text style={styles.heroTitle}>{workout.name}</Text>
        <Text style={styles.heroDesc}>{workout.description}</Text>

        {/* Meta chips */}
        <View style={styles.metaRow}>
          {[
            { icon: 'time', label: `${workout.duration} min`, color: COLORS.info },
            { icon: 'flame', label: `${workout.calories} kcal`, color: COLORS.warning },
            { icon: 'barbell', label: `${workout.exercises.length} exercises`, color: COLORS.primary },
          ].map(m => (
            <View key={m.label} style={[styles.metaChip, { backgroundColor: m.color + '20' }]}>
              <Ionicons name={m.icon as any} size={14} color={m.color} />
              <Text style={[styles.metaText, { color: m.color }]}>{m.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.badgeRow}>
          <View style={[styles.badge, { backgroundColor: categoryColor + '20' }]}>
            <Text style={[styles.badgeText, { color: categoryColor }]}>
              {catData?.emoji} {workout.category}
            </Text>
          </View>
          <View style={[styles.badge, { backgroundColor: difficultyColor + '20' }]}>
            <Text style={[styles.badgeText, { color: difficultyColor }]}>
              {workout.difficulty}
            </Text>
          </View>
        </View>
      </LinearGradient>

      {/* Exercise list */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionTitle}>Exercises</Text>

        {workout.exercises.map((ex, idx) => (
          <View key={ex.id} style={styles.exCard}>
            <LinearGradient
              colors={[COLORS.bgCard, COLORS.bgCardLight]}
              style={styles.exGrad}
            >
              <View style={styles.exHeader}>
                <View style={styles.exNumBadge}>
                  <Text style={styles.exNum}>{idx + 1}</Text>
                </View>
                <View style={styles.exEmoji}>
                  <Text style={{ fontSize: 28 }}>{ex.emoji}</Text>
                </View>
                <View style={styles.exInfo}>
                  <Text style={styles.exName}>{ex.name}</Text>
                  <Text style={styles.exMuscles}>
                    {ex.muscleGroups.join(' · ')}
                  </Text>
                </View>
              </View>

              {/* Stats row */}
              <View style={styles.exStats}>
                <View style={styles.exStat}>
                  <Text style={styles.exStatVal}>{ex.sets}</Text>
                  <Text style={styles.exStatLabel}>Sets</Text>
                </View>
                {ex.reps != null && (
                  <View style={styles.exStat}>
                    <Text style={styles.exStatVal}>{ex.reps}</Text>
                    <Text style={styles.exStatLabel}>Reps</Text>
                  </View>
                )}
                {ex.duration != null && (
                  <View style={styles.exStat}>
                    <Text style={styles.exStatVal}>{ex.duration}s</Text>
                    <Text style={styles.exStatLabel}>Duration</Text>
                  </View>
                )}
                <View style={styles.exStat}>
                  <Text style={styles.exStatVal}>{ex.restTime}s</Text>
                  <Text style={styles.exStatLabel}>Rest</Text>
                </View>
              </View>

              {/* Instructions */}
              <Text style={styles.instrTitle}>Instructions</Text>
              {ex.instructions.map((step, si) => (
                <View key={si} style={styles.instrRow}>
                  <View style={styles.instrDot}>
                    <Text style={styles.instrDotText}>{si + 1}</Text>
                  </View>
                  <Text style={styles.instrText}>{step}</Text>
                </View>
              ))}
            </LinearGradient>
          </View>
        ))}

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Start Button */}
      <View style={styles.startContainer}>
        <TouchableOpacity
          onPress={() => navigation.navigate('WorkoutTimer', { workout })}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={[categoryColor, categoryColor + 'AA']}
            style={styles.startBtn}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Ionicons name="play" size={22} color="#fff" />
            <Text style={styles.startText}>Start Workout</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bgDark },
  hero: {
    paddingTop: 56,
    paddingHorizontal: SPACING.base,
    paddingBottom: SPACING.xl,
    alignItems: 'center',
    position: 'relative',
  },
  colorAccent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
  },
  heroButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: SPACING.xl,
  },
  iconBtn: {
    backgroundColor: COLORS.bgCardLight,
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
  },
  emojiRing: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.base,
  },
  heroEmoji: { fontSize: 52 },
  heroTitle: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.xxl,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  heroDesc: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.base,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: SPACING.lg,
  },
  metaRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: BORDER_RADIUS.full,
  },
  metaText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: '700',
  },
  badgeRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  badge: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.full,
  },
  badgeText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '700',
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: SPACING.base, paddingTop: SPACING.base },
  sectionTitle: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.lg,
    fontWeight: '800',
    marginBottom: SPACING.md,
  },
  exCard: {
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    marginBottom: SPACING.md,
  },
  exGrad: { padding: SPACING.base },
  exHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginBottom: SPACING.md,
  },
  exNumBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primary + '30',
    justifyContent: 'center',
    alignItems: 'center',
  },
  exNum: {
    color: COLORS.primary,
    fontSize: FONTS.sizes.sm,
    fontWeight: '800',
  },
  exEmoji: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.bgCardLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  exInfo: { flex: 1 },
  exName: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.base,
    fontWeight: '700',
  },
  exMuscles: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.xs,
    marginTop: 2,
  },
  exStats: {
    flexDirection: 'row',
    backgroundColor: COLORS.bgDark,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    justifyContent: 'space-around',
  },
  exStat: { alignItems: 'center' },
  exStatVal: {
    color: COLORS.primary,
    fontSize: FONTS.sizes.lg,
    fontWeight: '800',
  },
  exStatLabel: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.xs,
  },
  instrTitle: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.sm,
    fontWeight: '700',
    marginBottom: SPACING.sm,
  },
  instrRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  instrDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  instrDotText: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: '800',
  },
  instrText: {
    flex: 1,
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.sm,
    lineHeight: 20,
  },
  startContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.base,
    paddingBottom: 32,
    backgroundColor: COLORS.bgDark + 'F0',
  },
  startBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.base,
    borderRadius: BORDER_RADIUS.full,
    gap: SPACING.sm,
  },
  startText: {
    color: '#fff',
    fontSize: FONTS.sizes.md,
    fontWeight: '800',
  },
});

export default WorkoutDetailScreen;
