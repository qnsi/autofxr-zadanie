import { StyleSheet, View } from 'react-native';

import { BrandColors } from '@/constants/brand';

import { StarIcon, StarOutlineIcon } from './icons';

export function StarRating() {
  return (
    <View style={styles.stars} accessibilityRole="image" accessibilityLabel="Ocena 4,6 na 5">
      <StarIcon size={15} color={BrandColors.rating} />
      <StarIcon size={15} color={BrandColors.rating} />
      <StarIcon size={15} color={BrandColors.rating} />
      <StarIcon size={15} color={BrandColors.rating} />
      <StarOutlineIcon size={15} color={BrandColors.rating} />
    </View>
  );
}

const styles = StyleSheet.create({
  stars: {
    flexDirection: 'row',
    gap: 1,
  },
});
