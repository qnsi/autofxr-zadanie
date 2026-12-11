import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BrandColors, BrandFonts } from '@/constants/brand';

import type { GalleryImage } from './gallery-images';

type GalleryThumbnailsProps = {
  images: GalleryImage[];
  activeIndex: number;
  onSelect: (index: number) => void;
};

export function GalleryThumbnails({ images, activeIndex, onSelect }: GalleryThumbnailsProps) {
  return (
    <View style={styles.row}>
      {images.map((image, index) => {
        const isActive = index === activeIndex;
        return (
          <Pressable
            key={image.label}
            onPress={() => onSelect(index)}
            style={[styles.thumbnail, isActive && styles.thumbnailActive]}
            accessibilityRole="button"
            accessibilityLabel={image.label}
            accessibilityState={{ selected: isActive }}>
            <Image source={image.thumbnail} style={styles.image} contentFit="contain" />
          </Pressable>
        );
      })}
      <Text style={styles.counter}>
        {activeIndex + 1} / {images.length}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  thumbnail: {
    width: 56,
    height: 56,
    padding: 3,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: BrandColors.border,
    backgroundColor: BrandColors.white,
  },
  thumbnailActive: {
    borderWidth: 2,
    borderColor: BrandColors.accent,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  counter: {
    marginLeft: 'auto',
    fontFamily: BrandFonts.semiBold,
    fontSize: 11,
    color: BrandColors.textSecondary,
  },
});
