import { BottomSheet } from '@expo/ui';
import { Image, type ImageSource } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { BrandColors, BrandFonts } from '@/constants/brand';
import type { RandomPurchase } from '@/utils/random-purchase';

import { WeeklySalesChart } from './weekly-sales-chart';

type AddedToCartSheetProps = {
  isPresented: boolean;
  onDismiss: () => void;
  purchase: RandomPurchase | null;
  imageSource: ImageSource;
};

export function AddedToCartSheet({
  isPresented,
  onDismiss,
  purchase,
  imageSource,
}: AddedToCartSheetProps) {
  return (
    <BottomSheet
      isPresented={isPresented}
      onDismiss={onDismiss}
      containerColor={BrandColors.white}
      contentPadding={{ top: 8, bottom: 24, left: 16, right: 16 }}>
      {purchase && (
        <View style={styles.content}>
          <Text style={styles.message}>
            Użytkownik <Text style={styles.highlight}>{purchase.customerName}</Text> właśnie kupił{' '}
            <Text style={styles.highlight}>{purchase.productName}</Text>
          </Text>

          <View style={styles.imageFrame}>
            <Image source={imageSource} style={styles.image} contentFit="contain" />
          </View>

          <WeeklySalesChart data={purchase.weeklySales} />
        </View>
      )}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 16,
  },
  message: {
    fontFamily: BrandFonts.semiBold,
    fontSize: 15,
    lineHeight: 21,
    color: BrandColors.ink,
  },
  highlight: {
    fontFamily: BrandFonts.extraBold,
  },
  imageFrame: {
    height: 160,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: BrandColors.divider,
    backgroundColor: BrandColors.white,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
