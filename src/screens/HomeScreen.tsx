// src/screens/HomeScreen.tsx
import React, { useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import WorkoutCard from '../components/WorkoutCard';
import BannerAd from '../components/BannerAd';
import { WORKOUTS, WORKOUT_CATEGORIES } from '../data/workouts';
import { RootStackParamList } from '../types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../utils/theme';

const { width } = Dimensions.get('window');

const MOTIVATIONAL_QUOTES = [
  { text: 'No pain, no gain. Push your limits!', author: '💪' },
  { text: 'Your only competition is who you were yesterday.', author: '🏆' },
  { text: 'Sweat now. Shine later.', author: '⚡' },
  { text: 'Small steps every day lead to big changes.', author: '🎯' },
];

type NavProp = NativeStackNavigationProp<RootStackParamList>;

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const { sessions, toggleFavorite, isFavorite } = useApp();

  const quote = useMemo(() => {
    const dayOfYear = Math.floor(Date.now() / 86400000);
    return MOTIVATIONAL_QUOTES[dayOfYear % MOTIVATIONAL_QUOTES.length];
  }, []);

  const featuredWorkouts = WORKOUTS.slice(0, 3);
  const totalWorkouts = sessions.filter(s => s.completed).length;
  const totalCalories = sessions.reduce((sum, s) => sum + s.calories, 0);
  const totalMinutes = sessions.reduce((sum, s) => sum + s.duration, 0);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <LinearGradient
        colors={[COLORS.bgDark, COLORS.bgCard]}
        style={styles.header}
      >
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>Good Morning! 👋</Text>
            <Text style={styles.headerTitle}>Fitness Guide</Text>
          </View>
          <TouchableOpacity
            style={styles.premiumBtn}
            onPress={() => navigation.navigate('Premium')}
          >
            <LinearGradient
              colors={[COLORS.gold, '#FF9F43']}
              style={styles.premiumGrad}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Ionicons name="star" size={14} color="#fff" />
              <Text style={styles.premiumText}>PRO</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          {[
            { label: 'Workouts', value: totalWorkouts.toString(), icon: '🏋️' },
            { label: 'Calories', value: `${totalCalories}`, icon: '🔥' },
            { label: 'Minutes', value: `${totalMinutes}`, icon: '⏱️' },
          ].map(stat => (
            <View key={stat.label} style={styles.statCard}>
              <Text style={styles.statEmoji}>{stat.icon}</Text>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>
      </LinearGradient>

      {/* Banner Ad */}
      <BannerAd />

      {/* Motivational Banner */}
      <LinearGradient
        colors={[COLORS.primary, COLORS.primaryDark]}
        style={styles.quoteBanner}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.quoteEmoji}>{quote.author}</Text>
        <Text style={styles.quoteText}>"{quote.text}"</Text>
      </LinearGradient>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate('BMICalculator')}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={[COLORS.bgCard, COLORS.bgCardLight]}
              style={styles.actionGrad}
            >
              <View style={[styles.actionIcon, { backgroundColor: COLORS.info + '20' }]}>
                <Text style={{ fontSize: 28 }}>⚖️</Text>
              </View>
              <Text style={styles.actionLabel}>BMI{'\n'}Calculator</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => {
              const firstWorkout = WORKOUTS[0];
              navigation.navigate('WorkoutTimer', { workout: firstWorkout });
            }}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={[COLORS.bgCard, COLORS.bgCardLight]}
              style={styles.actionGrad}
            >
              <View style={[styles.actionIcon, { backgroundColor: COLORS.warning + '20' }]}>
                <Text style={{ fontSize: 28 }}>⏱️</Text>
              </View>
              <Text style={styles.actionLabel}>Workout{'\n'}Timer</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate('Premium')}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={[COLORS.bgCard, COLORS.bgCardLight]}
              style={styles.actionGrad}
            >
              <View style={[styles.actionIcon, { backgroundColor: COLORS.gold + '20' }]}>
                <Text style={{ fontSize: 28 }}>👑</Text>
              </View>
              <Text style={styles.actionLabel}>Go{'\n'}Premium</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>

      {/* Categories */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
          {WORKOUT_CATEGORIES.map(cat => (
            <TouchableOpacity
              key={cat.name}
              style={styles.catChip}
              activeOpacity={0.85}
            >
              <LinearGradient
                colors={[cat.color + '30', cat.color + '10']}
                style={styles.catGrad}
              >
                <Text style={styles.catEmoji}>{cat.emoji}</Text>
                <Text style={[styles.catName, { color: cat.color }]}>{cat.name}</Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Featured Workouts */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Workouts</Text>
          <TouchableOpacity onPress={() => {}}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        {featuredWorkouts.map(workout => (
          <WorkoutCard
            key={workout.id}
            workout={workout}
            onPress={() => navigation.navigate('WorkoutDetail', { workout })}
            onFavorite={() => toggleFavorite(workout.id)}
            isFavorite={isFavorite(workout.id)}
          />
        ))}
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgDark,
  },
  content: {
    paddingBottom: 24,
  },
  header: {
    paddingTop: 56,
    paddingHorizontal: SPACING.base,
    paddingBottom: SPACING.xl,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.xl,
  },
  greeting: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.sm,
    marginBottom: 2,
  },
  headerTitle: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.xxl,
    fontWeight: '900',
  },
  premiumBtn: {
    borderRadius: BORDER_RADIUS.full,
    overflow: 'hidden',
  },
  premiumGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 4,
  },
  premiumText: {
    color: '#fff',
    fontSize: FONTS.sizes.xs,
    fontWeight: '800',
  },
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.bgCardLight + '80',
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
  },
  statEmoji: { fontSize: 22, marginBottom: 4 },
  statValue: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.lg,
    fontWeight: '800',
  },
  statLabel: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.xs,
  },
  quoteBanner: {
    margin: SPACING.base,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.base,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  quoteEmoji: { fontSize: 32 },
  quoteText: {
    flex: 1,
    color: '#fff',
    fontSize: FONTS.sizes.sm,
    fontStyle: 'italic',
    lineHeight: 20,
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: SPACING.base,
    marginTop: SPACING.lg,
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
    marginBottom: SPACING.md,
  },
  seeAll: {
    color: COLORS.primary,
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
  },
  quickActions: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  actionCard: {
    flex: 1,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
  },
  actionGrad: {
    padding: SPACING.md,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  actionIcon: {
    width: 52,
    height: 52,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionLabel: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.xs,
    fontWeight: '600',
    textAlign: 'center',
  },
  catScroll: {
    marginHorizontal: -SPACING.base,
    paddingHorizontal: SPACING.base,
  },
  catChip: {
    marginRight: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
  },
  catGrad: {
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    gap: 6,
    minWidth: 80,
  },
  catEmoji: { fontSize: 28 },
  catName: {
    fontSize: FONTS.sizes.xs,
    fontWeight: '700',
  },
});

export default HomeScreen;
