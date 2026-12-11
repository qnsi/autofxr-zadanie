import { Image } from 'expo-image';
import { useRef, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type ScrollViewInstance,
} from 'react-native';

import { BrandColors, BrandFonts } from '@/constants/brand';

import { PRODUCT_IMAGES } from './gallery-images';
import { GalleryThumbnails } from './gallery-thumbnails';
import { HeartIcon } from './icons';

const STAGE_HEIGHT = 210;

type ProductGalleryProps = {
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
};

export function ProductGallery({
  activeIndex,
  onActiveIndexChange: setActiveIndex,
}: ProductGalleryProps) {
  const scrollRef = useRef<ScrollViewInstance>(null);
  const [pageWidth, setPageWidth] = useState(0);

  const handleLayout = (event: LayoutChangeEvent) => {
    const width = event.nativeEvent.layout.width;
    setPageWidth(width);
    // Keep the current slide in place if the width changes (e.g. rotation).
    scrollRef.current?.scrollTo({ x: activeIndex * width, animated: false });
  };

  // Slide we're animating to after a thumbnail tap. While set, scroll events
  // must not touch the active index, otherwise it jumps through every slide
  // the animation passes (the thumbnail border flashes and the gallery
  // re-renders mid-animation).
  const scrollTargetRef = useRef<number | null>(null);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (pageWidth === 0) return;
    const offsetX = event.nativeEvent.contentOffset.x;

    if (scrollTargetRef.current !== null) {
      if (Math.abs(offsetX - scrollTargetRef.current * pageWidth) < 1) {
        scrollTargetRef.current = null;
      }
      return;
    }

    const index = Math.round(offsetX / pageWidth);
    setActiveIndex(Math.min(Math.max(index, 0), PRODUCT_IMAGES.length - 1));
  };

  // A swipe takes over from an in-flight thumbnail animation.
  const handleScrollBeginDrag = () => {
    scrollTargetRef.current = null;
  };

  const selectImage = (index: number) => {
    if (index === activeIndex) return;
    scrollTargetRef.current = index;
    setActiveIndex(index);
    scrollRef.current?.scrollTo({ x: index * pageWidth, animated: true });
  };

  return (
    <View style={styles.container}>
      <View style={styles.stage} onLayout={handleLayout}>
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          onScrollBeginDrag={handleScrollBeginDrag}
          scrollEventThrottle={16}>
          {PRODUCT_IMAGES.map((image, index) => (
            <View key={image.label} style={[styles.slide, { width: pageWidth }]}>
              <Image
                source={image.source}
                style={index === 0 ? styles.mainImage : styles.secondaryImage}
                contentFit="contain"
                accessibilityLabel={
                  index === 0
                    ? 'Klocki hamulcowe Brembo P 68 062 z czujnikiem zużycia'
                    : image.label
                }
              />
            </View>
          ))}
        </ScrollView>

        <Text style={styles.brand} pointerEvents="none">
          BREMBO
        </Text>
        <View style={styles.premiumTag} pointerEvents="none">
          <Text style={styles.premiumText}>premium</Text>
        </View>
        <View
          style={styles.favoriteButton}
          accessibilityRole="button"
          accessibilityLabel="Dodaj do ulubionych">
          <HeartIcon size={20} color={BrandColors.ink} />
        </View>
      </View>

      <GalleryThumbnails images={PRODUCT_IMAGES} activeIndex={activeIndex} onSelect={selectImage} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  stage: {
    height: STAGE_HEIGHT,
  },
  slide: {
    height: STAGE_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainImage: {
    width: 318,
    maxWidth: '100%',
    aspectRatio: 444 / 204,
    marginTop: 18,
  },
  secondaryImage: {
    width: 318,
    maxWidth: '100%',
    height: 160,
    marginTop: 18,
  },
  brand: {
    position: 'absolute',
    top: 4,
    left: 2,
    fontFamily: BrandFonts.extraBold,
    fontSize: 12,
    letterSpacing: 1,
    color: BrandColors.ink,
  },
  premiumTag: {
    position: 'absolute',
    top: 0,
    alignSelf: 'center',
    backgroundColor: BrandColors.ink,
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
  },
  premiumText: {
    fontFamily: BrandFonts.bold,
    fontSize: 10,
    color: BrandColors.white,
  },
  favoriteButton: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: BrandColors.border,
    backgroundColor: BrandColors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
