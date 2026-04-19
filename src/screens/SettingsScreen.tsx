// src/screens/SettingsScreen.tsx
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Switch,
  Alert,
  Share,
  Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../utils/theme';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

interface SettingRowProps {
  icon: string;
  iconColor: string;
  label: string;
  sublabel?: string;
  onPress?: () => void;
  rightElement?: React.ReactNode;
  danger?: boolean;
}

const SettingRow: React.FC<SettingRowProps> = ({
  icon,
  iconColor,
  label,
  sublabel,
  onPress,
  rightElement,
  danger,
}) => (
  <TouchableOpacity
    onPress={onPress}
    disabled={!onPress && !rightElement}
    activeOpacity={0.7}
    style={styles.row}
  >
    <View style={[styles.rowIcon, { backgroundColor: iconColor + '20' }]}>
      <Ionicons name={icon as any} size={20} color={iconColor} />
    </View>
    <View style={styles.rowInfo}>
      <Text style={[styles.rowLabel, danger && { color: COLORS.error }]}>{label}</Text>
      {sublabel && <Text style={styles.rowSub}>{sublabel}</Text>}
    </View>
    {rightElement || (
      onPress ? (
        <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
      ) : null
    )}
  </TouchableOpacity>
);

const SettingsScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const { isDarkMode, toggleDarkMode, isPremium, upgradeToPremium, clearAllSessions } = useApp();

  const handleShare = async () => {
    try {
      await Share.share({
        message:
          '💪 Check out Fitness & Home Workout Guide! Get fit with 50+ free workouts. Download now on Google Play Store.',
        title: 'Fitness & Home Workout Guide',
      });
    } catch (e) {
      console.log('Share error:', e);
    }
  };

  const handleRateUs = () => {
    Linking.openURL(
      'https://play.google.com/store/apps/details?id=com.sayon.fitnessworkout'
    ).catch(() => Alert.alert('Could not open Play Store'));
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'This will delete all workout history and settings. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: clearAllSessions,
        },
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
        <Text style={styles.headerTitle}>Settings</Text>
      </LinearGradient>

      {/* Premium Banner */}
      {!isPremium && (
        <TouchableOpacity
          onPress={() => navigation.navigate('Premium')}
          activeOpacity={0.9}
          style={styles.premiumBanner}
        >
          <LinearGradient
            colors={[COLORS.gold, '#FF9F43']}
            style={styles.premiumGrad}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.premiumEmoji}>👑</Text>
            <View style={styles.premiumInfo}>
              <Text style={styles.premiumTitle}>Upgrade to Premium</Text>
              <Text style={styles.premiumSub}>Remove ads & unlock all workouts</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>
      )}

      {isPremium && (
        <View style={styles.premiumActive}>
          <LinearGradient
            colors={[COLORS.primary + '20', COLORS.primaryDark + '10']}
            style={styles.premiumActiveGrad}
          >
            <Ionicons name="checkmark-circle" size={24} color={COLORS.primary} />
            <Text style={styles.premiumActiveText}>Premium Active — Enjoy ad-free workouts!</Text>
          </LinearGradient>
        </View>
      )}

      {/* Appearance */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Appearance</Text>
        <View style={styles.card}>
          <SettingRow
            icon="moon"
            iconColor={COLORS.info}
            label="Dark Mode"
            sublabel={isDarkMode ? 'Currently dark' : 'Currently light'}
            rightElement={
              <Switch
                value={isDarkMode}
                onValueChange={toggleDarkMode}
                trackColor={{ false: COLORS.bgCardLight, true: COLORS.primary + '80' }}
                thumbColor={isDarkMode ? COLORS.primary : COLORS.textMuted}
              />
            }
          />
        </View>
      </View>

      {/* App */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>App</Text>
        <View style={styles.card}>
          <SettingRow
            icon="star"
            iconColor={COLORS.gold}
            label="Rate Us"
            sublabel="Enjoying the app? Rate us!"
            onPress={handleRateUs}
          />
          <View style={styles.divider} />
          <SettingRow
            icon="share-social"
            iconColor={COLORS.primary}
            label="Share App"
            sublabel="Share with your friends"
            onPress={handleShare}
          />
        </View>
      </View>

      {/* Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Information</Text>
        <View style={styles.card}>
          <SettingRow
            icon="shield-checkmark"
            iconColor={COLORS.success}
            label="Privacy Policy"
            onPress={() => navigation.navigate('PrivacyPolicy')}
          />
          <View style={styles.divider} />
          <SettingRow
            icon="information-circle"
            iconColor={COLORS.info}
            label="About"
            sublabel="Version 1.0.0"
            onPress={() => navigation.navigate('About')}
          />
        </View>
      </View>

      {/* Danger Zone */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data</Text>
        <View style={styles.card}>
          <SettingRow
            icon="trash"
            iconColor={COLORS.error}
            label="Clear Workout History"
            sublabel="Delete all session data"
            onPress={handleClearData}
            danger
          />
        </View>
      </View>

      <Text style={styles.version}>Fitness & Home Workout Guide v1.0.0{'\n'}Made with ❤️ for fitness lovers</Text>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bgDark },
  content: {},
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
  premiumBanner: {
    marginHorizontal: SPACING.base,
    marginBottom: SPACING.base,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
  },
  premiumGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.base,
    gap: SPACING.md,
  },
  premiumEmoji: { fontSize: 28 },
  premiumInfo: { flex: 1 },
  premiumTitle: {
    color: '#fff',
    fontSize: FONTS.sizes.base,
    fontWeight: '800',
  },
  premiumSub: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: FONTS.sizes.xs,
    marginTop: 2,
  },
  premiumActive: {
    marginHorizontal: SPACING.base,
    marginBottom: SPACING.base,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
  },
  premiumActiveGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.base,
    gap: SPACING.md,
  },
  premiumActiveText: {
    color: COLORS.primary,
    fontSize: FONTS.sizes.sm,
    fontWeight: '700',
    flex: 1,
  },
  section: {
    paddingHorizontal: SPACING.base,
    marginBottom: SPACING.base,
  },
  sectionTitle: {
    color: COLORS.textMuted,
    fontSize: FONTS.sizes.sm,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: SPACING.sm,
  },
  card: {
    backgroundColor: COLORS.bgCard,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.base,
    gap: SPACING.md,
  },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: BORDER_RADIUS.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowInfo: { flex: 1 },
  rowLabel: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.base,
    fontWeight: '600',
  },
  rowSub: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.xs,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.bgDark,
    marginLeft: 52 + SPACING.base,
  },
  version: {
    color: COLORS.textMuted,
    fontSize: FONTS.sizes.xs,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: SPACING.base,
    marginTop: SPACING.base,
  },
});

export default SettingsScreen;
