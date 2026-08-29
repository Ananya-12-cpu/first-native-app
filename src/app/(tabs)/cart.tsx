import { Image } from 'expo-image';
import { router } from 'expo-router';
import { FlatList, Platform, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/empty-state';
import { PrimaryButton } from '@/components/primary-button';
import { QuantityStepper } from '@/components/quantity-stepper';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useAuth } from '@/context/auth-context';
import { useCart } from '@/context/cart-context';
import { useOrders } from '@/context/orders-context';
import type { CartItem } from '@/types/shop';

export default function CartScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const { items, setQuantity, removeFromCart, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const { placeOrder } = useOrders();

  const topInset = Platform.select({ web: Spacing.six }) ?? safeAreaInsets.top;
  const bottomInset = safeAreaInsets.bottom + BottomTabInset + Spacing.three;

  function handleCheckout() {
    if (!user) {
      router.push('/login');
      return;
    }

    placeOrder(items, subtotal);
    clearCart();
    router.push('/orders');
  }

  if (items.length === 0) {
    return (
      <ThemedView style={[styles.screen, { paddingTop: topInset, paddingBottom: bottomInset }]}>
        <EmptyState
          title="Your cart is empty"
          message="Add products from the shop to see them here."
        />
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.screen}>
      <FlatList
        style={styles.list}
        data={items}
        keyExtractor={(item) => item.product.id}
        contentContainerStyle={[styles.contentContainer, { paddingTop: topInset }]}
        ListHeaderComponent={
          <ThemedText type="title" style={styles.title}>
            Your Cart
          </ThemedText>
        }
        renderItem={({ item }: { item: CartItem }) => (
          <View style={styles.itemRow}>
            <ThemedView type="backgroundElement" style={styles.imageWrapper}>
              <Image source={{ uri: item.product.image }} style={styles.image} contentFit="cover" />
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
                  onDecrease={() => setQuantity(item.product.id, item.quantity - 1)}
                  onIncrease={() => setQuantity(item.product.id, item.quantity + 1)}
                />
                <Pressable hitSlop={8} onPress={() => removeFromCart(item.product.id)}>
                  <ThemedText type="small" themeColor="danger">
                    Remove
                  </ThemedText>
                </Pressable>
              </View>
            </View>
          </View>
        )}
      />
      <ThemedView type="backgroundElement" style={[styles.summary, { paddingBottom: bottomInset }]}>
        <View style={styles.summaryRow}>
          <ThemedText themeColor="textSecondary">Subtotal</ThemedText>
          <ThemedText type="smallBold">${subtotal.toFixed(2)}</ThemedText>
        </View>
        {!user && (
          <ThemedText type="small" themeColor="textSecondary">
            You&apos;ll need to log in to complete checkout.
          </ThemedText>
        )}
        <PrimaryButton label="Checkout" onPress={handleCheckout} />
      </ThemedView>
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
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    width: '100%',
  },
  title: {
    fontSize: 32,
    lineHeight: 38,
  },
  itemRow: {
    flexDirection: 'row',
    gap: Spacing.three,
    marginBottom: Spacing.four,
  },
  imageWrapper: {
    width: 84,
    height: 84,
    borderRadius: Spacing.three,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  itemInfo: {
    flex: 1,
    gap: Spacing.half,
  },
  itemFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.one,
  },
  summary: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.three,
    gap: Spacing.three,
    borderTopLeftRadius: Spacing.four,
    borderTopRightRadius: Spacing.four,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
