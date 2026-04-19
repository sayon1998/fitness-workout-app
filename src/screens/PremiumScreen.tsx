// src/screens/PremiumScreen.tsx
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useApp } from '../context/AppContext';
import { showRewardedAd } from '../services/admob';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../utils/theme';

const FEATURES = [
  { icon: '🚫', label: 'No Ads', desc: 'Completely ad-free experience' },
  { icon: '💪', label: 'All Workouts', desc: 'Unlock 20+ premium workout plans' },
  { icon: '📊', label: 'Advanced Stats', desc: 'Detailed progress analytics' },
  { icon: '🎯', label: 'Custom Plans', desc: 'Create personalized workout plans' },
  { icon: '🏆', label: 'Achievements', desc: 'Earn badges and milestones' },
  { icon: '🔔', label: 'Reminders', desc: 'Smart workout reminders' },
];

const PLANS = [
  { label: 'Monthly', price: '₹199', period: '/month', badge: null },
  { label: 'Yearly', price: '₹999', period: '/year', badge: 'Best Value', savings: 'Save 58%' },
  { label: 'Lifetime', price: '₹1,999', period: 'one-time', badge: 'Popular', savings: null },
];

const PremiumScreen: React.FC = () => {
  const navigation = useNavigation();
  const { isPremium, upgradeToPremium } = useApp();

  const handleUpgrade = (plan: string) => {
    Alert.alert(
      `Upgrade to ${plan}`,
      'This is a UI demo. In production, this would connect to Google Play Billing. For now, upgrading for free!',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Upgrade',
          onPress: async () => {
            await upgradeToPremium();
            Alert.alert('🎉 Premium Activated!', 'Welcome to Premium! Enjoy all features.', [
              { text: 'Thanks!', onPress: () => navigation.goBack() },
            ]);
          },
        },
      ]
    );
  };

  const handleWatchAd = () => {
    showRewardedAd(async () => {
      await upgradeToPremium();
      Alert.alert('🎉 Reward Unlocked!', 'You have unlocked premium features for free!', [
        { text: 'Awesome!', onPress: () => navigation.goBack() },
      ]);
    });
  };

  if (isPremium) {
    return (
      <LinearGradient colors={[COLORS.bgDark, COLORS.bgCard]} style={styles.container}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <Ionicons name="arrow-back" size={22} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <View style={styles.alreadyPremium}>
          <Text style={styles.crownEmoji}>👑</Text>
          <Text style={styles.alreadyTitle}>You're Premium!</Text>
          <Text style={styles.alreadySub}>
            Thank you for supporting us. Enjoy all premium features!
          </Text>
          {FEATURES.map(f => (
            <View key={f.label} style={styles.featureRow}>
              <Ionicons name="checkmark-circle" size={20} color={COLORS.primary} />
              <Text style={styles.featureLabel}>{f.icon} {f.label}</Text>
            </View>
          ))}
        </View>
      </LinearGradient>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <LinearGradient
        colors={[COLORS.gold + '30', COLORS.bgDark]}
        style={styles.hero}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.crownEmoji}>👑</Text>
        <Text style={styles.heroTitle}>Go Premium</Text>
        <Text style={styles.heroSub}>
          Unlock the full fitness experience
        </Text>
      </LinearGradient>

      {/* Features */}
      <View style={styles.featuresSection}>
        <Text style={styles.sectionTitle}>What You Get</Text>
        <View style={styles.featuresGrid}>
          {FEATURES.map(f => (
            <View key={f.label} style={styles.featureCard}>
              <LinearGradient
                colors={[COLORS.bgCard, COLORS.bgCardLight]}
                style={styles.featureGrad}
              >
                <Text style={styles.featureEmoji}>{f.icon}</Text>
                <Text style={styles.featureName}>{f.label}</Text>
                <Text style={styles.featureDesc}>{f.desc}</Text>
              </LinearGradient>
            </View>
          ))}
        </View>
      </View>

      {/* Plans */}
      <View style={styles.plansSection}>
        <Text style={styles.sectionTitle}>Choose a Plan</Text>
        {PLANS.map(plan => (
          <TouchableOpacity
            key={plan.label}
            onPress={() => handleUpgrade(plan.label)}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={plan.badge === 'Best Value'
                ? [COLORS.gold + '30', COLORS.bgCard]
                : [COLORS.bgCard, COLORS.bgCardLight]}
              style={[
                styles.planCard,
                plan.badge === 'Best Value' && styles.planCardHighlight,
              ]}
            >
              <View style={styles.planLeft}>
                <Text style={styles.planLabel}>{plan.label}</Text>
                {plan.savings && (
                  <View style={styles.savingsBadge}>
                    <Text style={styles.savingsText}>{plan.savings}</Text>
                  </View>
                )}
              </View>
              <View style={styles.planRight}>
                <Text style={styles.planPrice}>{plan.price}</Text>
                <Text style={styles.planPeriod}>{plan.period}</Text>
              </View>
              {plan.badge && (
                <View style={styles.planBadge}>
                  <Text style={styles.planBadgeText}>{plan.badge}</Text>
                </View>
              )}
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </View>

      {/* Watch Ad option */}
      <View style={styles.adSection}>
        <Text style={styles.adTitle}>Or Watch an Ad</Text>
        <Text style={styles.adSub}>Watch a short ad to unlock premium for free</Text>
        <TouchableOpacity onPress={handleWatchAd} activeOpacity={0.85}>
          <LinearGradient
            colors={[COLORS.primary, COLORS.primaryDark]}
            style={styles.adBtn}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Ionicons name="play-circle" size={22} color="#fff" />
            <Text style={styles.adBtnText}>Watch Ad & Unlock</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      <Text style={styles.disclaimer}>
        * This is a UI demo. No actual payment will be charged.{'\n'}
        Prices are illustrative. Real IAP would use Google Play Billing.
      </Text>

      <View style={{ height: 60 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bgDark },
  content: {},
  hero: {
    paddingTop: 56,
    paddingHorizontal: SPACING.base,
    paddingBottom: SPACING.xxxl,
    alignItems: 'center',
  },
  backBtn: {
    position: 'absolute',
    top: 56,
    left: SPACING.base,
    backgroundColor: COLORS.bgCardLight,
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  crownEmoji: { fontSize: 64, marginBottom: SPACING.base },
  heroTitle: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.xxxl,
    fontWeight: '900',
    marginBottom: SPACING.sm,
  },
  heroSub: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.base,
    textAlign: 'center',
  },
  featuresSection: {
    paddingHorizontal: SPACING.base,
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.lg,
    fontWeight: '800',
    marginBottom: SPACING.md,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  featureCard: {
    width: '47%',
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
  },
  featureGrad: {
    padding: SPACING.base,
    alignItems: 'center',
  },
  featureEmoji: { fontSize: 32, marginBottom: SPACING.sm },
  featureName: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.base,
    fontWeight: '700',
    marginBottom: 4,
    textAlign: 'center',
  },
  featureDesc: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.xs,
    textAlign: 'center',
    lineHeight: 16,
  },
  plansSection: {
    paddingHorizontal: SPACING.base,
    marginBottom: SPACING.xl,
    gap: SPACING.md,
  },
  planCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.base,
    borderRadius: BORDER_RADIUS.lg,
    position: 'relative',
  },
  planCardHighlight: {
    borderWidth: 1.5,
    borderColor: COLORS.gold,
  },
  planLeft: { flex: 1 },
  planLabel: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.md,
    fontWeight: '700',
    marginBottom: 4,
  },
  savingsBadge: {
    backgroundColor: COLORS.success + '20',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.full,
    alignSelf: 'flex-start',
  },
  savingsText: {
    color: COLORS.success,
    fontSize: FONTS.sizes.xs,
    fontWeight: '700',
  },
  planRight: { alignItems: 'flex-end' },
  planPrice: {
    color: COLORS.gold,
    fontSize: FONTS.sizes.xl,
    fontWeight: '900',
  },
  planPeriod: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.xs,
  },
  planBadge: {
    position: 'absolute',
    top: -10,
    right: SPACING.base,
    backgroundColor: COLORS.gold,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: BORDER_RADIUS.full,
  },
  planBadgeText: {
    color: '#fff',
    fontSize: FONTS.sizes.xs,
    fontWeight: '800',
  },
  adSection: {
    paddingHorizontal: SPACING.base,
    alignItems: 'center',
    marginBottom: SPACING.xl,
    gap: SPACING.sm,
  },
  adTitle: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.md,
    fontWeight: '700',
  },
  adSub: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.sm,
    textAlign: 'center',
  },
  adBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: SPACING.base,
    borderRadius: BORDER_RADIUS.full,
    gap: SPACING.sm,
    marginTop: SPACING.sm,
  },
  adBtnText: {
    color: '#fff',
    fontSize: FONTS.sizes.base,
    fontWeight: '800',
  },
  disclaimer: {
    color: COLORS.textMuted,
    fontSize: FONTS.sizes.xs,
    textAlign: 'center',
    paddingHorizontal: SPACING.xl,
    lineHeight: 18,
  },
  // Already premium
  alreadyPremium: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
    gap: SPACING.sm,
  },
  alreadyTitle: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.xxxl,
    fontWeight: '900',
    marginBottom: SPACING.sm,
  },
  alreadySub: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.base,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    width: '100%',
  },
  featureLabel: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.base,
    fontWeight: '600',
  },
});

export default PremiumScreen;
