import { Image } from "expo-image";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { EmptyState } from "@/components/empty-state";
import { PrimaryButton } from "@/components/primary-button";
import { QuantityStepper } from "@/components/quantity-stepper";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";
import { useCart } from "@/context/cart-context";
import { getProductById } from "@/data/products";
import { useResponsive } from "@/hooks/use-responsive";
import { useTheme } from "@/hooks/use-theme";

const DESKTOP_MAX_WIDTH = 1200;

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const product = getProductById(id);
  const safeAreaInsets = useSafeAreaInsets();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { isMobile, isTablet, isDesktop } = useResponsive();
  const isWide = isTablet || isDesktop;
  const theme = useTheme();

  if (!product) {
    return (
      <ThemedView style={styles.notFound}>
        <Stack.Screen options={{ title: "Product" }} />
        <EmptyState
          title="Product not found"
          message="This item may no longer be available."
        />
      </ThemedView>
    );
  }

  const actionButton = added ? (
    <PrimaryButton
      label="Go to cart"
      onPress={() => router.push("/cart")}
      style={{ borderColor: theme.teal }}
    />
  ) : (
    <PrimaryButton
      label="Add to cart"
      disabled={product.stock === 0}
      onPress={() => {
        addToCart(product, quantity);
        setAdded(true);
      }}
      style={{ borderColor: theme.teal }}
    />
  );

  return (
    <ThemedView style={styles.screen}>
      <Stack.Screen
        options={{ title: product.name, headerBackTitle: "Shop" }}
      />
      <ScrollView
        contentContainerStyle={[
          styles.contentContainer,
          { maxWidth: isDesktop ? DESKTOP_MAX_WIDTH : MaxContentWidth },
          isTablet && styles.contentContainerTablet,
          isDesktop && styles.contentContainerDesktop,
          { paddingBottom: safeAreaInsets.bottom  },
        ]}
        // + BottomTabInset + Spacing.five
      >
        <ThemedView
          type="backgroundElement"
          style={[
            styles.imageWrapper,
            isWide && styles.imageWrapperWide,
            isDesktop && styles.imageWrapperDesktop,
          ]}
        >
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            contentFit="cover"
          />
        </ThemedView>

        <View style={[styles.info, isWide && styles.infoWide]}>
          <ThemedText type="small" themeColor="textSecondary">
            {product.category}
          </ThemedText>
          <ThemedText type="subtitle" style={isDesktop && styles.nameDesktop}>
            {product.name}
          </ThemedText>
          <View style={styles.ratingRow}>
            <ThemedText type="smallBold" themeColor="success">
              ★ {product.rating.toFixed(1)}
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
            </ThemedText>
          </View>
          <ThemedText
            type="title"
            style={[styles.price, isDesktop && styles.priceDesktop]}
          >
            ${product.price.toFixed(2)}
          </ThemedText>
          <ThemedText themeColor="textSecondary" style={styles.description}>
            {product.description}
          </ThemedText>

          <View style={styles.quantitySection}>
            <ThemedText type="smallBold">Quantity</ThemedText>
            <QuantityStepper
              quantity={quantity}
              onDecrease={() => setQuantity((value) => Math.max(1, value - 1))}
              onIncrease={() =>
                setQuantity((value) => Math.min(product.stock, value + 1))
              }
            />
          </View>

          {isWide && <View style={styles.actionsWide}>{actionButton}</View>}
        </View>
      </ScrollView>

      {isMobile && (
        <ThemedView
          style={[
            styles.footer,
            {
              borderTopColor: theme.border,
              
            },
          ]}
          // paddingBottom: safeAreaInsets.bottom + BottomTabInset  + Spacing.three
        >
          <View style={styles.footerPrice}>
            <ThemedText type="small" themeColor="textSecondary">
              Total
            </ThemedText>
            <ThemedText type="subtitle">
              ${(product.price * quantity).toFixed(2)}
            </ThemedText>
          </View>
          <View style={styles.footerAction}>{actionButton}</View>
        </ThemedView>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  notFound: {
    flex: 1,
  },
  contentContainer: {
    alignSelf: "center",
    width: "100%",
    
  },
  contentContainerTablet: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.five,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.four,
  },
  contentContainerDesktop: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.six,
    paddingHorizontal: Spacing.five,
    paddingTop: Spacing.five,
  },
  imageWrapper: {
    aspectRatio: 1,
    padding: Spacing.three,
    borderRadius: Spacing.four,
    overflow: "hidden",
  },
  imageWrapperWide: {
    flex: 1,
  },
  imageWrapperDesktop: {
    aspectRatio: 1.1,
    borderRadius: Spacing.five,
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: Spacing.two,
  },
  info: {
    padding: Spacing.four,
    gap: Spacing.two,
  },
  infoWide: {
    flex: 1,
    padding: 0,
  },
  actionsWide: {
    marginTop: Spacing.four,
     marginBottom: Spacing.four,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.three,
  },
  nameDesktop: {
    fontSize: 24,
    lineHeight: 30,
  },
  price: {
    fontSize: 28,
    lineHeight: 34,
    marginTop: Spacing.one,
  },
  priceDesktop: {
    fontSize: 34,
    lineHeight: 40,
  },
  description: {
    marginTop: Spacing.two,
    lineHeight: 22,
  },
  quantitySection: {
    marginTop: Spacing.four,
    gap: Spacing.two,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  footerPrice: {
    gap: Spacing.half,
  },
  footerAction: {
    minWidth: 160,
  },
});
