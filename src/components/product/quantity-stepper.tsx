import { StyleSheet, Text, View } from 'react-native';

import { BrandColors, BrandFonts } from '@/constants/brand';

import { MinusIcon, PlusIcon } from './icons';

export function QuantityStepper() {
  return (
    <View style={styles.stepper}>
      <View style={styles.button} accessibilityRole="button" accessibilityLabel="Zmniejsz ilość">
        <MinusIcon size={18} color={BrandColors.ink} strokeWidth={2.4} />
      </View>
      <Text style={styles.value}>1</Text>
      <View style={styles.button} accessibilityRole="button" accessibilityLabel="Zwiększ ilość">
        <PlusIcon size={18} color={BrandColors.ink} strokeWidth={2.4} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 46,
    borderWidth: 1,
    borderColor: BrandColors.borderStrong,
    borderRadius: 8,
  },
  button: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    width: 30,
    textAlign: 'center',
    fontFamily: BrandFonts.bold,
    fontSize: 16,
    color: BrandColors.ink,
  },
});
