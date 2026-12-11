import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BrandColors, BrandFonts } from '@/constants/brand';

import { MinusIcon, PlusIcon } from './icons';

export const MIN_QUANTITY = 1;
export const MAX_QUANTITY = 99;

type QuantityStepperProps = {
  quantity: number;
  onDecrease: () => void;
  onIncrease: () => void;
};

export function QuantityStepper({ quantity, onDecrease, onIncrease }: QuantityStepperProps) {
  const canDecrease = quantity > MIN_QUANTITY;
  const canIncrease = quantity < MAX_QUANTITY;

  return (
    <View style={styles.stepper}>
      <Pressable
        onPress={onDecrease}
        disabled={!canDecrease}
        style={[styles.button, !canDecrease && styles.buttonDisabled]}
        accessibilityRole="button"
        accessibilityLabel="Zmniejsz ilość"
        accessibilityState={{ disabled: !canDecrease }}>
        <MinusIcon size={18} color={BrandColors.ink} strokeWidth={2.4} />
      </Pressable>
      <Text style={styles.value} accessibilityLiveRegion="polite">
        {quantity}
      </Text>
      <Pressable
        onPress={onIncrease}
        disabled={!canIncrease}
        style={[styles.button, !canIncrease && styles.buttonDisabled]}
        accessibilityRole="button"
        accessibilityLabel="Zwiększ ilość"
        accessibilityState={{ disabled: !canIncrease }}>
        <PlusIcon size={18} color={BrandColors.ink} strokeWidth={2.4} />
      </Pressable>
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
  buttonDisabled: {
    opacity: 0.35,
  },
  value: {
    width: 30,
    textAlign: 'center',
    fontFamily: BrandFonts.bold,
    fontSize: 16,
    color: BrandColors.ink,
  },
});
