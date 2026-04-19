// src/components/WorkoutCard.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Workout } from '../types';
import { COLORS, SPACING, BORDER_RADIUS, FONTS } from '../utils/theme';
import { WORKOUT_CATEGORIES } from '../data/workouts';

interface WorkoutCardProps {
  workout: Workout;
  onPress: () => void;
  onFavorite?: () => void;
  isFavorite?: boolean;
  compact?: boolean;
}

const WorkoutCard: React.FC<WorkoutCardProps> = ({
  workout,
  onPress,
  onFavorite,
  isFavorite,
  compact,
}) => {
  const categoryData = WORKOUT_CATEGORIES.find(c => c.name === workout.category);
  const categoryColor = categoryData?.color ?? COLORS.primary;

  const difficultyColor =
    workout.difficulty === 'Beginner'
      ? COLORS.success
      : workout.difficulty === 'Intermediate'
      ? COLORS.warning
      : COLORS.error;

  if (compact) {
    return (
      <TouchableOpacity onPress={onPress} style={styles.compactCard} activeOpacity={0.85}>
        <LinearGradient
          colors={[COLORS.bgCard, COLORS.bgCardLight]}
          style={styles.compactGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={[styles.compactEmoji, { backgroundColor: categoryColor + '20' }]}>
            <Text style={styles.emojiText}>{workout.emoji}</Text>
          </View>
          <View style={styles.compactInfo}>
            <Text style={styles.compactName} numberOfLines={1}>{workout.name}</Text>
            <Text style={styles.compactMeta}>
              {workout.duration}min · {workout.exercises.length} exercises
            </Text>
          </View>
          <View style={[styles.diffBadge, { backgroundColor: difficultyColor + '20' }]}>
            <Text style={[styles.diffText, { color: difficultyColor }]}>
              {workout.difficulty.slice(0, 3)}
            </Text>
          </View>
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity onPress={onPress} style={styles.card} activeOpacity={0.85}>
      <LinearGradient
        colors={[COLORS.bgCard, COLORS.bgCardLight]}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Category color bar */}
        <View style={[styles.colorBar, { backgroundColor: categoryColor }]} />

        <View style={styles.cardContent}>
          <View style={styles.topRow}>
            <View style={[styles.emojiContainer, { backgroundColor: categoryColor + '20' }]}>
              <Text style={styles.emojiLarge}>{workout.emoji}</Text>
            </View>
            {onFavorite && (
              <TouchableOpacity onPress={onFavorite} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                <Ionicons
                  name={isFavorite ? 'heart' : 'heart-outline'}
                  size={22}
                  color={isFavorite ? COLORS.error : COLORS.textSecondary}
                />
              </TouchableOpacity>
            )}
          </View>

          <Text style={styles.workoutName} numberOfLines={2}>
            {workout.name}
          </Text>
          <Text style={styles.workoutDesc} numberOfLines={2}>
            {workout.description}
          </Text>

          <View style={styles.metaRow}>
            <View style={styles.metaChip}>
              <Ionicons name="time-outline" size={12} color={COLORS.primary} />
              <Text style={styles.metaText}>{workout.duration}min</Text>
            </View>
            <View style={styles.metaChip}>
              <Ionicons name="flame-outline" size={12} color={COLORS.warning} />
              <Text style={styles.metaText}>{workout.calories} kcal</Text>
            </View>
            <View style={styles.metaChip}>
              <Ionicons name="barbell-outline" size={12} color={COLORS.info} />
              <Text style={styles.metaText}>{workout.exercises.length} ex</Text>
            </View>
          </View>

          <View style={styles.footer}>
            <View style={[styles.categoryBadge, { backgroundColor: categoryColor + '20' }]}>
              <Text style={[styles.categoryText, { color: categoryColor }]}>
                {workout.category}
              </Text>
            </View>
            <View style={[styles.diffBadge, { backgroundColor: difficultyColor + '20' }]}>
              <Text style={[styles.diffText, { color: difficultyColor }]}>
                {workout.difficulty}
              </Text>
            </View>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    marginBottom: SPACING.base,
  },
  gradient: {
    flexDirection: 'row',
  },
  colorBar: {
    width: 4,
    borderTopLeftRadius: BORDER_RADIUS.lg,
    borderBottomLeftRadius: BORDER_RADIUS.lg,
  },
  cardContent: {
    flex: 1,
    padding: SPACING.base,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  emojiContainer: {
    width: 44,
    height: 44,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emojiLarge: { fontSize: 24 },
  emojiText: { fontSize: 18 },
  workoutName: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.md,
    fontWeight: '700',
    marginBottom: SPACING.xs,
  },
  workoutDesc: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.sm,
    lineHeight: 18,
    marginBottom: SPACING.sm,
  },
  metaRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  metaText: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.xs,
  },
  footer: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  categoryBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: BORDER_RADIUS.full,
  },
  categoryText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: '600',
  },
  diffBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: BORDER_RADIUS.full,
  },
  diffText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: '600',
  },
  // Compact
  compactCard: {
    borderRadius: BORDER_RADIUS.md,
    overflow: 'hidden',
    marginBottom: SPACING.sm,
  },
  compactGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    gap: SPACING.md,
  },
  compactEmoji: {
    width: 44,
    height: 44,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  compactInfo: { flex: 1 },
  compactName: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.base,
    fontWeight: '600',
  },
  compactMeta: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.xs,
    marginTop: 2,
  },
});

export default WorkoutCard;
