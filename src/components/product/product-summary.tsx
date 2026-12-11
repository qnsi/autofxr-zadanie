import { StyleSheet, Text, View } from 'react-native';

import { BrandColors, BrandFonts } from '@/constants/brand';

import { FlameIcon, TagIcon } from './icons';
import { StarRating } from './star-rating';

export function ProductSummary() {
  return (
    <View style={styles.container}>
      <View style={styles.bestsellerBadge}>
        <TagIcon size={12} color={BrandColors.white} strokeWidth={2.4} />
        <Text style={styles.bestsellerText}>najczęściej kupowane</Text>
      </View>

      <Text style={styles.title} accessibilityRole="header">
        Klocki hamulcowe przód z czujnikiem P 68 062 Brembo
      </Text>
      <Text style={styles.variant}>Numer wariantu: 508919</Text>

      <View style={styles.ratingRow}>
        <StarRating />
        <Text style={styles.reviewsLink} numberOfLines={1}>
          4,6/5 (82 opinie)
        </Text>
        <View style={styles.purchasedPill}>
          <FlameIcon size={17} color={BrandColors.accent} />
          <Text style={styles.purchasedText} numberOfLines={1}>
            89 osób kupiło
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: BrandColors.divider,
    paddingTop: 12,
  },
  bestsellerBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: BrandColors.accent,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  bestsellerText: {
    fontFamily: BrandFonts.bold,
    fontSize: 11,
    color: BrandColors.white,
  },
  title: {
    fontFamily: BrandFonts.extraBold,
    fontSize: 18,
    lineHeight: 23.4,
    letterSpacing: 0.2,
    textTransform: 'uppercase',
    color: BrandColors.ink,
  },
  variant: {
    fontFamily: BrandFonts.regular,
    fontSize: 12,
    color: BrandColors.textSecondary,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  reviewsLink: {
    fontFamily: BrandFonts.regular,
    fontSize: 12,
    color: BrandColors.textTertiary,
    textDecorationLine: 'underline',
  },
  purchasedPill: {
    marginLeft: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: BrandColors.warmBackground,
    borderRadius: 14,
    paddingVertical: 5,
    paddingLeft: 8,
    paddingRight: 10,
  },
  purchasedText: {
    fontFamily: BrandFonts.extraBold,
    fontSize: 14,
    color: BrandColors.ink,
  },
});
