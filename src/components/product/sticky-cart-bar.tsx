import { StyleSheet, Text, View } from 'react-native';

import { BrandColors, BrandFonts } from '@/constants/brand';
import { BottomTabInset } from '@/constants/theme';

import { CartIcon } from './icons';

export function StickyCartBar() {
  return (
    <View style={styles.bar}>
      <View style={styles.summary}>
        <Text style={styles.price}>142,18 zł</Text>
        <Text style={styles.caption}>z VAT · 1 kpl.</Text>
      </View>
      <View style={styles.button} accessibilityRole="button">
        <CartIcon size={19} color={BrandColors.white} strokeWidth={2.2} />
        <Text style={styles.buttonLabel}>Dodaj do koszyka</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: BrandColors.white,
    borderTopWidth: 1,
    borderTopColor: BrandColors.border,
    boxShadow: '0 -4px 16px rgba(24, 33, 43, 0.08)',
    paddingTop: 10,
    paddingHorizontal: 16,
    // Leave room for the native tab bar that overlays the screen.
    paddingBottom: Math.max(BottomTabInset + 10, 24),
  },
  summary: {
    gap: 1,
  },
  price: {
    fontFamily: BrandFonts.extraBold,
    fontSize: 19,
    letterSpacing: -0.3,
    color: BrandColors.ink,
  },
  caption: {
    fontFamily: BrandFonts.regular,
    fontSize: 11,
    color: BrandColors.textSecondary,
  },
  button: {
    flex: 1,
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 8,
    backgroundColor: BrandColors.accent,
  },
  buttonLabel: {
    fontFamily: BrandFonts.bold,
    fontSize: 15,
    color: BrandColors.white,
  },
});
