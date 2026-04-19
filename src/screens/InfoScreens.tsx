// src/screens/PrivacyPolicyScreen.tsx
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
import { useNavigation } from '@react-navigation/native';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../utils/theme';

const SECTIONS = [
  {
    title: 'Information We Collect',
    content:
      'Fitness & Home Workout Guide operates entirely offline and does not collect personal information. All data (workout history, favorites, BMI calculations) is stored locally on your device using AsyncStorage and never transmitted to external servers.',
  },
  {
    title: 'Advertising',
    content:
      'We use Google AdMob to display advertisements. AdMob may collect certain information for personalized advertising. You can opt out of personalized ads in your device settings. Premium users are shown no advertisements.',
  },
  {
    title: 'Data Storage',
    content:
      'All your workout data, preferences, and progress are stored locally on your device. We do not have access to this data. Uninstalling the app will permanently delete all stored data.',
  },
  {
    title: 'Third-Party Services',
    content:
      'The app uses Google AdMob for advertising. Please refer to Google\'s Privacy Policy for information about their data practices at https://policies.google.com/privacy',
  },
  {
    title: 'Children\'s Privacy',
    content:
      'This app is not directed at children under the age of 13. We do not knowingly collect personal information from children.',
  },
  {
    title: 'Changes to This Policy',
    content:
      'We may update this Privacy Policy from time to time. Changes will be reflected in the app update notes. Continued use of the app constitutes acceptance of the updated policy.',
  },
  {
    title: 'Contact Us',
    content:
      'If you have any questions about this Privacy Policy, please contact us at: support@fitnessworkoutguide.com',
  },
];

export const PrivacyPolicyScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <LinearGradient colors={[COLORS.bgDark, COLORS.bgCard]} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy Policy</Text>
        <Text style={styles.headerSub}>Last updated: January 2025</Text>
      </LinearGradient>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text style={styles.intro}>
          At Fitness & Home Workout Guide, we are committed to protecting your privacy. This policy explains how we handle your information.
        </Text>

        {SECTIONS.map(section => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Text style={styles.sectionContent}>{section.content}</Text>
          </View>
        ))}

        <View style={{ height: 60 }} />
      </ScrollView>
    </View>
  );
};

// ── About Screen ────────────────────────────────────────────────────────────

export const AboutScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <LinearGradient colors={[COLORS.bgDark, COLORS.bgCard]} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>About</Text>
      </LinearGradient>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* App info */}
        <View style={styles.appInfo}>
          <Text style={styles.appEmoji}>🏋️</Text>
          <Text style={styles.appName}>Fitness & Home Workout Guide</Text>
          <Text style={styles.appVersion}>Version 1.0.0</Text>
          <Text style={styles.appPackage}>com.sayon.fitnessworkout</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { label: 'Workouts', value: '7+' },
            { label: 'Exercises', value: '23+' },
            { label: 'Categories', value: '7' },
          ].map(s => (
            <View key={s.label} style={styles.statCard}>
              <Text style={styles.statVal}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Features */}
        {[
          { icon: '📱', title: 'Fully Offline', desc: 'Works without internet. All data stored locally.' },
          { icon: '🔒', title: 'Privacy First', desc: 'No account required. No personal data collected.' },
          { icon: '🎨', title: 'Beautiful Design', desc: 'Modern UI with dark & light mode support.' },
          { icon: '💪', title: 'Expert Workouts', desc: 'Professionally designed workout routines.' },
        ].map(f => (
          <View key={f.title} style={styles.featureRow}>
            <Text style={styles.featureIcon}>{f.icon}</Text>
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>{f.title}</Text>
              <Text style={styles.featureDesc}>{f.desc}</Text>
            </View>
          </View>
        ))}

        <Text style={styles.madeWith}>
          Made with ❤️ for fitness enthusiasts everywhere.{'\n'}
          Stay healthy, stay strong!
        </Text>

        <View style={{ height: 60 }} />
      </ScrollView>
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
  backBtn: {
    backgroundColor: COLORS.bgCardLight,
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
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
  scroll: { flex: 1 },
  content: { paddingHorizontal: SPACING.base, paddingTop: SPACING.base },
  intro: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.base,
    lineHeight: 24,
    marginBottom: SPACING.xl,
  },
  section: {
    marginBottom: SPACING.lg,
    backgroundColor: COLORS.bgCard,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.base,
  },
  sectionTitle: {
    color: COLORS.primary,
    fontSize: FONTS.sizes.base,
    fontWeight: '700',
    marginBottom: SPACING.sm,
  },
  sectionContent: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.sm,
    lineHeight: 22,
  },
  // About
  appInfo: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  appEmoji: { fontSize: 64, marginBottom: SPACING.base },
  appName: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.lg,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  appVersion: {
    color: COLORS.primary,
    fontSize: FONTS.sizes.base,
    fontWeight: '700',
  },
  appPackage: {
    color: COLORS.textMuted,
    fontSize: FONTS.sizes.xs,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.bgCard,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.base,
    alignItems: 'center',
  },
  statVal: {
    color: COLORS.primary,
    fontSize: FONTS.sizes.xxl,
    fontWeight: '900',
  },
  statLabel: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.xs,
    marginTop: 2,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.bgCard,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.base,
    gap: SPACING.base,
    marginBottom: SPACING.md,
  },
  featureIcon: { fontSize: 32 },
  featureText: { flex: 1 },
  featureTitle: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.base,
    fontWeight: '700',
    marginBottom: 2,
  },
  featureDesc: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.sm,
    lineHeight: 18,
  },
  madeWith: {
    color: COLORS.textMuted,
    fontSize: FONTS.sizes.sm,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: SPACING.lg,
  },
});
