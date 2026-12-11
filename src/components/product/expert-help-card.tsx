import { StyleSheet, Text, View } from 'react-native';

import { BrandColors, BrandFonts } from '@/constants/brand';

import { ArrowRightIcon } from './icons';

export function ExpertHelpCard() {
  return (
    <View style={styles.card}>
      {/* Picture slot for the advisor's photo. */}
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>Adam</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title} accessibilityRole="header">
          Nie masz pewności, jaką część wybrać?
        </Text>
        <Text style={styles.description}>
          Adam pomoże Ci dobrać część do Twojego auta i sprawdzić jej dopasowanie.
        </Text>
        <View style={styles.button} accessibilityRole="button">
          <Text style={styles.buttonLabel}>Zacznij rozmowę</Text>
          <ArrowRightIcon size={16} color={BrandColors.white} strokeWidth={2.2} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    backgroundColor: BrandColors.warmBackgroundLighter,
    borderWidth: 1,
    borderColor: BrandColors.warmBorder,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: BrandColors.avatarBackground,
    borderWidth: 2,
    borderColor: BrandColors.white,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarText: {
    fontFamily: BrandFonts.semiBold,
    fontSize: 10,
    color: BrandColors.textSecondary,
  },
  content: {
    flex: 1,
    gap: 6,
  },
  title: {
    fontFamily: BrandFonts.extraBold,
    fontSize: 15,
    lineHeight: 19.5,
    color: BrandColors.ink,
  },
  description: {
    fontFamily: BrandFonts.regular,
    fontSize: 12,
    lineHeight: 17.4,
    color: BrandColors.textTertiary,
  },
  button: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 44,
    marginTop: 4,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: BrandColors.inkButton,
  },
  buttonLabel: {
    fontFamily: BrandFonts.bold,
    fontSize: 13,
    color: BrandColors.white,
  },
});
