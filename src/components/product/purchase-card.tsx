import { StyleSheet, Text, View } from 'react-native';

import { BrandColors, BrandFonts } from '@/constants/brand';
import type { OrderPricing } from '@/utils/pricing';

import { AddToCartButton } from './add-to-cart-button';
import { AvailabilityRow } from './availability-row';
import { InpostBanner } from './inpost-banner';
import { QuantityDiscount } from './quantity-discount';
import { QuantityStepper } from './quantity-stepper';
import { SectionCard } from './section-card';

type PurchaseCardProps = {
  pricing: OrderPricing;
  onDecrease: () => void;
  onIncrease: () => void;
  onAddToCart: () => void;
};

export function PurchaseCard({
  pricing,
  onDecrease,
  onIncrease,
  onAddToCart,
}: PurchaseCardProps) {
  return (
    <SectionCard style={styles.card}>
      <AvailabilityRow />

      <View style={styles.priceRow}>
        <View style={styles.prices}>
          <Text style={styles.price}>142,18 zł</Text>
          <Text style={styles.netPrice}>115,59 zł netto</Text>
          <Text style={styles.unitPrice}>1 komplet (1 szt.) · 142,18 zł/szt.</Text>
        </View>
        <QuantityStepper
          quantity={pricing.quantity}
          onDecrease={onDecrease}
          onIncrease={onIncrease}
        />
      </View>

      <QuantityDiscount pricing={pricing} />

      <AddToCartButton onPress={onAddToCart} />
      <InpostBanner />
    </SectionCard>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: 14,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 12,
  },
  prices: {
    flexShrink: 1,
    gap: 3,
  },
  price: {
    fontFamily: BrandFonts.extraBold,
    fontSize: 30,
    lineHeight: 34,
    letterSpacing: -0.5,
    color: BrandColors.ink,
  },
  netPrice: {
    fontFamily: BrandFonts.regular,
    fontSize: 12,
    color: BrandColors.textSecondary,
  },
  unitPrice: {
    fontFamily: BrandFonts.regular,
    fontSize: 11,
    color: BrandColors.textTertiary,
  },
});
