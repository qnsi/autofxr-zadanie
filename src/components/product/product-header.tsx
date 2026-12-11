import { StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BrandColors, BrandFonts } from '@/constants/brand';

import { CartIcon, ChevronLeftIcon, HeartIcon, SearchIcon } from './icons';

export function ProductHeader() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
      <View style={styles.topRow}>
        <View style={styles.iconButton} accessibilityRole="button" accessibilityLabel="Wstecz">
          <ChevronLeftIcon size={24} color={BrandColors.white} strokeWidth={2.2} />
        </View>
        <Text style={styles.logo}>
          <Text style={styles.logoAccent}>A</Text>utoFixer
        </Text>
        <View style={styles.iconButton} accessibilityRole="button" accessibilityLabel="Ulubione">
          <HeartIcon size={23} color={BrandColors.white} />
        </View>
        <View
          style={styles.iconButton}
          accessibilityRole="button"
          accessibilityLabel="Koszyk, 0 produktów">
          <CartIcon size={24} color={BrandColors.white} />
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>0</Text>
          </View>
        </View>
      </View>

      <View style={styles.searchBar}>
        <SearchIcon size={17} color={BrandColors.placeholder} strokeWidth={2.2} />
        <TextInput
          style={styles.searchInput}
          placeholder="Szukaj części"
          placeholderTextColor={BrandColors.placeholder}
          accessibilityLabel="Szukaj części"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: BrandColors.ink,
    paddingHorizontal: 12,
    paddingBottom: 14,
    gap: 10,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  iconButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    flex: 1,
    fontFamily: BrandFonts.extraBold,
    fontSize: 23,
    letterSpacing: -0.5,
    color: BrandColors.white,
  },
  logoAccent: {
    color: BrandColors.accent,
  },
  cartBadge: {
    position: 'absolute',
    top: 4,
    right: 3,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: BrandColors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: {
    fontFamily: BrandFonts.bold,
    fontSize: 10,
    color: BrandColors.white,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.16)',
    marginHorizontal: 4,
    paddingHorizontal: 14,
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    height: '100%',
    padding: 0,
    fontFamily: BrandFonts.regular,
    fontSize: 13,
    color: BrandColors.white,
  },
});
