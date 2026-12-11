import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { AddedToCartSheet } from '@/components/product/added-to-cart-sheet';
import { Breadcrumbs } from '@/components/product/breadcrumbs';
import { ExpertHelpCard } from '@/components/product/expert-help-card';
import { PRODUCT_IMAGES } from '@/components/product/gallery-images';
import { ProductGallery } from '@/components/product/product-gallery';
import { ProductHeader } from '@/components/product/product-header';
import { ProductSummary } from '@/components/product/product-summary';
import { PurchaseCard } from '@/components/product/purchase-card';
import { MAX_QUANTITY, MIN_QUANTITY } from '@/components/product/quantity-stepper';
import { SectionCard } from '@/components/product/section-card';
import { ShopBenefits } from '@/components/product/shop-benefits';
import { StickyCartBar } from '@/components/product/sticky-cart-bar';
import { TrustBar } from '@/components/product/trust-bar';
import { VehicleFitCard } from '@/components/product/vehicle-fit-card';
import { BrandColors } from '@/constants/brand';
import { calculateOrderPricing } from '@/utils/pricing';
import { createRandomPurchase, type RandomPurchase } from '@/utils/random-purchase';

const UNIT_PRICE = 142.18;

export default function HomeScreen() {
  const [quantity, setQuantity] = useState(MIN_QUANTITY);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isCartSheetOpen, setIsCartSheetOpen] = useState(false);
  // Kept after closing so the sheet's content doesn't vanish mid-animation.
  const [purchase, setPurchase] = useState<RandomPurchase | null>(null);

  const pricing = calculateOrderPricing(UNIT_PRICE, quantity);

  const decreaseQuantity = () => setQuantity((q) => Math.max(MIN_QUANTITY, q - 1));
  const increaseQuantity = () => setQuantity((q) => Math.min(MAX_QUANTITY, q + 1));

  const openCartSheet = () => {
    setPurchase(createRandomPurchase());
    setIsCartSheetOpen(true);
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <ProductHeader />

      <ScrollView style={styles.scroll}>
        <TrustBar />
        <View style={styles.main}>
          <Breadcrumbs />
          <SectionCard>
            <ProductGallery
              activeIndex={activeImageIndex}
              onActiveIndexChange={setActiveImageIndex}
            />
            <ProductSummary />
          </SectionCard>
          <PurchaseCard
            pricing={pricing}
            onDecrease={decreaseQuantity}
            onIncrease={increaseQuantity}
            onAddToCart={openCartSheet}
          />
          <VehicleFitCard />
          <ShopBenefits />
          <ExpertHelpCard />
        </View>
      </ScrollView>

      <StickyCartBar
        pricing={pricing}
        onAddToCart={openCartSheet}
      />

      <AddedToCartSheet
        isPresented={isCartSheetOpen}
        onDismiss={() => setIsCartSheetOpen(false)}
        purchase={purchase}
        imageSource={PRODUCT_IMAGES[activeImageIndex].source}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BrandColors.pageBackground,
  },
  scroll: {
    flex: 1,
  },
  main: {
    gap: 10,
    paddingTop: 10,
    paddingHorizontal: 12,
    paddingBottom: 20,
  },
});
