import { StyleSheet, Text, View } from 'react-native';

import { BrandColors, BrandFonts } from '@/constants/brand';

import { CheckIcon } from './icons';

export function AvailabilityRow() {
  return (
    <View style={styles.row}>
      <View style={styles.stockPill}>
        <View style={styles.stockDot} />
        <Text style={styles.text}>Dostępny</Text>
      </View>
      <View style={styles.shipping}>
        <CheckIcon size={13} color={BrandColors.success} strokeWidth={2.6} />
        <Text style={styles.text}>Wysyłka w 24h</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 10,
  },
  stockPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: BrandColors.successBackground,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  stockDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: BrandColors.successBright,
  },
  shipping: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  text: {
    fontFamily: BrandFonts.bold,
    fontSize: 11,
    color: BrandColors.success,
  },
});
