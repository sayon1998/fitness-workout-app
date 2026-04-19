// src/screens/WorkoutsScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import WorkoutCard from '../components/WorkoutCard';
import { WORKOUTS, WORKOUT_CATEGORIES } from '../data/workouts';
import { useApp } from '../context/AppContext';
import { WorkoutCategory, RootStackParamList } from '../types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../utils/theme';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

const WorkoutsScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const { toggleFavorite, isFavorite } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<WorkoutCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = WORKOUTS.filter(w => {
    const matchCat = selectedCategory === 'All' || w.category === selectedCategory;
    const matchSearch =
      !searchQuery ||
      w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={[COLORS.bgDark, COLORS.bgCard]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Workout Library</Text>
        <Text style={styles.headerSub}>{WORKOUTS.length} workouts available</Text>

        {/* Search */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color={COLORS.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search workouts..."
            placeholderTextColor={COLORS.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color={COLORS.textMuted} />
            </TouchableOpacity>
          )}
        </View>
      </LinearGradient>

      {/* Category Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabs}
        contentContainerStyle={styles.tabsContent}
      >
        {['All', ...WORKOUT_CATEGORIES.map(c => c.name)].map(cat => {
          const isActive = selectedCategory === cat;
          const catData = WORKOUT_CATEGORIES.find(c => c.name === cat);
          const color = catData?.color ?? COLORS.primary;
          return (
            <TouchableOpacity
              key={cat}
              onPress={() => setSelectedCategory(cat as WorkoutCategory | 'All')}
              style={[
                styles.tab,
                isActive && { backgroundColor: color + '20', borderColor: color },
              ]}
              activeOpacity={0.8}
            >
              {catData && <Text style={styles.tabEmoji}>{catData.emoji}</Text>}
              <Text style={[styles.tabText, isActive && { color: isActive ? color : COLORS.textSecondary }]}>
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Results count */}
      <View style={styles.resultRow}>
        <Text style={styles.resultText}>
          {filtered.length} {filtered.length === 1 ? 'workout' : 'workouts'} found
        </Text>
      </View>

      {/* Workout List */}
      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={styles.emptyText}>No workouts found</Text>
            <Text style={styles.emptySubText}>Try a different search or category</Text>
          </View>
        ) : (
          filtered.map(workout => (
            <WorkoutCard
              key={workout.id}
              workout={workout}
              onPress={() => navigation.navigate('WorkoutDetail', { workout })}
              onFavorite={() => toggleFavorite(workout.id)}
              isFavorite={isFavorite(workout.id)}
            />
          ))
        )}
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgDark,
  },
  header: {
    paddingTop: 56,
    paddingHorizontal: SPACING.base,
    paddingBottom: SPACING.lg,
  },
  headerTitle: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.xxl,
    fontWeight: '900',
    marginBottom: 2,
  },
  headerSub: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.sm,
    marginBottom: SPACING.base,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.bgCardLight,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.base,
    paddingVertical: 10,
    gap: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.base,
  },
  tabs: {
    backgroundColor: COLORS.bgCard,
    maxHeight: 60,
  },
  tabsContent: {
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.sm,
    gap: SPACING.sm,
    alignItems: 'center',
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.bgCardLight,
    backgroundColor: COLORS.bgCardLight,
  },
  tabEmoji: { fontSize: 14 },
  tabText: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
  },
  resultRow: {
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.sm,
  },
  resultText: {
    color: COLORS.textMuted,
    fontSize: FONTS.sizes.sm,
  },
  list: { flex: 1 },
  listContent: {
    paddingHorizontal: SPACING.base,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 80,
  },
  emptyEmoji: { fontSize: 56, marginBottom: SPACING.base },
  emptyText: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    marginBottom: SPACING.sm,
  },
  emptySubText: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.base,
  },
});

export default WorkoutsScreen;
