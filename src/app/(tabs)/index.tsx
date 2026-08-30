import { useMemo } from 'react';
import { FlatList, Platform, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ProductCard } from '@/components/product-card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useCart } from '@/context/cart-context';
import { products } from '@/data/products';
import { useResponsive } from '@/hooks/use-responsive';
import { useTheme } from '@/hooks/use-theme';
import type { Product } from '@/types/shop';

const GRID_MAX_WIDTH = 1200;

function chunk<T>(items: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size));
  }
  return rows;
}

export default function HomeScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const theme = useTheme();
  const { addToCart } = useCart();
  const { width, isMobile, isTablet, isDesktop } = useResponsive();

  const topInset = Platform.select({ web: Spacing.six }) ?? safeAreaInsets.top;
  const bottomInset = safeAreaInsets.bottom + BottomTabInset + Spacing.three;

  const contentWidth = Math.min(width, GRID_MAX_WIDTH) - Spacing.three * 2;
  const numColumns = isDesktop ? 4 : isTablet ? 3 : 1;
  const cardWidth = (contentWidth - Spacing.three * (numColumns - 1)) / numColumns;
  const rows = useMemo(() => chunk(products, numColumns), [numColumns]);

  const header = (
    <ThemedView style={styles.header}>
      <ThemedText type="title" style={styles.title}>
        Shop
      </ThemedText>
      <ThemedText themeColor="textSecondary">
        Fresh picks across electronics, apparel, and home goods.
      </ThemedText>
    </ThemedView>
  );

  if (isMobile) {
    return (
      <FlatList
        style={[styles.list, { backgroundColor: theme.background }]}
        removeClippedSubviews={false}
        data={products}
        keyExtractor={(product) => product.id}
        contentContainerStyle={[
          styles.mobileContentContainer,
          { paddingTop: topInset, paddingBottom: bottomInset },
        ]}
        ListHeaderComponent={header}
        renderItem={({ item: product }: { item: Product }) => (
          <ProductCard product={product} onAddToCart={addToCart} width={contentWidth} />
        )}
      />
    );
  }

  return (
    <FlatList
      style={[styles.list, { backgroundColor: theme.background }]}
      removeClippedSubviews={false}
      data={rows}
      keyExtractor={(row) => row.map((product) => product.id).join('-')}
      contentContainerStyle={[
        styles.contentContainer,
        { paddingTop: topInset, paddingBottom: bottomInset },
      ]}
      ListHeaderComponent={header}
      renderItem={({ item: row }: { item: Product[] }) => (
        <View style={styles.row}>
          {row.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
              width={cardWidth}
            />
          ))}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: Spacing.three,
    gap: Spacing.four,
    maxWidth: GRID_MAX_WIDTH,
    alignSelf: 'center',
    width: '100%',
  },
  mobileContentContainer: {
    paddingHorizontal: Spacing.three,
    gap: Spacing.three,
    width: '100%',
  },
  header: {
    gap: Spacing.one,
    paddingBottom: Spacing.two,
  },
  title: {
    fontSize: 32,
    lineHeight: 38,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
});
