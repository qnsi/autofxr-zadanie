import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { BrandColors, BrandFonts } from '@/constants/brand';

import { ShieldIcon, StarIcon, TruckIcon } from './icons';

export function TrustBar() {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.bar}
      contentContainerStyle={styles.content}>
      <View style={styles.item}>
        <StarIcon size={13} color={BrandColors.star} />
        <Text style={styles.label}>4,8/5 Google (1514)</Text>
      </View>
      <View style={styles.item}>
        <ShieldIcon size={13} color={BrandColors.textTertiary} />
        <Text style={styles.label}>2 lata gwarancji</Text>
      </View>
      <View style={styles.item}>
        <TruckIcon size={13} color={BrandColors.textTertiary} />
        <Text style={styles.label}>Błyskawiczna wysyłka</Text>
      </View>
      <Text style={styles.label}>Ponad 2 mln klientów</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexGrow: 0,
    backgroundColor: BrandColors.white,
    borderBottomWidth: 1,
    borderBottomColor: BrandColors.border,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  label: {
    fontFamily: BrandFonts.semiBold,
    fontSize: 11,
    color: BrandColors.textTertiary,
  },
});
