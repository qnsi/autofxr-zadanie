import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { BrandColors, BrandFonts } from '@/constants/brand';

import { HeartIcon } from './icons';

const THUMBNAILS = [
  { source: require('@/assets/images/product/thumb-1.png'), label: 'Zdjęcie 1' },
  { source: require('@/assets/images/product/thumb-2.png'), label: 'Zdjęcie 2' },
  {
    source: require('@/assets/images/product/thumb-technical.png'),
    label: 'Zdjęcie 3 – rysunek techniczny',
  },
];

export function ProductGallery() {
  return (
    <View style={styles.container}>
      <View style={styles.stage}>
        <Image
          source={require('@/assets/images/product/brake-pads.png')}
          style={styles.mainImage}
          contentFit="contain"
          accessibilityLabel="Klocki hamulcowe Brembo P 68 062 z czujnikiem zużycia"
        />
        <Text style={styles.brand}>BREMBO</Text>
        <View style={styles.premiumTag}>
          <Text style={styles.premiumText}>premium</Text>
        </View>
        <View
          style={styles.favoriteButton}
          accessibilityRole="button"
          accessibilityLabel="Dodaj do ulubionych">
          <HeartIcon size={20} color={BrandColors.ink} />
        </View>
      </View>

      <View style={styles.thumbnails}>
        {THUMBNAILS.map((thumbnail, index) => (
          <View
            key={thumbnail.label}
            style={[styles.thumbnail, index === 0 && styles.thumbnailActive]}
            accessibilityRole="button"
            accessibilityLabel={thumbnail.label}>
            <Image source={thumbnail.source} style={styles.thumbnailImage} contentFit="contain" />
          </View>
        ))}
        <Text style={styles.counter}>1 / 3</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  stage: {
    height: 210,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainImage: {
    width: 318,
    maxWidth: '100%',
    aspectRatio: 444 / 204,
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
  thumbnails: {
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
  thumbnailImage: {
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
