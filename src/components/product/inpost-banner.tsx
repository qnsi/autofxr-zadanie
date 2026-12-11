import { StyleSheet, Text, View } from 'react-native';

import { BrandColors, BrandFonts } from '@/constants/brand';

import { ChevronRightIcon } from './icons';

export function InpostBanner() {
  return (
    <View style={styles.banner} accessibilityRole="link">
      <View style={styles.priceTag}>
        <Text style={styles.priceTagLabel}>PACZKOMAT</Text>
        <Text style={styles.priceTagValue}>8,99 zł</Text>
      </View>
      <Text style={styles.message}>
        Paczkomat za 8,99 – bez limitu!{'\n'}
        <Text style={styles.highlight}>Kup z InPost</Text>
      </Text>
      <ChevronRightIcon size={18} color={BrandColors.white} strokeWidth={2.2} />
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: BrandColors.inpostDark,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  priceTag: {
    backgroundColor: BrandColors.white,
    borderRadius: 4,
    paddingVertical: 3,
    paddingHorizontal: 7,
  },
  priceTagLabel: {
    fontFamily: BrandFonts.bold,
    fontSize: 8,
    lineHeight: 9,
    letterSpacing: 0.5,
    color: BrandColors.inpostDark,
  },
  priceTagValue: {
    fontFamily: BrandFonts.extraBold,
    fontSize: 14,
    lineHeight: 15.5,
    color: BrandColors.inpostDark,
  },
  message: {
    flex: 1,
    fontFamily: BrandFonts.semiBold,
    fontSize: 12,
    lineHeight: 16,
    color: BrandColors.white,
  },
  highlight: {
    fontFamily: BrandFonts.bold,
    color: BrandColors.inpostYellow,
  },
});
