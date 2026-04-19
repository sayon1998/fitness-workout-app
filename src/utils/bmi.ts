// src/utils/bmi.ts
import { BMIResult } from '../types';
import { COLORS } from './theme';

export const calculateBMI = (
  weightKg: number,
  heightCm: number
): BMIResult => {
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  const rounded = Math.round(bmi * 10) / 10;

  if (bmi < 18.5) {
    return {
      bmi: rounded,
      category: 'Underweight',
      color: COLORS.info,
      advice:
        'You may need to gain some weight. Consider a balanced diet rich in nutrients and consult a healthcare professional.',
    };
  } else if (bmi < 25) {
    return {
      bmi: rounded,
      category: 'Normal',
      color: COLORS.success,
      advice:
        'Great job! You have a healthy weight. Keep maintaining your current lifestyle with regular exercise and balanced nutrition.',
    };
  } else if (bmi < 30) {
    return {
      bmi: rounded,
      category: 'Overweight',
      color: COLORS.warning,
      advice:
        'You are slightly above the healthy range. Regular exercise and a balanced diet can help you reach a healthier weight.',
    };
  } else {
    return {
      bmi: rounded,
      category: 'Obese',
      color: COLORS.error,
      advice:
        'It is recommended to consult a healthcare professional. Regular physical activity and dietary changes can improve your health significantly.',
    };
  }
};

export const getBMIGaugeAngle = (bmi: number): number => {
  // Map BMI 10–40 to 0–180 degrees
  const clamped = Math.max(10, Math.min(40, bmi));
  return ((clamped - 10) / 30) * 180;
};
