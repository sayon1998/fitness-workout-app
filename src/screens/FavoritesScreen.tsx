// src/screens/FavoritesScreen.tsx
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import WorkoutCard from '../components/WorkoutCard';
import { WORKOUTS } from '../data/workouts';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types';
import { COLORS, FONTS, SPACING } from '../utils/theme';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

const FavoritesScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const { favorites, toggleFavorite, isFavorite } = useApp();

  const favoriteWorkouts = WORKOUTS.filter(w => favorites.includes(w.id));

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient colors={[COLORS.bgDark, COLORS.bgCard]} style={styles.header}>
        <Text style={styles.headerTitle}>Favorites</Text>
        <Text style={styles.headerSub}>
          {favoriteWorkouts.length} saved workout{favoriteWorkouts.length !== 1 ? 's' : ''}
        </Text>
      </LinearGradient>

      {favoriteWorkouts.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>❤️</Text>
          <Text style={styles.emptyTitle}>No Favorites Yet</Text>
          <Text style={styles.emptySub}>
            Tap the heart icon on any workout to save it here for quick access.
          </Text>
        </View>
      ) : (
        <ScrollView
          style={styles.list}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        >
          {favoriteWorkouts.map(workout => (
            <WorkoutCard
              key={workout.id}
              workout={workout}
              onPress={() => navigation.navigate('WorkoutDetail', { workout })}
              onFavorite={() => toggleFavorite(workout.id)}
              isFavorite={isFavorite(workout.id)}
            />
          ))}
          <View style={{ height: 100 }} />
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bgDark },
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
  list: { flex: 1 },
  listContent: { paddingHorizontal: SPACING.base, paddingTop: SPACING.base },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xxl,
  },
  emptyEmoji: { fontSize: 72, marginBottom: SPACING.xl },
  emptyTitle: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.xl,
    fontWeight: '800',
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  emptySub: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.base,
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default FavoritesScreen;
