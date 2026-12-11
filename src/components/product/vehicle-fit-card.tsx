import { StyleSheet, Text, View } from 'react-native';

import { BrandColors, BrandFonts } from '@/constants/brand';

import { CarIcon, CheckIcon, ChevronRightIcon } from './icons';
import { SectionCard } from './section-card';

export function VehicleFitCard() {
  return (
    <SectionCard>
      <View style={styles.vehiclePicker} accessibilityRole="button">
        <View style={styles.carIconCircle}>
          <CarIcon size={22} color={BrandColors.ink} />
        </View>
        <View style={styles.pickerText}>
          <Text style={styles.pickerTitle}>Wybierz swój pojazd</Text>
          <Text style={styles.pickerSubtitle}>aby sprawdzić, czy ta część do niego pasuje</Text>
        </View>
        <ChevronRightIcon size={18} color={BrandColors.accentDark} strokeWidth={2.4} />
      </View>

      <View style={styles.fitRow}>
        <View style={styles.checkCircle}>
          <CheckIcon size={18} color={BrandColors.success} strokeWidth={2.8} />
        </View>
        <View style={styles.fitInfo}>
          <Text style={styles.fitTitle}>Pasuje do 89% samochodów</Text>
          <View style={styles.track}>
            <View style={styles.trackFill} />
          </View>
        </View>
      </View>
    </SectionCard>
  );
}

const styles = StyleSheet.create({
  vehiclePicker: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: BrandColors.warmBackgroundLight,
    borderWidth: 1,
    borderColor: BrandColors.warmBorder,
    borderRadius: 10,
    padding: 12,
  },
  carIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: BrandColors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pickerText: {
    flex: 1,
    gap: 2,
  },
  pickerTitle: {
    fontFamily: BrandFonts.extraBold,
    fontSize: 14,
    color: BrandColors.ink,
  },
  pickerSubtitle: {
    fontFamily: BrandFonts.regular,
    fontSize: 12,
    lineHeight: 16,
    color: BrandColors.textTertiary,
  },
  fitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingTop: 2,
    paddingHorizontal: 2,
  },
  checkCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: BrandColors.successBackground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fitInfo: {
    flex: 1,
    gap: 6,
  },
  fitTitle: {
    fontFamily: BrandFonts.extraBold,
    fontSize: 14,
    color: BrandColors.ink,
  },
  track: {
    height: 6,
    borderRadius: 3,
    backgroundColor: BrandColors.track,
    overflow: 'hidden',
  },
  trackFill: {
    width: '89%',
    height: '100%',
    borderRadius: 3,
    backgroundColor: BrandColors.successBright,
  },
});
