import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, View } from 'react-native';

import { Breadcrumbs } from '@/components/product/breadcrumbs';
import { ExpertHelpCard } from '@/components/product/expert-help-card';
import { ProductGallery } from '@/components/product/product-gallery';
import { ProductHeader } from '@/components/product/product-header';
import { ProductSummary } from '@/components/product/product-summary';
import { PurchaseCard } from '@/components/product/purchase-card';
import { SectionCard } from '@/components/product/section-card';
import { ShopBenefits } from '@/components/product/shop-benefits';
import { StickyCartBar } from '@/components/product/sticky-cart-bar';
import { TrustBar } from '@/components/product/trust-bar';
import { VehicleFitCard } from '@/components/product/vehicle-fit-card';
import { BrandColors } from '@/constants/brand';

export default function HomeScreen() {
  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <ProductHeader />

      <ScrollView style={styles.scroll}>
        <TrustBar />
        <View style={styles.main}>
          <Breadcrumbs />
          <SectionCard>
            <ProductGallery />
            <ProductSummary />
          </SectionCard>
          <PurchaseCard />
          <VehicleFitCard />
          <ShopBenefits />
          <ExpertHelpCard />
        </View>
      </ScrollView>

      <StickyCartBar />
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
