import { StyleSheet, Text, View } from 'react-native';

import { BrandColors, BrandFonts } from '@/constants/brand';

export function Breadcrumbs() {
  return (
    <View style={styles.container} accessibilityLabel="Ścieżka">
      <Text style={styles.link}>Hamulce</Text>
      <Text style={styles.separator}>›</Text>
      <Text style={styles.link}>Hamulce tarczowe</Text>
      <Text style={styles.separator}>›</Text>
      <Text style={styles.current}>Klocki hamulcowe</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 2,
    paddingHorizontal: 4,
  },
  link: {
    fontFamily: BrandFonts.regular,
    fontSize: 11,
    color: BrandColors.textSecondary,
  },
  separator: {
    fontFamily: BrandFonts.regular,
    fontSize: 11,
    color: BrandColors.textSecondary,
  },
  current: {
    fontFamily: BrandFonts.semiBold,
    fontSize: 11,
    color: BrandColors.ink,
  },
});
