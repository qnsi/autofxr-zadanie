import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BrandColors, BrandFonts } from '@/constants/brand';

import { ChevronRightIcon, LockIcon, ReturnIcon, ShieldCheckIcon, TruckIcon } from './icons';
import { SectionCard } from './section-card';

const ICON_SIZE = 22;
const ICON_STROKE = 1.8;

export function ShopBenefits() {
  return (
    <SectionCard style={styles.card}>
      <BenefitRow icon={<TruckIcon size={ICON_SIZE} strokeWidth={ICON_STROKE} />}>
        <Text style={styles.title}>
          Tania dostawa od <Text style={styles.price}>16,00 zł</Text>
        </Text>
        <View style={styles.chips}>
          <Chip label="DPD" />
          <Chip label="InPost" />
        </View>
      </BenefitRow>

      <BenefitRow icon={<LockIcon size={ICON_SIZE} strokeWidth={ICON_STROKE} />}>
        <Text style={styles.title}>Bezpieczne płatności</Text>
        <View style={styles.chips}>
          <Chip label="BLIK" />
          <Chip label="Przelewy24" />
          <Chip label="PayPo" />
          <Chip label="Za pobraniem" />
        </View>
      </BenefitRow>

      <BenefitRow icon={<ShieldCheckIcon size={ICON_SIZE} strokeWidth={ICON_STROKE} />}>
        <Text style={styles.title}>Gwarancja producenta</Text>
        <Text style={styles.subtitle}>2 lata na reklamację</Text>
      </BenefitRow>

      <BenefitRow icon={<ReturnIcon size={ICON_SIZE} strokeWidth={ICON_STROKE} />} isLast>
        <Text style={styles.title}>Łatwe zwroty</Text>
        <Text style={styles.subtitle}>Masz 14 dni na zwrot</Text>
      </BenefitRow>
    </SectionCard>
  );
}

type BenefitRowProps = {
  icon: ReactNode;
  children: ReactNode;
  isLast?: boolean;
};

function BenefitRow({ icon, children, isLast }: BenefitRowProps) {
  return (
    <View style={[styles.row, !isLast && styles.rowDivider]} accessibilityRole="link">
      {icon}
      <View style={styles.rowContent}>{children}</View>
      <ChevronRightIcon size={18} color={BrandColors.textSecondary} strokeWidth={2.2} />
    </View>
  );
}

function Chip({ label }: { label: string }) {
  return (
    <View style={styles.chip}>
      <Text style={styles.chipText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: 4,
    gap: 0,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: BrandColors.divider,
  },
  rowContent: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontFamily: BrandFonts.bold,
    fontSize: 13,
    color: BrandColors.ink,
  },
  price: {
    color: BrandColors.accentDark,
  },
  subtitle: {
    fontFamily: BrandFonts.regular,
    fontSize: 12,
    color: BrandColors.textSecondary,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  chip: {
    borderWidth: 1,
    borderColor: BrandColors.border,
    borderRadius: 4,
    paddingVertical: 2,
    paddingHorizontal: 6,
  },
  chipText: {
    fontFamily: BrandFonts.bold,
    fontSize: 10,
    color: BrandColors.textTertiary,
  },
});
