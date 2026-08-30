import { Image } from "expo-image";
import { router } from "expo-router";
import { FlatList, Platform, Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { EmptyState } from "@/components/empty-state";
import { PrimaryButton } from "@/components/primary-button";
import { QuantityStepper } from "@/components/quantity-stepper";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";
import { useAuth } from "@/context/auth-context";
import { useCart } from "@/context/cart-context";
import { useOrders } from "@/context/orders-context";
import { useResponsive } from "@/hooks/use-responsive";
import { useTheme } from "@/hooks/use-theme";
import type { CartItem } from "@/types/shop";

const WIDE_MAX_WIDTH = 1200;
const SUMMARY_WIDTH = 340;

export default function CartScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const { items, setQuantity, removeFromCart, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const { placeOrder } = useOrders();
  const { width, isMobile, isTablet, isDesktop } = useResponsive();

  const isWide = !isMobile;
  const topInset = Platform.select({ web: Spacing.six }) ?? safeAreaInsets.top;
  const bottomInset = safeAreaInsets.bottom + BottomTabInset + Spacing.three;
  const maxWidth = Math.min(
    width,
    isDesktop ? WIDE_MAX_WIDTH : MaxContentWidth,
  );
  const imageSize = isDesktop ? 120 : isTablet ? 104 : 84;
  const summaryWidth = isDesktop ? SUMMARY_WIDTH : 300;
  const theme = useTheme();

  function handleCheckout() {
    if (!user) {
      router.push("/login");
      return;
    }

    placeOrder(items, subtotal);
    clearCart();
    router.push("/orders");
  }

  if (items.length === 0) {
    return (
      <ThemedView
        style={[
          styles.screen,
          { paddingTop: topInset, paddingBottom: bottomInset },
        ]}
      >
        <EmptyState
          title="Your cart is empty"
          message="Add products from the shop to see them here."
        />
      </ThemedView>
    );
  }

  const summary = (
    <ThemedView
      type="backgroundElement"
      style={[
        styles.summary,
        isWide
          ? [styles.summaryWide, { width: summaryWidth }]
          : styles.summaryMobile,
        { paddingBottom: isWide ? Spacing.four : bottomInset },
      ]}
    >
      <ThemedText type={isWide ? "subtitle" : "default"}>
        Order summary
      </ThemedText>
      <View style={styles.summaryRow}>
        <ThemedText themeColor="textSecondary">Subtotal</ThemedText>
        <ThemedText type="smallBold">${subtotal.toFixed(2)}</ThemedText>
      </View>
      {!user && (
        <ThemedText type="small" themeColor="textSecondary">
          You&apos;ll need to log in to complete checkout.
        </ThemedText>
      )}
      <PrimaryButton
        label={`Checkout  ·  $${subtotal.toFixed(2)}`}
        onPress={handleCheckout}
        style={[styles.checkoutButton, { borderColor: theme.teal }]}
      />
    </ThemedView>
  );

  const list = (
    <FlatList
      style={styles.list}
      data={items}
      keyExtractor={(item) => item.product.id}
      contentContainerStyle={[
        styles.contentContainer,
        {
          maxWidth: isWide ? undefined : maxWidth,
          paddingTop: isWide ? 0 : topInset,
        },
      ]}
      ListHeaderComponent={
        isWide ? null : (
          <ThemedText type="title" style={styles.title}>
            Your Cart
          </ThemedText>
        )
      }
      renderItem={({ item }: { item: CartItem }) => (
        <View style={styles.itemRow}>
          <ThemedView
            type="backgroundElement"
            style={[
              styles.imageWrapper,
              { width: imageSize, height: imageSize },
            ]}
          >
            <Image
              source={{ uri: item.product.image }}
              style={styles.image}
              contentFit="cover"
            />
          </ThemedView>
          <View style={styles.itemInfo}>
            <ThemedText type="smallBold" numberOfLines={2}>
              {item.product.name}
            </ThemedText>
            <ThemedText themeColor="textSecondary">
              ${item.product.price.toFixed(2)}
            </ThemedText>
            <View style={styles.itemFooter}>
              <QuantityStepper
                quantity={item.quantity}
                onDecrease={() =>
                  setQuantity(item.product.id, item.quantity - 1)
                }
                onIncrease={() =>
                  setQuantity(item.product.id, item.quantity + 1)
                }
              />
              <Pressable
                hitSlop={8}
                onPress={() => removeFromCart(item.product.id)}
              >
                <ThemedText type="small" themeColor="danger">
                  Remove
                </ThemedText>
              </Pressable>
            </View>
          </View>
        </View>
      )}
    />
  );

  if (isWide) {
    return (
      <ThemedView style={styles.screen}>
        <View style={[styles.wideHeader, { maxWidth, paddingTop: topInset }]}>
          <ThemedText type="title" style={styles.title}>
            Your Cart
          </ThemedText>
        </View>
        <View
          style={[styles.wideBody, { maxWidth, paddingBottom: bottomInset }]}
        >
          {list}
          {summary}
        </View>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.screen}>
      {list}
      {summary}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  list: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: Spacing.three,
    gap: Spacing.four,
    alignSelf: "center",
    width: "100%",
  },
  wideHeader: {
    alignSelf: "center",
    width: "100%",
    paddingHorizontal: Spacing.five,
  },
  wideBody: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-start",
    alignSelf: "center",
    width: "100%",
    gap: Spacing.five,
    paddingHorizontal: Spacing.five,
    paddingTop: Spacing.three,
  },
  title: {
    fontSize: 32,
    lineHeight: 38,
  },
  itemRow: {
    flexDirection: "row",
    gap: Spacing.three,
    marginBottom: Spacing.four,
  },
  imageWrapper: {
    borderRadius: Spacing.three,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  itemInfo: {
    flex: 1,
    gap: Spacing.half,
  },
  itemFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: Spacing.one,
  },
  summary: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.three,
    gap: Spacing.three,
  },
  summaryMobile: {
    borderTopLeftRadius: Spacing.four,
    borderTopRightRadius: Spacing.four,
  },
  summaryWide: {
    borderRadius: Spacing.four,
  },
  summaryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  checkoutButton: {
    marginTop: Spacing.one,
    paddingVertical: Spacing.four,
    borderRadius: 999,
    borderWidth: 1.5,
    boxShadow: "0px 10px 24px -6px rgba(60, 135, 247, 0.45)",
    elevation: 6,
  },
});
