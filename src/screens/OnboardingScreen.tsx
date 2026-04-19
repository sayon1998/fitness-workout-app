// src/screens/OnboardingScreen.tsx
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../utils/theme';
import { setOnboardingDone } from '../utils/storage';

const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    id: 1,
    emoji: '🏋️',
    title: 'Train Like\nA Champion',
    subtitle:
      'Access 50+ professional workout routines for every fitness level. From beginner to advanced.',
    gradient: ['#0A1628', '#1E3A5F'] as [string, string],
    accent: COLORS.primary,
  },
  {
    id: 2,
    emoji: '📊',
    title: 'Track Your\nProgress',
    subtitle:
      'Monitor your fitness journey with detailed charts and statistics. See how far you have come.',
    gradient: ['#0A1628', '#1A2F1A'] as [string, string],
    accent: '#00D4AA',
  },
  {
    id: 3,
    emoji: '🎯',
    title: 'Achieve Your\nGoals',
    subtitle:
      'Set goals, build habits, and transform your body. Your fitness journey starts right here.',
    gradient: ['#0A1628', '#2F1A2F'] as [string, string],
    accent: '#A29BFE',
  },
];

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Onboarding'>;
};

const OnboardingScreen: React.FC<Props> = ({ navigation }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const goToNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      const next = currentIndex + 1;
      setCurrentIndex(next);
      scrollRef.current?.scrollTo({ x: next * width, animated: true });
    } else {
      handleGetStarted();
    }
  };

  const handleGetStarted = async () => {
    await setOnboardingDone();
    navigation.replace('MainTabs');
  };

  const slide = SLIDES[currentIndex];

  return (
    <LinearGradient colors={slide.gradient} style={styles.container}>
      {/* Skip button */}
      <TouchableOpacity
        style={styles.skipBtn}
        onPress={handleGetStarted}
        activeOpacity={0.7}
      >
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      {/* Slides */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        style={{ flex: 1 }}
      >
        {SLIDES.map((s, idx) => (
          <View key={s.id} style={styles.slide}>
            {/* Big emoji */}
            <View style={[styles.emojiRing, { borderColor: s.accent + '40' }]}>
              <View style={[styles.emojiInner, { backgroundColor: s.accent + '15' }]}>
                <Text style={styles.emoji}>{s.emoji}</Text>
              </View>
            </View>

            {/* Text */}
            <Text style={[styles.title, { color: s.accent }]}>{s.title}</Text>
            <Text style={styles.subtitle}>{s.subtitle}</Text>

            {/* Features (last slide only) */}
            {idx === 2 && (
              <View style={styles.features}>
                {['100% Offline', 'No Equipment Needed', 'Track Progress'].map(f => (
                  <View key={f} style={styles.featureRow}>
                    <Ionicons name="checkmark-circle" size={18} color={COLORS.primary} />
                    <Text style={styles.featureText}>{f}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        ))}
      </ScrollView>

      {/* Bottom controls */}
      <View style={styles.bottom}>
        {/* Dots */}
        <View style={styles.dots}>
          {SLIDES.map((_, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => {
                setCurrentIndex(i);
                scrollRef.current?.scrollTo({ x: i * width, animated: true });
              }}
            >
              <View
                style={[
                  styles.dot,
                  i === currentIndex && {
                    backgroundColor: slide.accent,
                    width: 28,
                  },
                ]}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* CTA */}
        <TouchableOpacity onPress={goToNext} activeOpacity={0.85}>
          <LinearGradient
            colors={[slide.accent, slide.accent + 'BB']}
            style={styles.cta}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.ctaText}>
              {currentIndex < SLIDES.length - 1 ? 'Continue' : 'Get Started'}
            </Text>
            <Ionicons name="arrow-forward" size={20} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  skipBtn: {
    position: 'absolute',
    top: 56,
    right: 24,
    zIndex: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  skipText: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
  },
  slide: {
    width,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
    paddingTop: 80,
  },
  emojiRing: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.xxxl,
  },
  emojiInner: {
    width: 140,
    height: 140,
    borderRadius: 70,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: { fontSize: 72 },
  title: {
    fontSize: FONTS.sizes.xxxl,
    fontWeight: '900',
    textAlign: 'center',
    lineHeight: 40,
    marginBottom: SPACING.base,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.base,
    textAlign: 'center',
    lineHeight: 24,
  },
  features: {
    marginTop: SPACING.xl,
    gap: SPACING.md,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  featureText: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.base,
    fontWeight: '500',
  },
  bottom: {
    paddingBottom: 48,
    paddingHorizontal: SPACING.xl,
    gap: SPACING.xl,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.textMuted,
  },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.base,
    borderRadius: BORDER_RADIUS.full,
    gap: SPACING.sm,
  },
  ctaText: {
    color: '#fff',
    fontSize: FONTS.sizes.md,
    fontWeight: '700',
  },
});

export default OnboardingScreen;
