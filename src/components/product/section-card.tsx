import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { BrandColors } from '@/constants/brand';

type SectionCardProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

/** White rounded card used for the product page sections. */
export function SectionCard({ children, style }: SectionCardProps) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: BrandColors.white,
    borderRadius: 12,
    padding: 12,
    gap: 12,
  },
});
