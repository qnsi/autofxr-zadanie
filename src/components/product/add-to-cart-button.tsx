import { Pressable, StyleSheet, Text } from 'react-native';

import { BrandColors, BrandFonts } from '@/constants/brand';

import { CartIcon } from './icons';

type AddToCartButtonProps = {
  onPress: () => void;
};

export function AddToCartButton({ onPress }: AddToCartButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
      accessibilityRole="button">
      <CartIcon size={20} color={BrandColors.white} strokeWidth={2.2} />
      <Text style={styles.label}>Dodaj do koszyka</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 52,
    borderRadius: 8,
    backgroundColor: BrandColors.accent,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  label: {
    fontFamily: BrandFonts.bold,
    fontSize: 16,
    color: BrandColors.white,
  },
});
