// src/screens/BMICalculatorScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { calculateBMI } from '../utils/bmi';
import { BMIResult } from '../types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../utils/theme';

const BMICalculatorScreen: React.FC = () => {
  const navigation = useNavigation();
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [result, setResult] = useState<BMIResult | null>(null);
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const resultAnim = useState(new Animated.Value(0))[0];

  const handleCalculate = () => {
    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (isNaN(h) || isNaN(w) || h <= 0 || w <= 0) return;

    let heightCm = h;
    let weightKg = w;

    if (unit === 'imperial') {
      // Convert inches to cm, lbs to kg
      heightCm = h * 2.54;
      weightKg = w * 0.453592;
    }

    const bmi = calculateBMI(weightKg, heightCm);
    setResult(bmi);

    Animated.spring(resultAnim, {
      toValue: 1,
      useNativeDriver: true,
      tension: 60,
      friction: 8,
    }).start();
  };

  const reset = () => {
    setHeight('');
    setWeight('');
    setResult(null);
    resultAnim.setValue(0);
  };

  const BMI_RANGES = [
    { label: 'Underweight', range: '< 18.5', color: COLORS.info },
    { label: 'Normal', range: '18.5–24.9', color: COLORS.success },
    { label: 'Overweight', range: '25–29.9', color: COLORS.warning },
    { label: 'Obese', range: '≥ 30', color: COLORS.error },
  ];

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
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <Ionicons name="arrow-back" size={22} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>BMI Calculator</Text>
        <Text style={styles.headerSub}>Know your Body Mass Index</Text>
      </LinearGradient>

      <View style={styles.body}>
        {/* Unit Toggle */}
        <View style={styles.unitToggle}>
          {(['metric', 'imperial'] as const).map(u => (
            <TouchableOpacity
              key={u}
              style={[styles.unitBtn, unit === u && styles.unitBtnActive]}
              onPress={() => { setUnit(u); reset(); }}
            >
              <Text style={[styles.unitText, unit === u && styles.unitTextActive]}>
                {u === 'metric' ? '🌍 Metric (cm/kg)' : '🇺🇸 Imperial (in/lbs)'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Inputs */}
        <View style={styles.inputSection}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>
              Height ({unit === 'metric' ? 'cm' : 'inches'})
            </Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="resize-outline" size={20} color={COLORS.primary} />
              <TextInput
                style={styles.input}
                value={height}
                onChangeText={setHeight}
                keyboardType="decimal-pad"
                placeholder={unit === 'metric' ? 'e.g. 175' : 'e.g. 69'}
                placeholderTextColor={COLORS.textMuted}
              />
              <Text style={styles.inputUnit}>{unit === 'metric' ? 'cm' : 'in'}</Text>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>
              Weight ({unit === 'metric' ? 'kg' : 'lbs'})
            </Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="scale-outline" size={20} color={COLORS.primary} />
              <TextInput
                style={styles.input}
                value={weight}
                onChangeText={setWeight}
                keyboardType="decimal-pad"
                placeholder={unit === 'metric' ? 'e.g. 70' : 'e.g. 154'}
                placeholderTextColor={COLORS.textMuted}
              />
              <Text style={styles.inputUnit}>{unit === 'metric' ? 'kg' : 'lbs'}</Text>
            </View>
          </View>
        </View>

        {/* Calculate Button */}
        <TouchableOpacity onPress={handleCalculate} activeOpacity={0.9}>
          <LinearGradient
            colors={[COLORS.primary, COLORS.primaryDark]}
            style={styles.calcBtn}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Ionicons name="calculator" size={20} color="#fff" />
            <Text style={styles.calcBtnText}>Calculate BMI</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Result */}
        {result && (
          <Animated.View
            style={[styles.resultCard, { opacity: resultAnim, transform: [{ scale: resultAnim }] }]}
          >
            <LinearGradient
              colors={[result.color + '20', result.color + '05']}
              style={styles.resultGrad}
            >
              <View style={[styles.resultCircle, { borderColor: result.color }]}>
                <Text style={[styles.bmiValue, { color: result.color }]}>
                  {result.bmi}
                </Text>
                <Text style={styles.bmiLabel}>BMI</Text>
              </View>

              <Text style={[styles.categoryText, { color: result.color }]}>
                {result.category}
              </Text>
              <Text style={styles.adviceText}>{result.advice}</Text>

              <TouchableOpacity onPress={reset} style={styles.resetBtn}>
                <Ionicons name="refresh" size={16} color={COLORS.textSecondary} />
                <Text style={styles.resetText}>Reset</Text>
              </TouchableOpacity>
            </LinearGradient>
          </Animated.View>
        )}

        {/* BMI Ranges Chart */}
        <Text style={styles.chartTitle}>BMI Categories</Text>
        {BMI_RANGES.map(range => (
          <View key={range.label} style={styles.rangeRow}>
            <View style={[styles.rangeDot, { backgroundColor: range.color }]} />
            <Text style={styles.rangeLabel}>{range.label}</Text>
            <Text style={[styles.rangeVal, { color: range.color }]}>{range.range}</Text>
            {result?.category === range.label && (
              <View style={[styles.youBadge, { backgroundColor: range.color + '20' }]}>
                <Text style={[styles.youText, { color: range.color }]}>You</Text>
              </View>
            )}
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgDark,
  },
  content: { paddingBottom: 60 },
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
  body: {
    paddingHorizontal: SPACING.base,
    paddingTop: SPACING.lg,
  },
  unitToggle: {
    flexDirection: 'row',
    backgroundColor: COLORS.bgCard,
    borderRadius: BORDER_RADIUS.lg,
    padding: 4,
    marginBottom: SPACING.xl,
  },
  unitBtn: {
    flex: 1,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.md,
  },
  unitBtnActive: {
    backgroundColor: COLORS.primary,
  },
  unitText: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
  },
  unitTextActive: { color: '#fff' },
  inputSection: {
    gap: SPACING.base,
    marginBottom: SPACING.xl,
  },
  inputGroup: {},
  inputLabel: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    marginBottom: SPACING.sm,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.bgCard,
    borderRadius: BORDER_RADIUS.lg,
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.md,
    gap: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.bgCardLight,
  },
  input: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
  },
  inputUnit: {
    color: COLORS.textMuted,
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
  },
  calcBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.base,
    borderRadius: BORDER_RADIUS.full,
    gap: SPACING.sm,
    marginBottom: SPACING.xl,
  },
  calcBtnText: {
    color: '#fff',
    fontSize: FONTS.sizes.md,
    fontWeight: '800',
  },
  resultCard: {
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
    marginBottom: SPACING.xl,
  },
  resultGrad: {
    padding: SPACING.xl,
    alignItems: 'center',
  },
  resultCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.lg,
    backgroundColor: COLORS.bgDark,
  },
  bmiValue: {
    fontSize: FONTS.sizes.hero,
    fontWeight: '900',
  },
  bmiLabel: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.sm,
  },
  categoryText: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: '900',
    marginBottom: SPACING.sm,
  },
  adviceText: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.sm,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: SPACING.lg,
  },
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.bgCardLight,
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
  },
  resetText: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
  },
  chartTitle: {
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.lg,
    fontWeight: '800',
    marginBottom: SPACING.md,
  },
  rangeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.bgCard,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.base,
    marginBottom: SPACING.sm,
    gap: SPACING.md,
  },
  rangeDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  rangeLabel: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: FONTS.sizes.base,
    fontWeight: '600',
  },
  rangeVal: {
    fontSize: FONTS.sizes.base,
    fontWeight: '700',
  },
  youBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.full,
    marginLeft: SPACING.sm,
  },
  youText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: '800',
  },
});

export default BMICalculatorScreen;
