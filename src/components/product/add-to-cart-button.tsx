import { StyleSheet, Text, View } from 'react-native';

import { BrandColors, BrandFonts } from '@/constants/brand';

import { CartIcon } from './icons';

export function AddToCartButton() {
  return (
    <View style={styles.button} accessibilityRole="button">
      <CartIcon size={20} color={BrandColors.white} strokeWidth={2.2} />
      <Text style={styles.label}>Dodaj do koszyka</Text>
    </View>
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
  label: {
    fontFamily: BrandFonts.bold,
    fontSize: 16,
    color: BrandColors.white,
  },
});
