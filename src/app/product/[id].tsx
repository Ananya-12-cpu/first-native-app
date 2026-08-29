import { Image } from 'expo-image';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/empty-state';
import { PrimaryButton } from '@/components/primary-button';
import { QuantityStepper } from '@/components/quantity-stepper';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useCart } from '@/context/cart-context';
import { getProductById } from '@/data/products';

const WIDE_BREAKPOINT = 700;

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const product = getProductById(id);
  const safeAreaInsets = useSafeAreaInsets();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { width: windowWidth } = useWindowDimensions();
  const isWide = windowWidth >= WIDE_BREAKPOINT;

  if (!product) {
    return (
      <ThemedView style={styles.notFound}>
        <Stack.Screen options={{ title: 'Product' }} />
        <EmptyState title="Product not found" message="This item may no longer be available." />
      </ThemedView>
    );
  }

  const actionButton = added ? (
    <PrimaryButton label="Go to cart" onPress={() => router.push('/cart')} />
  ) : (
    <PrimaryButton
      label="Add to cart"
      disabled={product.stock === 0}
      onPress={() => {
        addToCart(product, quantity);
        setAdded(true);
      }}
    />
  );

  return (
    <ThemedView style={styles.screen}>
      <Stack.Screen options={{ title: product.name, headerBackTitle: 'Shop' }} />
      <ScrollView
        contentContainerStyle={[
          styles.contentContainer,
          isWide && styles.contentContainerWide,
          { paddingBottom: safeAreaInsets.bottom + Spacing.five },
        ]}>
        <ThemedView
          type="backgroundElement"
          style={[styles.imageWrapper, isWide && styles.imageWrapperWide]}>
          <Image source={{ uri: product.image }} style={styles.image} contentFit="cover" />
        </ThemedView>

        <View style={[styles.info, isWide && styles.infoWide]}>
          <ThemedText type="small" themeColor="textSecondary">
            {product.category}
          </ThemedText>
          <ThemedText type="subtitle">{product.name}</ThemedText>
          <View style={styles.ratingRow}>
            <ThemedText type="smallBold" themeColor="success">
              ★ {product.rating.toFixed(1)}
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </ThemedText>
          </View>
          <ThemedText type="title" style={styles.price}>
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
              onIncrease={() => setQuantity((value) => Math.min(product.stock, value + 1))}
            />
          </View>

          {isWide && <View style={styles.actionsWide}>{actionButton}</View>}
        </View>
      </ScrollView>

      {!isWide && (
        <ThemedView
          type="backgroundElement"
          style={[styles.footer, { paddingBottom: safeAreaInsets.bottom + Spacing.three }]}>
          {actionButton}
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
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    width: '100%',
  },
  contentContainerWide: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.five,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.four,
  },
  imageWrapper: {
    aspectRatio: 1,
  },
  imageWrapperWide: {
    flex: 1,
    borderRadius: Spacing.four,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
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
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  price: {
    fontSize: 28,
    lineHeight: 34,
    marginTop: Spacing.one,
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
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
    borderTopLeftRadius: Spacing.four,
    borderTopRightRadius: Spacing.four,
  },
});
