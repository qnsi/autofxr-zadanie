import { StyleSheet, Text, View } from 'react-native';

import { BrandColors, BrandFonts } from '@/constants/brand';
import { formatPrice } from '@/utils/format';
import {
  DISCOUNT_PERCENT_PER_ITEM,
  MAX_DISCOUNT_PERCENT,
  type OrderPricing,
} from '@/utils/pricing';

import { TagIcon } from './icons';

type QuantityDiscountProps = {
  pricing: OrderPricing;
};

export function QuantityDiscount({ pricing }: QuantityDiscountProps) {
  const { quantity, subtotal, discountPercent, discountAmount, total } = pricing;
  const isMaxDiscount = discountPercent >= MAX_DISCOUNT_PERCENT;

  // No discount on a single item yet: just tell the user how to get one.
  if (discountPercent === 0) {
    return (
      <View style={[styles.container, styles.teaser]} accessibilityLiveRegion="polite">
        <TagIcon size={14} color={BrandColors.success} strokeWidth={2.4} />
        <Text style={styles.teaserText}>
          Kup drugą sztukę, a otrzymasz rabat {DISCOUNT_PERCENT_PER_ITEM}%.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container} accessibilityLiveRegion="polite">
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <TagIcon size={12} color={BrandColors.white} strokeWidth={2.4} />
          <Text style={styles.badgeText}>-{discountPercent}%</Text>
        </View>
        <Text style={styles.title}>Rabat ilościowy</Text>
        <Text style={styles.savings}>-{formatPrice(discountAmount)}</Text>
      </View>

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>
          Razem za {quantity} kpl. <Text style={styles.subtotal}>{formatPrice(subtotal)}</Text>
        </Text>
        <Text style={styles.total}>{formatPrice(total)}</Text>
      </View>

      <Text style={styles.hint}>
        {isMaxDiscount
          ? `Masz maksymalny rabat ${MAX_DISCOUNT_PERCENT}%.`
          : `Dodaj kolejną sztukę, a rabat wzrośnie do ${discountPercent + DISCOUNT_PERCENT_PER_ITEM}%.`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
    backgroundColor: BrandColors.successBackground,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  teaser: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  teaserText: {
    flex: 1,
    fontFamily: BrandFonts.semiBold,
    fontSize: 12,
    color: BrandColors.success,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: BrandColors.success,
    borderRadius: 6,
    paddingVertical: 3,
    paddingHorizontal: 7,
  },
  badgeText: {
    fontFamily: BrandFonts.extraBold,
    fontSize: 12,
    color: BrandColors.white,
  },
  title: {
    flex: 1,
    fontFamily: BrandFonts.bold,
    fontSize: 13,
    color: BrandColors.ink,
  },
  savings: {
    fontFamily: BrandFonts.extraBold,
    fontSize: 13,
    color: BrandColors.success,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 8,
  },
  totalLabel: {
    flex: 1,
    fontFamily: BrandFonts.regular,
    fontSize: 12,
    color: BrandColors.textTertiary,
  },
  subtotal: {
    textDecorationLine: 'line-through',
    color: BrandColors.textSecondary,
  },
  total: {
    fontFamily: BrandFonts.extraBold,
    fontSize: 16,
    color: BrandColors.ink,
  },
  hint: {
    fontFamily: BrandFonts.semiBold,
    fontSize: 11,
    color: BrandColors.success,
  },
});
