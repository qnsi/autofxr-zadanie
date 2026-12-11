import { BottomSheet } from "@expo/ui";
import { Image, type ImageSource } from "expo-image";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";

import { BrandColors, BrandFonts } from "@/constants/brand";
import type { RandomPurchase } from "@/utils/random-purchase";

import { FlameIcon } from "./icons";
import { WeeklySalesChart } from "./weekly-sales-chart";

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
  // The native sheet sizes its content to fit, so React Native lays it out
  // with no width limit. Pin the root to the screen width so children can
  // stretch to it and text can wrap.
  const { width: windowWidth } = useWindowDimensions();

  return (
    <BottomSheet
      isPresented={isPresented}
      onDismiss={onDismiss}
      containerColor={BrandColors.white}
      // Spacing is handled by our own container so it's identical on every platform.
      contentPadding={0}
    >
      {purchase && (
        <View style={[styles.content, { width: windowWidth }]}>
          <View style={styles.intro}>
            <View style={styles.headingRow}>
              <View style={styles.headingIcon}>
                <FlameIcon size={18} color={BrandColors.accent} />
              </View>
              <Text style={styles.heading} accessibilityRole="header">
                Nowa sprzedaż!
              </Text>
            </View>
            <View style={styles.messageAndImage}>
              <View style={styles.imageFrame}>
                <Image
                  source={imageSource}
                  style={styles.image}
                  contentFit="contain"
                />
              </View>
              <Text style={styles.message}>
                Użytkownik{" "}
                <Text style={styles.highlight}>{purchase.customerName}</Text>{" "}
                właśnie kupił{" "}
                <Text style={styles.highlight}>{purchase.productName}</Text>
              </Text>
            </View>
          </View>

          <WeeklySalesChart data={purchase.weeklySales} />
        </View>
      )}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 28,
    paddingTop: 24,
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  intro: {
    gap: 10,
    display: "flex",
    flexGrow: 1,
  },
  headingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  headingIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: BrandColors.warmBackground,
    alignItems: "center",
    justifyContent: "center",
  },
  heading: {
    fontFamily: BrandFonts.extraBold,
    fontSize: 22,
    letterSpacing: -0.3,
    color: BrandColors.ink,
  },
  messageAndImage: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  message: {
    flex: 1,
    fontFamily: BrandFonts.regular,
    fontSize: 15,
    lineHeight: 22,
    color: BrandColors.textTertiary,
  },
  highlight: {
    fontFamily: BrandFonts.bold,
    color: BrandColors.ink,
  },
  imageFrame: {
    height: 100,
    width: 100,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: BrandColors.divider,
    backgroundColor: BrandColors.white,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  image: {
    width: "100%",
    height: "100%",
  },
});
